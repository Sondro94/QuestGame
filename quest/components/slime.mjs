import { addComment } from "../commentator.mjs";
import Component from "./component.mjs";
import Tools from "../util.mjs";
import { TILE_KEYS } from "../tiles.mjs";
import Player from "./player.mjs";

const HEALTH = { min: 1, max: 2 }

function createSlime(data) {

    return {
        ...Component.createComponent(data),
        health: Tools.getRandomIntBetween(HEALTH.min, HEALTH.max),
        moveColDown: 0,
        dodge: Math.random() * 0.1,
        strength: 2,
        direction: 1,
    }
}

function update(slime, map) {

    slime.moveColDown--;

    let possibleMoves = [-1, 0, 1];
    let dr = Tools.drawRandomFrom(possibleMoves); 
    let dc = Tools.drawRandomFrom(possibleMoves); 

    let tc = slime.col + dc; 
    let tr = slime.row + dr; 

    if (map[tr][tc] == "." && slime.moveColDown <= 0) {
        slime.row = tr;
        slime.col = tc;
        slime.moveColDown = Math.floor(Math.random() * 120) + 80;
    }  else{
        
    }

}


function fightSlime(slime, player) {

    let damageToPlayer = 0;

    if (Math.random() <= player.dodge) {
        
        addComment("You dodged the slime atack");
    } else {
        damageToPlayer = Math.floor(Math.random() * slime.strength);
        addComment("Slime did " + damageToPlayer + " amount of damage");
    }

    let damageToSlime = player.strength * ((Math.floor(Math.random() * player.force.max)) + player.force.min);
    if (Math.random() <= slime.dodge) {
        damageToSlime = 0;
        addComment("The slime avoided your attack")
    }

    if (player.dexterity < Math.random()) { 
        damageToSlime = 0;
        damageToPlayer += Math.floor(Math.random() * 1);
        addComment("You missed")
    } else {
       
        addComment("You dealt " + damageToSlime + " damage to the Slime")
    }

    
    player.health = Tools.clamp(player.health - damageToPlayer, Player.MIN_HEALTH, Player.MAX_HEALTH); 
    slime.health -= damageToSlime;
}

const Slime = {
    fightSlime,
    createSlime,
    update
}

export default Slime