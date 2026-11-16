// app.mjs
// ------------------------------------------------------------
//
// The console library gives you 4 functions:
//   startConsole(selector) - draw the console and the keyboard
//   print(text)            - write one line to the console
//   clear()                - remove all lines from the console
//   onInput(callback)      - run "callback" each time the player presses Enter
// ------------------------------------------------------------

import { startConsole, print, clear, onInput } from "./lib/console/console.mjs";

// Draw the console into the element with id="console" (look in index.html).
startConsole("#console");


// ------------------------------------------------------------
// INPUT: this function runs each time the player presses Enter.
// "text" is what the player typed.
// ------------------------------------------------------------

function handleCommand(text) {
    // Write your code here.
}

// Tell the console to call handleCommand() when the player presses Enter.
onInput(handleCommand);
