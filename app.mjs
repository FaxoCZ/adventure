// app.mjs
// ------------------------------------------------------------
//
// The console library gives you 4 functions:
//   startConsole(selector) - draw the console and the keyboard
//   write(text)            - write one line to the console
//   clear()                - remove all lines from the console
//   onInput(callback)      - run "callback" each time the player presses Enter
// ------------------------------------------------------------

import { startConsole, onInput, sleep } from "./lib/console/console.mjs";
import { handleCommand } from "./commands/commandHandler.mjs";
import { welcome } from "./lib/console/startup.mjs";
import { load, setValue } from "./savelogic/load.mjs";


// Draw the console into the element with id="console" (look in index.html).

setValue();

startConsole("#console");
await welcome();

// ------------------------------------------------------------
// INPUT: this function runs each time the player presses Enter.
// "text" is what the player typed.
// ------------------------------------------------------------

// Tell the console to call handleCommand() when the player presses Enter.
onInput(handleCommand);

document.querySelector("#load-file").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (file) {
        try {
            await load(file);
        } catch (error) {
            console.error("Nepodařilo se načíst uloženou hru:", error);
        }
    }
    // Allow choosing the same save file again later.
    event.target.value = "";
});

