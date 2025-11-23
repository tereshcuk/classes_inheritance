import { bowman, daemon, magician, swordsman, undead, zombie } from "../../index.js";

test("newBowman", () => {
     
    const heroes_bowman = {
        name: "myBowman",
        type: "Bowman",
        health: 100,
        level: 1,
        attack: 25,
        defence: 25
    };
    const my_bowman = bowman;
    expect(my_bowman).toEqual(heroes_bowman);
  }) ; 

  test("newDaemon", () => {
     
    const heroes_daemon = {
        name: "myDaemon",
        type: "Daemon",
        health: 100,
        level: 1,
        attack: 10,
        defence: 40
    };
    const my_daemon = daemon;
    expect(my_daemon).toEqual(heroes_daemon);
  }) ; 

  test("newMagician", () => {
     
    const heroes_magician = {
        name: "myMagician",
        type: "Magician",
        health: 100,
        level: 1,
        attack: 10,
        defence: 40
    };
    const my_magician = magician;
    expect(my_magician).toEqual(heroes_magician);
  }) ; 

  test("newSwordman", () => {
     
    const heroes_swordman = {
        name: "mySwordman",
        type: "Swordsman",
        health: 100,
        level: 1,
        attack: 40,
        defence: 10
    };
    const my_swordman = swordsman;
    expect(my_swordman).toEqual(heroes_swordman);
  }) ; 

  test("newZombie", () => {
     
    const heroes_zombie = {
        name: "myZombie",
        type: "Zombie",
        health: 100,
        level: 1,
        attack: 40,
        defence: 10
    };
    const my_zombie = zombie;
    expect(my_zombie).toEqual(heroes_zombie);
  }) ;
  
  test("newUndead", () => {
     
    const heroes_undead = {
        name: "myUndead",
        type: "Undead",
        health: 100,
        level: 1,
        attack: 25,
        defence: 25
    };
    const my_undead = undead;
    expect(my_undead).toEqual(heroes_undead);
  }) ;

  test("levelUp", () => {
     
    const heroes_undead = {
        name: "myUndead",
        type: "Undead",
        health: 100,
        level: 2,
        attack: 30,
        defence: 30
    };
    
    const my_undead = undead;
    undead.levelUp();    
    expect(my_undead).toEqual(heroes_undead);
  }) ;

  test("damage", () => {
     
    const heroes_undead = {
        name: "myUndead",
        type: "Undead",
        health: 65,
        level: 2,
        attack: 30,
        defence: 30
    };
    
    const my_undead = undead;
    undead.damage(50);    
    expect(my_undead).toEqual(heroes_undead);
  }) ;

  test("damage_0)", () => {
     
    const heroes_undead = {
        name: "myUndead",
        type: "Undead",
        health: 0,
        level: 2,
        attack: 30,
        defence: 30
    };
    
    const my_undead = undead;
    undead.damage(200);    
    expect(my_undead).toEqual(heroes_undead);
  }) ;




