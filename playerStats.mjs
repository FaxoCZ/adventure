export class Player {
  constructor(name, hp, stamina, money, location) {
    this.name = name;
    this.hp = hp;
    this.stamina = stamina;
    this.money = money;
    this.location = location;
  }
};

export let Player1 = new Player("Yosef Mizrahi", 100, 5, 0, "Tel_Aviv"); 