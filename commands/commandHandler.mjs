import { write } from "../lib/console/console.mjs";
import {
    handleDropCommand,
    handleHeroCommand,
    handleInventoryCommand,
    handleLookCommand,
    handleMoveCommand,
    handlePlacesCommand,
    handleProfessionCommand,
    handleTakeCommand,
    handleWhereCommand
} from "./game_commands.mjs";
import { handleHelpCommand } from "./help_command.mjs";
import { handleLoadCommand } from "./load_command.mjs";
import { handleSaveCommand } from "./save_command.mjs";
import { handleStatsCommand } from "./stats_command.mjs";

const commands = {
    "/load": handleLoadCommand,
    "/save": handleSaveCommand,
    "/stats": handleStatsCommand,
    "/hrdina": handleHeroCommand,
    "/help": handleHelpCommand,
    "/mista": handlePlacesCommand,
    "/kam": handleWhereCommand,
    "/jdi": handleMoveCommand,
    "/go": handleMoveCommand,
    "/seber": handleTakeCommand,
    "/take": handleTakeCommand,
    "/odloz": handleDropCommand,
    "/drop": handleDropCommand,
    "/batoh": handleInventoryCommand,
    "/inventory": handleInventoryCommand,
    "/prozkoumej": handleLookCommand,
    "/look": handleLookCommand,
    "/povolani": handleProfessionCommand
};

export function handleCommand(text) {
    const parts = String(text).trim().split(/\s+/);
    if (!parts[0]) {
        return;
    }
    const commandName = parts.shift().toLowerCase();
    const command = commands[commandName];
    if (command) {
        command(parts);
    } else {
        write(`Příkaz „${commandName}“ neznám. Napiš /help pro seznam příkazů.`);
    }
}
