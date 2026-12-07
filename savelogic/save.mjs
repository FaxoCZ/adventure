import { Player1 } from "../playerStats.mjs";

export function save()
{
    const json = JSON.stringify(Player1, null, 2);
    const file = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "save.json";
    link.click();

    URL.revokeObjectURL(url);

}