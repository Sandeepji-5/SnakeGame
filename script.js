const board = document.querySelector(".board");
const startButton = document.querySelector('.btn-start');
const columnWidth = 50;
const rowWidth = 50;
const col = Math.floor(board.clientWidth / columnWidth);
const row = Math.floor(board.clientHeight / rowWidth);
const blocks = [];
const modal = document.querySelector('.modal');
const gameOver = document.querySelector('.game-over');
const startGame = document.querySelector('.start-game');

const restartButton = document.querySelector('.btn-restart');
let intervalId = null;



const scoreCount = document.getElementById("score");
const highScoreElement = document.getElementById("high-score");

const timeElement = document.getElementById('time');
let timerIntervalId = null;

let score = 0;
let highScore = localStorage.getItem('highScore') || 0; 
let time = `00-00`;
highScoreElement.innerHTML = `${highScore}`;


// for( let i = 0; i< row*col; i++)
//     {
//     let block = document.createElement('div');
//     block.classList.add('block');
//     block.style.backgroundColor = "red";
//     board.appendChild(block);
// }

let snake = [{ x: 1, y: 3 }];
let food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) }
console.log("food", food.x, food.y);

for (let r = 0; r < row; r++) {
    for (let c = 0; c < col; c++) {
        let block = document.createElement('div');
        block.classList.add('block');
        // block.innerHTML = `${r}-${c}`
        board.appendChild(block);
        blocks[`${r}-${c}`] = block;
        // block.style.backgroundColor = "lightgrey";  

    }
}


restartButton.addEventListener("click", restartGame);



let direction = "left";
function render() {
    let head = null;

    blocks[`${food.x}-${food.y}`]?.classList.add("food");
    blocks[`${snake[snake.length - 1].x}-${snake[snake.length - 1].y}`]?.classList.remove("fill");

    if (direction === 'left') {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === 'right') {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === 'up') {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }
    else if (direction === 'down') {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }

    if (food.x == head.x && food.y == head.y) {


        blocks[`${food.x}-${food.y}`].classList.remove("food");

        snake.push({ x: snake[snake.length - 1].x, y: snake[snake.length - 1].y });
        food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) };

        blocks[`${food.x}-${food.y}`]?.classList.add("food");
        score += 10;
        scoreCount.innerHTML = `${score}`;

        let showhigh = JSON.parse(localStorage.getItem('highScore'));
         highScore = Math.max(score, showhigh);
       localStorage.setItem( 'highScore',JSON.stringify(highScore));
       
       

    }

    if (head.x < 0 || head.x >= row || head.y < 0 || head.y >= col) {

        clearInterval(intervalId);
        modal.style.display = "flex";
        startGame.style.display = "none";
        gameOver.style.display = "flex";
        gameOver.style.gap = "40px";

        return;
    }

    snake.unshift(head);
    snake.pop();
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`]?.classList.add("fill");
    })
}


function restartGame() {
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  highScore = localStorage.getItem('highScore');
  highScoreElement.innerHTML = `${highScore}`;
    score = 0;
    time = `00-00`;
    timeElement.innerHTML = time;
    scoreCount.innerHTML = `${score}`;

    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`]?.classList.remove("fill");
    });
    modal.style.display = "none";
    snake = [{ x: 1, y: 3 }];
    food = { x: Math.floor(Math.random() * row), y: Math.floor(Math.random() * col) };
    intervalId = setInterval(() => {
        modal.style.display = "none";
        render();
    }, 800)
}





startGame.addEventListener("click", () => {
    timerIntervalId = setInterval(() => {
        let [mins, secs] = time.split('-').map(Number);
        secs += 1;
        if (secs === 60) {
            mins += 1;
            secs = 0;
        }
        time = `${mins}-${secs}`;
        timeElement.innerHTML = time;
    }, 1000);





    intervalId = setInterval(() => {
        modal.style.display = "none";
        render();
    }, 200)
})


addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
        direction = "up";
    }
    else if (event.key === "ArrowDown") {
        direction = "down";
    }
    else if (event.key === "ArrowRight") {
        direction = "right";
    }
    else if (event.key === "ArrowLeft") {
        direction = "left";
    }
})
