import { addComment } from "../commentator.mjs";
import Component from "./component.mjs";
import Tools from "../util.mjs";
import { TILE_KEYS } from "../tiles.mjs";
import Player from "./player.mjs";

const HEALTH = { min: 1, max: 2 }

function createBat(data) {

    return {
        ...Component.createComponent(data),
        health: Tools.getRandomIntBetween(HEALTH.min, HEALTH.max),
        moveColDown: 0,
        dodge: Math.random() * 0.1,
        strength: 2,
        direction: 1,
    }
}

function update(bat, map) {

    bat.moveColDown--;

    let possibleMoves = [-1, 0, 1];
    let dr = Tools.drawRandomFrom(possibleMoves); 
    let dc = Tools.drawRandomFrom(possibleMoves); 

    let tc = bat.col + dc; 
    let tr = bat.row + dr; 

    if (map[tr][tc] == "." && bat.moveColDown <= 0) {
        bat.row = tr;
        bat.col = tc;
        bat.moveColDown = Math.floor(Math.random() * 120) + 80;
    }  else{
        
    }

}


function fightBat(bat, player) {

    let damageToPlayer = 0;

    if (Math.random() <= player.dodge) {
        
        addComment("You dodged the slime atack");
    } else {
        damageToPlayer = Math.floor(Math.random() * bat.strength);
        addComment("Slime did " + damageToPlayer + " amount of damage");
    }

    let damageToBat = player.strength * ((Math.floor(Math.random() * player.force.max)) + player.force.min);
    if (Math.random() <= bat.dodge) {
        damageToBat = 0;
        addComment("The slime avoided your attack")
    }

    if (player.dexterity < Math.random()) { 
        damageToBat = 0;
        damageToPlayer += Math.floor(Math.random() * 1);
        addComment("You missed")
    } else {
       
        addComment("You dealt " + damageToBat + " damage to the Slime")
    }

    
    player.health = Tools.clamp(player.health - damageToPlayer, Player.MIN_HEALTH, Player.MAX_HEALTH); 
    bat.health -= damageToBat;
}

const Bat = {
    fightBat,
    createBat,
    update
}

export default Bat