export class Player {
  constructor(name, hp, stamina, money, courage, location, inventory = []) {
    this.name = name;
    this.hp = hp;
    this.stamina = stamina;
    this.money = money;
    this.courage = courage;
    this.location = location;
    this.inventory = inventory;
    this.steps = 0;
    this.profession = "poutník";
  }
};

export let Player1 = new Player("Yosef Mizrahi", 100, 5, 0, 7, "Tel Aviv");
