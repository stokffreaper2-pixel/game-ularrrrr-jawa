const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
let snake = [{x: 10, y: 10}];
let food = {};
let dx = 0; // Kecepatan x
let dy = 0; // Kecepatan y
let score = 0;
let gameInterval;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Menggambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Menggambar ular
    ctx.fillStyle = 'green';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function update() {
    // Memperbarui posisi kepala ular
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);

    // Mengecek apakah ular makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = `Skor: ${score}`;
        generateFood();
    } else {
        snake.pop(); // Menghapus ekor
    }

    // Mengecek tabrakan dengan dinding atau badan sendiri
    if (
        head.x < 0 || head.x >= canvas.width / gridSize ||
        head.y < 0 || head.y >= canvas.height / gridSize ||
        checkCollision(head)
    ) {
        gameOver();
    }

    draw();
}

function checkCollision(head) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            return true;
        }
    }
    return false;
}

function gameOver() {
    clearInterval(gameInterval);
    alert(`Game Over! Skor kamu: ${score}`);
    restartButton.style.display = 'block';
}

function restartGame() {
    snake = [{x: 10, y: 10}];
    dx = 0;
    dy = 0;
    score = 0;
    scoreDisplay.textContent = 'Skor: 0';
    restartButton.style.display = 'none';
    generateFood();
    gameInterval = setInterval(update, 100);
}

document.addEventListener('keydown', e => {
    switch (e.key) {
        case 'ArrowUp':
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 'ArrowDown':
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 'ArrowLeft':
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 'ArrowRight':
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
    }
});

restartButton.addEventListener('click', restartGame);

// Memulai game pertama kali
generateFood();
gameInterval = setInterval(update, 100);
restartButton.style.display = 'none';