import { handleHelloCommand } from "./hello_command.mjs";

const commands = {
    "hello": handleHelloCommand
};

export function handleCommand(text) {
    // Write your code here.
    let array = text.split(" ");
    if (!array && array.length === 0)
    {
        return;
    }
    const cmdName = array.shift();

    commands[cmdName]?.(array)
}