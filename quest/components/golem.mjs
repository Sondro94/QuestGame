import { addComment } from "../commentator.mjs";
import Component from "./component.mjs";
import Tools from "../util.mjs";
import { TILE_KEYS } from "../tiles.mjs";
import Player from "./player.mjs";

const HEALTH = { min: 40, max: 60 }

function createGolem(data) {

    return {
        ...Component.createComponent(data),
        health: Tools.getRandomIntBetween(HEALTH.min, HEALTH.max),
        moveColDown: 0,
        dodge: Math.random() * 0.5,
        strength: 15,
        direction: 1,
    }
}

function update(golem, map) {

    golem.moveColDown--;

    let possibleMoves = [-1, 0, 1];
    let dr = Tools.drawRandomFrom(possibleMoves); 
    let dc = Tools.drawRandomFrom(possibleMoves); 

    let tc = golem.col + dc; 
    let tr = golem.row + dr; 

    if (map[tr][tc] == "." && golem.moveColDown <= 0) {
        golem.row = tr;
        golem.col = tc;
        golem.moveColDown = Math.floor(Math.random() * 120) + 80;
    }  else{
        
    }

}


function fightGolem(golem, player) {

    let damageToPlayer = 0;

    if (Math.random() <= player.dodge) {
        
        addComment("You dodged the slime atack");
    } else {
        damageToPlayer = Math.floor(Math.random() * golem.strength);
        addComment("Slime did " + damageToPlayer + " amount of damage");
    }

    let damageToGolem = player.strength * ((Math.floor(Math.random() * player.force.max)) + player.force.min);
    if (Math.random() <= golem.dodge) {
        damageToGolem = 0;
        addComment("The slime avoided your attack")
    }

    if (player.dexterity < Math.random()) { 
        damageToGolem = 0;
        damageToPlayer += Math.floor(Math.random() * 1);
        addComment("You missed")
    } else {
       
        addComment("You dealt " + damageToGolem + " damage to the Slime")
    }

    
    player.health = Tools.clamp(player.health - damageToPlayer, Player.MIN_HEALTH, Player.MAX_HEALTH); 
    golem.health -= damageToGolem;
}

const Golem = {
    fightGolem,
    createGolem,
    update
}

export default Golem