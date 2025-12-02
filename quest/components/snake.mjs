import { addComment } from "../commentator.mjs";
import Component from "./component.mjs";
import Tools from "../util.mjs";
import { TILE_KEYS } from "../tiles.mjs";
import Player from "./player.mjs";

const HEALTH = { min: 2, max: 4 }

function createSnake(data) {

    return {
        ...Component.createComponent(data), 
        health: Tools.getRandomIntBetween(HEALTH.min, HEALTH.max),
        moveColDown: 0,
        dodge: Math.random() * 0.8,
        strength: 4,
        direction: 1,
    }
}

function update(snake, map) {

    snake.moveColDown--;

    let possibleMoves = [-1, 0, 1];
    let dr = Tools.drawRandomFrom(possibleMoves); 
    let dc = Tools.drawRandomFrom(possibleMoves); 

    let tc = snake.col + dc; 
    let tr = snake.row + dr; 

    if (map[tr][tc] == "." && snake.moveColDown <= 0) {
        snake.row = tr;
        snake.col = tc;
        snake.moveColDown = Math.floor(Math.random() * 120) + 80;
    }  else{
        
    }

}


function fightSnake(snake, player) {

    let damageToPlayer = 0;

    if (Math.random() <= player.dodge) {
        
        addComment("You dodged the slime atack");
    } else {
        damageToPlayer = Math.floor(Math.random() * snake.strength);
        addComment("Slime did " + damageToPlayer + " amount of damage");
    }

    let damageToSnake = player.strength * ((Math.floor(Math.random() * player.force.max)) + player.force.min);
    if (Math.random() <= snake.dodge) {
        damageToSnake = 0;
        addComment("The slime avoided your attack")
    }

    if (player.dexterity < Math.random()) { 
        damageToSnake = 0;
        damageToPlayer += Math.floor(Math.random() * 1);
        addComment("You missed")
    } else {
       
        addComment("You dealt " + damageToSnake + " damage to the Slime")
    }

    
    player.health = Tools.clamp(player.health - damageToPlayer, Player.MIN_HEALTH, Player.MAX_HEALTH); 
    snake.health -= damageToSnake;
}

const Snake = {
    fightSnake,
    createSnake,
    update
}

export default Snake