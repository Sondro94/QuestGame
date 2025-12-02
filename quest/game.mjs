import { debug, displayDebugInfo } from "./debug.mjs";
import DIMENSIONS from "./dimensions.mjs";
import GAME_STATES from "./gameStates.mjs";
import { SPRITES, TILE_KEYS, TILES } from "./tiles.mjs"
import getGameLevelDataFrom from "./level.mjs"
import KEYS from "./io.mjs";
import { addComment, drawComments, getComments, updateComments } from "./commentator.mjs";
import Zombie from "./components/zombie.mjs";
import Snake from "./components/snake.mjs";
import Slime from "./components/slime.mjs";
import Spider from "./components/spider.mjs";
import Golem from "./components/golem.mjs";
import Bat from "./components/bat.mjs";
import Component from "./components/component.mjs";
import Player from "./components/player.mjs";
import Potion from "./components/potion.mjs";
import Tools from "./util.mjs";

const _td = DIMENSIONS.tileDimension;
const _rows = DIMENSIONS.screenRows;        // Remember that rows are y (vertical)
const _cols = DIMENSIONS.screenColumns;     // Remember that cols are x (horizontal)
const _sx = DIMENSIONS.startX;
const _sy = DIMENSIONS.startY;
const _width = DIMENSIONS.totalWidth;
const _height = DIMENSIONS.totalHeight;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.setAttribute("width", DIMENSIONS.totalWidth);
canvas.setAttribute("height", DIMENSIONS.totalHeight);

const PLAYER_SYMBOLE = "H"

let level = null;
let background = null;
let player = null;
let components = [];

const LEVELS = [
  "./levels/level1.lvl",
  "./levels/level2.lvl",
  "./levels/level3.lvl"
];
let currentLevelIndex = 0;


let isGameOver = false;

//#region GAME ENGINE

async function loadLevel(file) {

    components = [];

    level = await getGameLevelDataFrom(file);
    background = renderStructure(level.structure);  

    
    for (let i = 0; i < level.components.length; i++) {
        
        if (level.components[i][0].trim() == PLAYER_SYMBOLE) {
            player = Player.createPlayer(level.components[i])
        } else {

            let comp = null;
            switch (level.components[i][0]) {

                case Component.ids.zombie: comp = Zombie.createZombie(level.components[i]);
                    break;
                
                case Component.ids.slime: comp = Slime.createSlime(level.components[i]);
                    break;

                case Component.ids.snake: comp = Snake.createSnake(level.components[i]);
                    break;

                case Component.ids.spider: comp = Spider.createSpider(level.components[i]);
                    break;
                
                case Component.ids.golem: comp = Golem.createGolem(level.components[i]);
                    break;
                
                case Component.ids.bat: comp = Bat.createBat(level.components[i]);
                    break;

                case Component.ids.potion: comp = Potion.createPotion(level.components[i]);
                    break;

                default: comp = Component.createComponent(level.components[i]);
                    break;
            }

            components.push(comp);
        }
    }
}
async function init() {
    await loadLevel("./levels/level1.lvl");
    loop();

}

async function loop() {
    await update();
    draw();
    requestAnimationFrame(loop);
}

