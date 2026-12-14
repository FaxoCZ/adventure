import { Player1 } from "../playerStats.mjs";
import { places } from "../game/world.mjs";
import { write } from "../lib/console/console.mjs";

export function save() {
    const snapshot = {
        version: 1,
        player: Player1,
        places: Object.fromEntries(Object.entries(places).map(([name, place]) => [name, place.items]))
    };
    const json = JSON.stringify(snapshot, null, 2);
    const file = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "save.json";
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    write("Hra uložena do souboru save.json.");
}
