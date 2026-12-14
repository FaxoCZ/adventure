import { write, sleep } from "./console.mjs";
import { Player1 } from "../../playerStats.mjs";

export async function welcome() {
    const greetings = ["Vítej, poutníku.", "Ať tě cesta vede bezpečně.", "Dobrodružství čeká právě na tebe."];
    write("╔══════════════════════════════╗");
    write("║      ✦ CESTA PŘÍBĚHU ✦       ║");
    write("╚══════════════════════════════╝");
    await sleep(500);
    write(greetings[Math.floor(Math.random() * greetings.length)]);
    await sleep(500);
    write(`Jmenuješ se ${Player1.name} a začínáš v přístavním městě Tel Aviv.`);
    await sleep(500);
    write("Čeká tě cesta přes starobylý Jeruzalém až k osamělé Věži. Prozkoumávej místa a sbírej předměty.");
    await sleep(500);
    write("Napiš /help pro nápovědu. Hrdinu kdykoli zobrazíš příkazem /hrdina.");
}
