import { write } from "../lib/console/console.mjs";
import { Player1 } from "../playerStats.mjs";

export function handleStatsCommand() {
    write("Name - " + Player1.name)
    write("HP - " + Player1.hp)
    write("Location - " + Player1.location)
    write("Money - " + Player1.money)
    write("Stamina - " + Player1.stamina)
}
