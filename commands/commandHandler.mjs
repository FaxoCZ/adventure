import { handleHelloCommand } from "./hello_command.mjs";
import { handleLoadCommand } from "./load_command.mjs";
import { handleSaveCommand } from "./save_command.mjs";

const commands = {
    "hello": handleHelloCommand,
    "/load": handleLoadCommand,
    "/save": handleSaveCommand
};

export function handleCommand(text) {
    // Write your code here.
    let array = text.split(" ");
    if (array.length === 0 || !array[0])
    {
        return;
    }
    const cmdName = array.shift();

    commands[cmdName]?.(array)
}
