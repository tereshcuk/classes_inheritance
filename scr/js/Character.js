
export default class Character {
  constructor(name, type) {
    const validTypes = ["Bowman", "Swordsman", "Magician", "Daemon", "Undead", "Zombie"];
    
    if (typeof name !== "string" || name.length < 2 || name.length > 10) {
      throw new Error("Имя должно быть строкой длиной от 2 до 10 символов.");
    }
    
    if (!validTypes.includes(type)) {
      throw new Error("Тип персонажа указан неверно.");
    }
    
    this.name = name;
    this.type = type;
    this.health = 100;
    this.level = 1;
    this.attack = null;
    this.defence = null;
  }

levelUp() {
    if (this.health <= 0) {
      throw new Error("Нельзя поднять уровень мёртвого персонажа!");
    }

    this.level += 1;
    this.attack *= 1.2;
    this.defence *= 1.2;
    this.health = 100;
  }

  
  damage(points) {
    this.health -= Math.max(0, points * (1 - this.defence / 100)); 
    this.health = Math.max(0, this.health);    
  }

}

