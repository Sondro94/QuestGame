import { addComment } from "../commentator.mjs";
import Component from "./component.mjs";
import Tools from "../util.mjs";
import { TILE_KEYS } from "../tiles.mjs";
import Player from "./player.mjs";

const HEALTH = { min: 2, max: 4 }

function createSpider(data) {

    return {
        ...Component.createComponent(data), 
        health: Tools.getRandomIntBetween(HEALTH.min, HEALTH.max),
        moveColDown: 0,
        dodge: Math.random() * 0.6,
        strength: 7,
        direction: 1,
    }
}

function update(spider, map) {

    spider.moveColDown--;

    let possibleMoves = [-1, 0, 1];
    let dr = Tools.drawRandomFrom(possibleMoves); 
    let dc = Tools.drawRandomFrom(possibleMoves); 

    let tc = spider.col + dc; 
    let tr = spider.row + dr; 

    if (map[tr][tc] == "." && spider.moveColDown <= 0) {
        spider.row = tr;
        spider.col = tc;
        spider.moveColDown = Math.floor(Math.random() * 120) + 80;
    }  else{
        
    }

}


function fightSpider(spider, player) {

    let damageToPlayer = 0;

    if (Math.random() <= player.dodge) {
        
        addComment("You dodged the slime atack");
    } else {
        damageToPlayer = Math.floor(Math.random() * spider.strength);
        addComment("Slime did " + damageToPlayer + " amount of damage");
    }

    let damageToSpider = player.strength * ((Math.floor(Math.random() * player.force.max)) + player.force.min);
    if (Math.random() <= spider.dodge) {
        damageToSpider = 0;
        addComment("The slime avoided your attack")
    }

    if (player.dexterity < Math.random()) { 
        damageToSpider = 0;
        damageToPlayer += Math.floor(Math.random() * 1);
        addComment("You missed")
    } else {
       
        addComment("You dealt " + damageToSpider + " damage to the Slime")
    }

    
    player.health = Tools.clamp(player.health - damageToPlayer, Player.MIN_HEALTH, Player.MAX_HEALTH); 
    spider.health -= damageToSpider;
}

const Spider = {
    fightSpider,
    createSpider,
    update
}

export default Spider