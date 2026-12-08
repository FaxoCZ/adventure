import { write } from "../lib/console/console.mjs";

export function handleHelpCommand() {
    write("/help - shows this info")
    write("/stats - prints player information")
    write("/save - saves progress to a file")
    write("/load - loads progress from a file")
}
