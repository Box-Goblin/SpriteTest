const canvas = document.getElementById("canvas1");
const ctx = canvas.getContext("2d"); // returns CanvasRenderingContext2D object with 2d methods.

const CANVAS_WIDTH = canvas.width = 600; //Assigning 600 to elementObj's property before assigning number to CANVAS_WIDTH, to avoid repeat DOM accesses which might impact performance.
const CANVAS_HEIGHT = canvas.height = 600;
const spriteWidth = 575; //Height and width of each sprite on sprite sheet. Use 391.33 and 357.2 for Neocities on work desktop.
const spriteHeight = 523;
let frameX = 0;
let frameY = 0;
let gameFrame = 0;
let staggerFrames = 2;

let playerState = "idle";
const selector = document.querySelector("select");
selector.addEventListener("change", (event) => {
    playerState = selector.value; //event.target.value
});

const spriteAnimations = {};
const animationStates = [
    {
        name: "idle",
        frames: 7
    },
    {
        name: "jump",
        frames: 7
    },
    {
        name: "fall",
        frames: 7
    },
    {
        name: "run",
        frames: 9
    },
    {
        name: "dizzy",
        frames: 11
    },
    {
        name: "sit",
        frames: 5
    },
    {
        name: "roll",
        frames: 7
    },
    {
        name: "bite",
        frames: 7
    },
    {
        name: "ko",
        frames: 12
    },
    {
        name: "getHit",
        frames: 4
    },
];

const playerImage = new Image();

playerImage.onload = function () {
    // Dynamically calculate frame size for a 12-column, 10-row sheet
    spriteWidth = playerImage.naturalWidth / 12;
    spriteHeight = playerImage.naturalHeight / 10;

    animationStates.forEach((stateObj, index) => {
        let frames = { loc: [] };
        for (let i = 0; i < stateObj.frames; i++) {
            frames.loc.push({ x: i * spriteWidth, y: index * spriteHeight });
        }
        spriteAnimations[stateObj.name] = frames;
    });

    animate();
};

playerImage.onerror = function () {
    ctx.font = "20px sans-serif";
    ctx.fillStyle = "red";
    ctx.fillText("Image failed to load (blocked or 404).", 20, 50);
};

// Always set .src AFTER .onload and .onerror
playerImage.src = "https://www.frankslaboratory.co.uk/downloads/shadow_dog.png?v=3";


function animate () {
    //wipes all content in rectangle from coordinates (0, 0) to (600, 600) or whatever the variables are.
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    let position = Math.floor(gameFrame/staggerFrames) % spriteAnimations[playerState].loc.length;
    let frameX = spriteWidth * position;
    let frameY = spriteAnimations[playerState].loc[position].y;

    //drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight)
    //We've drawn the whole canvas image but only make a portion of the image visible using sx, sy (top left corner), sWidth and sHeight (for the image cutout size itself).
    ctx.drawImage(playerImage, frameX, frameY, spriteWidth, spriteHeight, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    gameFrame++;
    //Doesn't seem to be recursive. Call function then goes on infinite loop based on screen refresh rate.
    requestAnimationFrame(animate);
};

//Async event checks if playerImage loaded, *then* run the animate() function to avoid a perpetually white screen since ctx.drawImage doesn't see any image. Seems like good practice to always load image.
playerImage.onload = function() {
    animate();
};
