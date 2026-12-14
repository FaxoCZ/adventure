export const places = {
    "Tel Aviv": {
        description: "Přístavní město u Středozemního moře. Vzduch voní solí a z tržiště se ozývá ruch obchodníků.",
        map: "assets/rooms/Tel-Aviv.jpg",
        exits: { sever: "Jeruzalém", vychod: "Věž" },
        items: [
            { name: "medaile", description: "Starobylá bronzová medaile s vyrytým sluncem.", portable: true },
            { name: "kotva", description: "Těžká železná kotva pevně přirostlá k molu.", portable: false }
        ]
    },
    "Jeruzalém": {
        description: "Staré město obklopené hradbami. Na kamenné bráně se leskne znak dávného království.",
        map: "assets/rooms/gate.svg",
        exits: { jih: "Tel Aviv", vychod: "Věž" },
        items: [
            { name: "klíč", description: "Malý mosazný klíč. Na jeho hlavici je vyražen půlměsíc.", portable: true },
            { name: "brána", description: "Mohutná brána, kterou neunesete. Za ní vede cesta dál.", portable: false }
        ]
    },
    "Věž": {
        description: "Osamělá věž na skalnatém kopci. Z jejího vrcholu je vidět celé okolí.",
        map: "assets/rooms/tower.svg",
        exits: { zapad: "Tel Aviv", sever: "Jeruzalém" },
        items: [
            { name: "lektvar", description: "Malá lahvička s červeným lektvarem. Zátka je stále pevně uzavřená.", portable: true }
        ]
    }
};

export const SECRET_PASSAGE = { from: "Jeruzalém", to: "Věž" };

export function normalize(value = "") {
    return String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}
