import { write } from "../lib/console/console.mjs";
import { Player1 } from "../playerStats.mjs";
import { places, SECRET_PASSAGE, normalize } from "../game/world.mjs";
import { setValue } from "../savelogic/load.mjs";

const BAG_CAPACITY = 3;

function currentPlace() {
    return places[Player1.location] ?? places["Tel Aviv"];
}

function sameName(a, b) {
    return normalize(a) === normalize(b);
}

function announcePlace() {
    const place = currentPlace();
    write(`✦ ${Player1.location} ✦`);
    write(place.description);
    const found = place.items.filter(item => item.portable);
    write(found.length
        ? `Vidíš tu: ${found.map(item => item.name).join(", ")}.`
        : "Na tomto místě teď neleží žádné předměty.");
    write("Dostupné cesty: " + Object.keys(place.exits).join(", ") + ".");
}

export function handleHeroCommand() {
    const hpState = Player1.hp > 60 ? "v dobré kondici"
        : Player1.hp > 30 ? "zraněný, ale stále na nohou"
        : "na pokraji sil";
    write(`Hrdina: ${Player1.name} (${Player1.profession ?? "poutník"})`);
    write(`Zdraví: ${Player1.hp}/100 — ${hpState}`);
    write(`Energie: ${Player1.stamina} | Peníze: ${Player1.money} | Odvaha: ${Player1.courage}`);
    write(`Místo: ${Player1.location} | Ušlé kroky: ${Player1.steps ?? 0}`);
}

export function handlePlacesCommand() {
    write("Známá místa:");
    for (const [name, place] of Object.entries(places)) {
        write(`${name}: ${place.description}`);
    }
}

export function handleWhereCommand() {
    const place = currentPlace();
    write(`Jsi v místě ${Player1.location}.`);
    write("Můžeš jít: " + Object.entries(place.exits).map(([direction, destination]) => `${direction} → ${destination}`).join("; ") + ".");
    if (Player1.location === SECRET_PASSAGE.from) {
        write("Zdi si všimneš sotva znatelné škvíry: vede tudy i tajná chodba do Věže.");
    }
}

export function handleMoveCommand(args = []) {
    const request = normalize(args.join(" "));
    const place = currentPlace();
    if (!request) {
        handleWhereCommand();
        return;
    }

    if (request.includes("tajnou chod") || request === "tajne") {
        if (Player1.location === SECRET_PASSAGE.from) {
            Player1.location = SECRET_PASSAGE.to;
            Player1.steps = (Player1.steps ?? 0) + 1;
            write("Proklouzneš tajnou chodbou a vystoupíš ve Věži.");
            setValue();
            announcePlace();
        } else {
            write("Tajnou chodbu odsud nevidíš. Zkus /kam a vyber dostupnou cestu.");
        }
        return;
    }

    const directionShortcuts = { n: "sever", s: "jih", e: "vychod", w: "zapad" };
    const directionRequest = directionShortcuts[request] ?? request;
    const aliases = { t: "Tel Aviv", telaviv: "Tel Aviv", j: "Jeruzalém", jeruzalem: "Jeruzalém", v: "Věž", vez: "Věž" };
    const targetName = aliases[request] ?? Object.keys(places).find(name => sameName(name, request));
    const destination = targetName
        ? Object.values(place.exits).find(name => sameName(name, targetName))
        : Object.entries(place.exits).find(([direction]) => normalize(direction) === directionRequest)?.[1];

    if (!destination) {
        write(`Tudy se z místa ${Player1.location} jít nedá.`);
        handleWhereCommand();
        return;
    }

    Player1.location = destination;
    Player1.steps = (Player1.steps ?? 0) + 1;
    setValue();
    announcePlace();
}

export function handleLookCommand(args = []) {
    const requested = normalize(args.join(" "));
    if (!requested) {
        announcePlace();
        return;
    }
    const item = [...currentPlace().items, ...(Player1.inventory ?? [])]
        .find(candidate => sameName(candidate.name, requested));
    if (!item) {
        write(`Předmět „${args.join(" ")}“ tu nevidíš ani ho nemáš v batohu.`);
        return;
    }
    write(`${item.name}: ${item.description}`);
}

export function handleTakeCommand(args = []) {
    const requested = normalize(args.join(" "));
    if (!requested) {
        write("Co chceš sebrat? Použij /seber název předmětu.");
        return;
    }
    const place = currentPlace();
    const itemIndex = place.items.findIndex(item => sameName(item.name, requested));
    if (itemIndex < 0) {
        write(`Předmět „${args.join(" ")}“ tu neleží.`);
        return;
    }
    const [item] = place.items.splice(itemIndex, 1);
    if (!item.portable) {
        place.items.splice(itemIndex, 0, item);
        write(`${item.name} nejde sebrat. ${item.description}`);
        return;
    }
    Player1.inventory ??= [];
    if (Player1.inventory.length >= BAG_CAPACITY) {
        place.items.splice(itemIndex, 0, item);
        write(`Batoh je plný (${BAG_CAPACITY} předměty). Nejdřív něco odlož příkazem /odloz.`);
        return;
    }
    Player1.inventory.push(item);
    write(`Sebral jsi: ${item.name}.`);
    setValue();
}

export function handleDropCommand(args = []) {
    const requested = normalize(args.join(" "));
    if (!requested) {
        write("Co chceš odložit? Použij /odloz název předmětu.");
        return;
    }
    Player1.inventory ??= [];
    const itemIndex = Player1.inventory.findIndex(item => sameName(item.name, requested));
    if (itemIndex < 0) {
        write(`Předmět „${args.join(" ")}“ v batohu nemáš.`);
        return;
    }
    const [item] = Player1.inventory.splice(itemIndex, 1);
    currentPlace().items.push(item);
    write(`Odložil jsi ${item.name} v místě ${Player1.location}.`);
    setValue();
}

export function handleInventoryCommand() {
    const inventory = Player1.inventory ?? [];
    if (!inventory.length) {
        write(`Batoh je prázdný (0/${BAG_CAPACITY}).`);
        return;
    }
    write(`Obsah batohu (${inventory.length}/${BAG_CAPACITY}): ${inventory.map(item => item.name).join(", ")}.`);
}

export function handleProfessionCommand(args = []) {
    const profession = normalize(args.join(" "));
    const professions = {
        bojovnik: { name: "bojovník", stamina: 8, courage: 9, money: 2 },
        badatel: { name: "badatel", stamina: 6, courage: 7, money: 5 },
        obchodnik: { name: "obchodník", stamina: 5, courage: 6, money: 10 }
    };
    const selected = professions[profession];
    if (!selected) {
        write("Vyber povolání: bojovnik, badatel nebo obchodnik. Například /povolani badatel.");
        return;
    }
    Player1.profession = selected.name;
    Player1.stamina = selected.stamina;
    Player1.courage = selected.courage;
    Player1.money = selected.money;
    write(`Povolání změněno na ${selected.name}. Počáteční vlastnosti byly upraveny.`);
    setValue();
}
