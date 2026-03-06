const gameArea = document.getElementById("gameArea");
const catcher = document.getElementById("catcher");
const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");
const gameOverText = document.getElementById("gameOverText");

let score = 0;
let gameInterval;
let gameRunning = false;

/* Move catcher */

gameArea.addEventListener("mousemove", (e)=>{
    let rect = gameArea.getBoundingClientRect();
    moveCatcher(e.clientX - rect.left);
});

gameArea.addEventListener("touchmove", (e)=>{
    let rect = gameArea.getBoundingClientRect();
    moveCatcher(e.touches[0].clientX - rect.left);
});

function moveCatcher(x){

    let width = catcher.offsetWidth;
    let maxWidth = gameArea.offsetWidth;

    let pos = x - width/2;

    if(pos < 0) pos = 0;
    if(pos > maxWidth - width) pos = maxWidth - width;

    catcher.style.left = pos + "px";
}

/* Create Falling Star */

function createStar(){

    if(!gameRunning) return;

    const star = document.createElement("div");
    star.classList.add("star");

    const stars = ["⭐","🌟","✨","💫"];
    star.innerText = stars[Math.floor(Math.random()*stars.length)];

    let areaWidth = gameArea.offsetWidth;

    star.style.left = Math.random()*areaWidth + "px";
    star.style.top = "-40px";

    gameArea.appendChild(star);

    let collided = false;

    let checkCollision = setInterval(()=>{

        if(!gameRunning || collided) return;

        let catcherRect = catcher.getBoundingClientRect();
        let starRect = star.getBoundingClientRect();

        if(
            starRect.bottom >= catcherRect.top &&
            starRect.left < catcherRect.right &&
            starRect.right > catcherRect.left
        ){
            collided = true;

            score++;
            scoreText.innerText = score;

            star.remove();
            clearInterval(checkCollision);
        }

    },50);

    setTimeout(()=>{
        star.remove();
        clearInterval(checkCollision);
    },6000);
}

/* Start Game */

startBtn.addEventListener("click", ()=>{

    if(gameRunning) return;

    gameRunning = true;

    score = 0;
    scoreText.innerText = score;

    gameOverText.style.display = "none";

    startBtn.innerText = "Game Running...";
    startBtn.disabled = true;
    startBtn.style.opacity = "0.6";

    gameInterval = setInterval(createStar,1200);
});