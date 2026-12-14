import { write } from "../lib/console/console.mjs";

export function handleLoadCommand() {
    const fileInput = document.querySelector("#load-file");
    if (!fileInput) {
        write("Nelze otevřít výběr souboru.");
        return;
    }
    write("Vyber ulozeny JSON soubor.");
    fileInput.click();
}
