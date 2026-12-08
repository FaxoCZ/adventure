import { clear } from "../lib/console/console.mjs";
import { handleHelpCommand } from "./help_command.mjs";
import { handleLoadCommand } from "./load_command.mjs";
import { handleSaveCommand } from "./save_command.mjs";
import { handleStatsCommand } from "./stats_command.mjs";

const commands = {
    "/load": handleLoadCommand,
    "/save": handleSaveCommand,
    "/stats": handleStatsCommand,
    "/help": handleHelpCommand
};

export function handleCommand(text) {
    // Write your code here.
    clear();
    let array = text.split(" ");
    if (array.length === 0 || !array[0])
    {
        return;
    }
    const cmdName = array.shift();

    commands[cmdName]?.(array)
}
