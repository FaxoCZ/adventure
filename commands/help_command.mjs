import { write } from "../lib/console/console.mjs";

export function handleHelpCommand() {
    write("╭────── PŘÍKAZY ──────╮");
    write("/hrdina nebo /stats — jméno, vlastnosti a místo");
    write("/mista — přehled míst");
    write("/kam — cesty z aktuálního místa");
    write("/jdi <směr nebo místo> — pohyb; například /jdi sever");
    write("/seber <předmět> · /odloz <předmět> · /batoh");
    write("/prozkoumej [předmět] — popis okolí nebo předmětu");
    write("/povolani bojovnik|badatel|obchodnik — volba povolání");
    write("/save — uloží hru · /load — načte uloženou hru");
    write("/help — zobrazí tuto nápovědu");
}
