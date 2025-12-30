const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const retryButton = document.getElementById('retryButton');

const game = new Game();

let lastTime = 0;
const gameSpeed = 200; // milliseconds

// Score, Next, and Hold UI rectangles
const scoreRect = { x: 320, y: 55, width: 170, height: 60 };
const nextRect = { x: 320, y: 215, width: 170, height: 180 };
const holdRect = { x: 320, y: 395, width: 170, height: 180 };

function drawUI() {
    // Draw background
    ctx.fillStyle = Colors.darkBlue;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Score label
    ctx.fillStyle = Colors.white;
    ctx.font = '40px Arial';
    ctx.fillText('Score', 365, 45);

    // Draw Next label
    ctx.fillText('Next', 375, 205);

    // Draw Hold label
    ctx.fillText('Hold', 375, 385);

    // Draw Score box
    ctx.fillStyle = Colors.lightBlue;
    ctx.beginPath();
    ctx.roundRect(scoreRect.x, scoreRect.y, scoreRect.width, scoreRect.height, 10);
    ctx.fill();

    // Draw score value
    ctx.fillStyle = Colors.white;
    ctx.font = '40px Arial';
    const scoreText = game.score.toString();
    const scoreMetrics = ctx.measureText(scoreText);
    ctx.fillText(scoreText, scoreRect.x + (scoreRect.width - scoreMetrics.width) / 2, scoreRect.y + 45);

    // Draw Next box
    ctx.fillStyle = Colors.lightBlue;
    ctx.beginPath();
    ctx.roundRect(nextRect.x, nextRect.y, nextRect.width, nextRect.height, 10);
    ctx.fill();

    // Draw Hold box
    ctx.fillStyle = Colors.lightBlue;
    ctx.beginPath();
    ctx.roundRect(holdRect.x, holdRect.y, holdRect.width, holdRect.height, 10);
    ctx.fill();
}

function update(currentTime) {
    if (currentTime - lastTime > gameSpeed) {
        if (!game.gameOver) {
            game.moveDown();
        }
        lastTime = currentTime;
    }
}

function render() {
    drawUI();
    game.draw(ctx);

    // Show or hide retry button based on game state
    if (game.gameOver) {
        retryButton.style.display = 'block';
    } else {
        retryButton.style.display = 'none';
    }
}

function gameLoop(currentTime) {
    update(currentTime);
    render();
    requestAnimationFrame(gameLoop);
}

// Keyboard event handling
document.addEventListener('keydown', (event) => {
    // Ignore all key presses when game is over
    if (game.gameOver) {
        return;
    }

    switch (event.key) {
        case 'ArrowLeft':
            event.preventDefault();
            game.moveLeft();
            break;
        case 'ArrowRight':
            event.preventDefault();
            game.moveRight();
            break;
        case 'ArrowDown':
            event.preventDefault();
            game.moveDown();
            game.updateScore(0, 1);
            break;
        case 'ArrowUp':
            event.preventDefault();
            game.rotate();
            break;
        case 'Control':
            event.preventDefault();
            game.rotateCounterClockwise();
            break;
        case ' ':
            event.preventDefault();
            game.hardDrop();
            break;
        case 'c':
        case 'C':
            event.preventDefault();
            game.hold();
            break;
    }
});

// Retry button click handler
retryButton.addEventListener('click', () => {
    game.reset();
});

// Start the game loop
requestAnimationFrame(gameLoop);
