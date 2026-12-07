import {Player1} from "../playerStats.mjs";

export function setValue()
{
    var spanHP = document.querySelector(".placeholderHP");
    spanHP.textContent = Player1.hp;

    var roomMap = document.querySelector("#room-map");
    roomMap.innerHTML = '<img src="assets/rooms/Tel-Aviv.jpg">';

}

export async function load(file)
{
    // Without a File argument, open the browser's file picker.
    if (!file) {
        document.querySelector("#load-file")?.click();
        return;
    }

    const json = await file.text();
    const data = JSON.parse(json);

    Player1.name = data.name;
    Player1.hp = data.hp;
    Player1.stamina = data.stamina;
    Player1.money = data.money;
    Player1.location = data.location;

    setValue();
}
