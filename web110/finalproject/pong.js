const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Player paddle variables
let playerY = 150;
const paddleHeight = 100;
const paddleWidth = 15;
const playerSpeed = 5;

// Computer paddle variables
let computerY = 150;
const computerSpeed = 2;
const computerX = canvas.width - 20 - paddleWidth;

// Ball variables
let ballX = 400;
let ballY = 200;
let ballSpeedX = 4;
let ballSpeedY = 3;
const ballRadius = 8;

// Game scores
let playerScore = 0;
let computerScore = 0;

// Game state
let gameRunning = false;
const winningScore = 5;

const startButton = document.getElementById("startButton");
const gameStatus = document.getElementById("gameStatus");

// Keyboard controls
let upPressed = false;
let downPressed = false;

document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowUp") {
        event.preventDefault();
        upPressed = true;
    }

    if (event.key === "ArrowDown") {
        event.preventDefault();
        downPressed = true;
    }
});

document.addEventListener("keyup", function (event) {
    if (event.key === "ArrowUp") {
        upPressed = false;
    }

    if (event.key === "ArrowDown") {
        downPressed = false;
    }
});


// Update game positions
function update() {
    // Player movement
    if (upPressed && playerY > 0) {
        playerY = Math.max(0, playerY - playerSpeed);
    }

    if (downPressed && playerY < canvas.height - paddleHeight) {
        playerY = Math.min(canvas.height - paddleHeight, playerY + playerSpeed);
    }

    // Computer paddle movement
    if (ballY < computerY + paddleHeight / 2 - 5) {
        computerY -= computerSpeed;
    }

    if (ballY > computerY + paddleHeight / 2 + 5) {
        computerY += computerSpeed;
    }

    // Keep computer paddle within the playing field
    computerY = Math.max(0, computerY);
    computerY = Math.min(canvas.height - paddleHeight, computerY);

    // Ball movement
    ballX += ballSpeedX;
    ballY += ballSpeedY;

    // Top wall collision
    if (ballY - ballRadius <= 0) {
        ballY = ballRadius;
        ballSpeedY = -ballSpeedY;
    }

    // Bottom wall collision
    if (ballY + ballRadius >= canvas.height) {
        ballY = canvas.height - ballRadius;
        ballSpeedY = -ballSpeedY;
    }


    // Player paddle collision
    if (
        ballSpeedX < 0 &&
        ballX - ballRadius <= 20 + paddleWidth &&
        ballX + ballRadius >= 20 &&
        ballY + ballRadius >= playerY &&
        ballY - ballRadius <= playerY + paddleHeight
    ) {
        ballX = 20 + paddleWidth + ballRadius
        ballSpeedX = -ballSpeedX * 1.05;
        ballSpeedY = (ballY - (playerY + paddleHeight / 2)) * 0.1;
    }

    // Computer paddle collision
    if (
        ballSpeedX > 0 &&
        ballX + ballRadius >= computerX &&
        ballX - ballRadius <= computerX + paddleWidth &&
        ballY + ballRadius >= computerY &&
        ballY - ballRadius <= computerY + paddleHeight
    ) {
        ballX = computerX - ballRadius;
        ballSpeedX = -ballSpeedX * 1.05;
        ballSpeedY = (ballY - (computerY + paddleHeight / 2)) * 0.1;
    }


    // Computer scores
    if (ballX < -ballRadius) {
        computerScore++;
        resetBall();
    }

    // Player scores
    if (ballX > canvas.width + ballRadius) {
        playerScore++;
        resetBall();
    }
    // Check for a winner
    if (playerScore >= winningScore) {
        gameRunning = false;
        gameStatus.textContent = "You win!";
    }

    if (computerScore >= winningScore) {
        gameRunning = false;
        gameStatus.textContent = "Computer wins!";
    }
}

// Reset ball after a point
function resetBall() {
    ballX = canvas.width / 2;
    ballY = canvas.height / 2;

    if (ballSpeedX > 0) {
        ballSpeedX = -4;
    } else {
        ballSpeedX = 4;
    }
    ballSpeedY = 3;
}

// Draw game elements
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Player paddle
    ctx.fillStyle = "#b8f5ad";
    ctx.fillRect(20, playerY, paddleWidth, paddleHeight);

    // Computer paddle
    ctx.fillRect(computerX, computerY, paddleWidth, paddleHeight);
    // Ball
    ctx.beginPath();
    ctx.arc(ballX, ballY, ballRadius, 0, Math.PI * 2);
    ctx.fill();

    // Center line
    ctx.strokeStyle = "#405440";
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    // Draw the scoreboard
    ctx.fillStyle = "#b8f5ad";
    ctx.font = "32px monospace";
    ctx.textAlign = "center";

    ctx.fillText(playerScore, 300, 50);
    ctx.fillText(computerScore, 500, 50);
}


// Start or restart the game
startButton.addEventListener("click", function () {
    playerScore = 0;
    computerScore = 0;

    playerY = 150;
    computerY = 150;

    ballX = canvas.width / 2;
    ballY = canvas.height / 2;
    ballSpeedX = 4;
    ballSpeedY = 3;

    upPressed = false;
    downPressed = false;

    gameRunning = true;

    gameStatus.textContent = "First to 5 points wins.";
    startButton.textContent = "Restart Game";
});

// Game loop
function gameLoop() {
    if (gameRunning) {
        update();
    }

    draw();
}
setInterval(gameLoop, 1000 / 60);