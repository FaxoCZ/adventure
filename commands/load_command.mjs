import { write } from "../lib/console/console.mjs";

export function handleLoadCommand() {
    const fileInput = document.querySelector("#load-file");

    write("Vyber ulozeny JSON soubor.");
    fileInput.click();
}