async function update() {

    if (isGameOver) {
        return;
    }
    
    let dr = 0;
    let dc = 0;

    if (KEYS.ArrowDown) {
        dr = 1;
    } else if (KEYS.ArrowUp) {
        dr = -1;
    }

    if (KEYS.ArrowLeft) {
        dc = -1;
    } else if (KEYS.ArrowRight) {
        dc = 1;
    }

    let tr = player.row + dr;
    let tc = player.col + dc;

    // Do not walk through walls.
    if (level.structure[tr][tc] !== TILES["."].symbole) {
        tr = player.row;
        tc = player.col;
    }

    // Interactions between player and components
    let keep = [];
    for (let component of components) {

        if (component.row == tr && component.col == tc) {
            if (component.symbole == "K") {
                Player.addToInventory("Key");
                addComment("Found a shiny new key");
            }
            else if (component.symbole == "D" && Player.hasItemInInventory("Key")) {
                Player.removeFromInventory("Key")
            }
            else if (component.symbole == Component.ids.zombie) {
                tr = player.row;
                tc = player.col;

                Zombie.fightZombie(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }
            else if (component.symbole == Component.ids.slime) {
                tr = player.row;
                tc = player.col;

                Slime.fightSlime(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }

            else if (component.symbole == Component.ids.snake) {
                tr = player.row;
                tc = player.col;

                Snake.fightSnake(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }
            else if (component.symbole == Component.ids.spider) {
                tr = player.row;
                tc = player.col;

                Spider.fightSpider(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }
            else if (component.symbole == Component.ids.golem) {
                tr = player.row;
                tc = player.col;

                Golem.fightGolem(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }
            else if (component.symbole == Component.ids.bat) {
                tr = player.row;
                tc = player.col;

                Bat.fightBat(component, player)

                if (component.health > 0) {
                    keep.push(component);
                }
            }
            else if (component.symbole == Component.ids.exit) {
    currentLevelIndex++;
    if (currentLevelIndex < LEVELS.length) {
        await loadLevel(LEVELS[currentLevelIndex]);
        return;
    } else {
        addComment("🎉 Victory!");
        isGameOver = true;
        return;
    }
            }

            else if (component.symbole == Component.ids.potion) {
                console.log(component);
                player[component.attribute] += component.effect;
                addComment("You drank " + component.name + " effect is " + component.effect);
            }
            else {
                keep.push(component)
                tr = player.row;
                tc = player.col;
            }
        } else {

            if (component.symbole === Component.ids.zombie) {
                Zombie.update(component, level.structure);
            } else if (component.symbole === Component.ids.slime) {
               Slime.update(component, level.structure);
        } else if (component.symbole === Component.ids.snake) {
               Snake.update(component, level.structure);
        } else if (component.symbole === Component.ids.spider) {
               Spider.update(component, level.structure);

               
            } else if (component.symbole === Component.ids.golem) {
               Golem.update(component, level.structure);

               
            } else if (component.symbole === Component.ids.bat) {
               Bat.update(component, level.structure);

               
            }
            keep.push(component);
        }
    }

    components = keep;

    player.row = tr;
    player.col = tc;

    if (player.health <= 0) {

        isGameOver = true;
    }

    updateComments();

}


function draw() {
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    ctx.save();

    ctx.drawImage(background, 0, 0);
    Player.draw(ctx);
    drawHUD(ctx);

    // The following loop draws all the remaning items.
    // It can be done much cleaner, infact there are clues in the current loop as to how it could be made cleaner.
    for (let item of components) {

        let y = (item.row * _td) + _sx;
        let x = (item.col * _td) + _sy;

        try {
            if (item.symbole == "P") {
                Potion.draw(ctx, item);
            } else {
                TILES[item.symbole].draw(ctx, x, y, _td, _td);
            }
        } catch (error) {
            console.warn("No draw function for ", type);
        }

    }

    if (isGameOver) {
        ctx.fillStyle = "White";
        ctx.font = "60px 'Jacquard 12'";
        let txt = "GAME OVER";
        let bounds = Tools.getTextBounds(ctx, txt);
        let x = (_width * 0.5) - (bounds.width * 0.5);
        let y = (_height * 0.5) - (bounds.height * 0.5);
        ctx.fillText(txt, x, y);
    } else {
        drawComments(ctx);
    }

    // Code after this point is for debuging suport. 
    if (debug) {
        displayDebugInfo(ctx)
    }

    ctx.restore();
}

//#endregion

function drawHUD(ctx) {
    let healthDisplay = ["❤️", "❤️", "💛", "💛", "💛", "💚", "💚", "💚", "💚", "💚"].slice(0, player.health).join("");
    healthDisplay = healthDisplay.padEnd(Player.MAX_HEALTH * 2, "💀");
    ctx.fillText(healthDisplay, DIMENSIONS.padding, DIMENSIONS.padding * 0.75);

}

//#region utility functions

function renderStructure(structure) {

    const offscreen = new OffscreenCanvas(_width, _height);
    const ctx = offscreen.getContext('2d');

    for (let i = 0; i < _rows; i++) {
        for (let j = 0; j < _cols; j++) {

            if (structure.length > i && structure[i].length > j) {
                let type = structure[i][j];
                if (TILES[type]) {
                    try {
                        TILES[type].draw(ctx, _sx + j * _td, _sy + i * _td, _td, _td);
                    } catch (err) {
                        console.warn("No draw function for ", type)
                    }
                } else {
                    console.warn("Tile type is not defined ", type);
                }
            }
        }
    }

    return offscreen.transferToImageBitmap();
}

//#endregion




// Start game.
await init();
