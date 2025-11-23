import Bowman from   "./js/Bowman.js";
import Daemon from   "./js/Daemon.js";
import Swordsman from "./js/Swordsman.js";
import Magician from   "./js/Magician.js";
import Undead from   "./js/Undead.js";
import Zombie from   "./js/Zombie.js";


export const bowman = new Bowman("myBowman", "Bowman");
console.log(bowman);
export const daemon = new Daemon("myDaemon", "Daemon");
console.log(daemon);
export const magician = new Magician("myMagician", "Magician");
console.log(magician);
export const swordsman = new Swordsman("mySwordman", "Swordsman");
console.log(swordsman);
export const undead = new Undead("myUndead", "Undead");
console.log(undead);
export const zombie = new Zombie("myZombie", "Zombie");
console.log(zombie);