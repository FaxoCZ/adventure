import {Player1} from "../playerStats.mjs";
import { places } from "../game/world.mjs";

export function setValue() {
    const place = places[Player1.location] ?? places["Tel Aviv"];
    const health = document.querySelector("#health");
    const roomMap = document.querySelector("#room-map");
    const inventory = document.querySelector("#inventory");
    if (!health || !roomMap || !inventory) return;

    health.textContent = `${Player1.hp}/100`;
    document.querySelector("#stage-name").textContent = Player1.name;
    document.querySelector("#stage-location").textContent = Player1.location;
    roomMap.innerHTML = `<img src="${place.map}" alt="Obrázek místa ${Player1.location}">`;
    inventory.replaceChildren();
    if (!Player1.inventory?.length) {
        const empty = document.createElement("li");
        empty.className = "placeholderInventory";
        empty.textContent = "Batoh je prázdný";
        inventory.append(empty);
    } else {
        for (const item of Player1.inventory) {
            const entry = document.createElement("li");
            entry.textContent = item.name;
            inventory.append(entry);
        }
    }
}

export async function load(file) {
    if (!file) {
        document.querySelector("#load-file")?.click();
        return;
    }

    const json = await file.text();
    const data = JSON.parse(json);
    const player = data.player ?? data;
    if (!player || typeof player !== "object" || typeof player.name !== "string") {
        throw new Error("Soubor neobsahuje platná uložená data hry.");
    }
    Object.assign(Player1, {
        name: player.name,
        hp: Number(player.hp ?? 100),
        stamina: Number(player.stamina ?? 5),
        money: Number(player.money ?? 0),
        courage: Number(player.courage ?? 5),
        location: places[player.location] ? player.location : "Tel Aviv",
        inventory: Array.isArray(player.inventory) ? player.inventory : [],
        steps: Number(player.steps ?? 0),
        profession: player.profession ?? "poutník"
    });
    if (data.places && typeof data.places === "object") {
        for (const [name, items] of Object.entries(data.places)) {
            if (places[name] && Array.isArray(items)) places[name].items = items;
        }
    }

    setValue();
}
