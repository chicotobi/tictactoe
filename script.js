const canvas = document.querySelector('#game');
const context = canvas.getContext('2d');
const scoreText = document.querySelector('#score');
const resetButton = document.querySelector('#reset');

const size = 18;
const cells = canvas.width / size;

let snake;
let food;
let direction;
let nextDirection;
let score;
let timer;

function randomFood() {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * cells),
      y: Math.floor(Math.random() * cells)
    };
  } while (snake.some(part => part.x === position.x && part.y === position.y));
  return position;
}

function draw() {
  context.fillStyle = '#eef5ed';
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle grid makes it easier to follow the snake.
  context.strokeStyle = '#dce8da';
  context.lineWidth = 1;
  for (let position = 0; position <= canvas.width; position += size) {
    context.beginPath();
    context.moveTo(position, 0);
    context.lineTo(position, canvas.height);
    context.stroke();
    context.beginPath();
    context.moveTo(0, position);
    context.lineTo(canvas.width, position);
    context.stroke();
  }

  context.fillStyle = '#e63946';
  context.beginPath();
  context.arc(food.x * size + size / 2, food.y * size + size / 2, size * 0.38, 0, Math.PI * 2);
  context.fill();

  snake.forEach((part, index) => {
    context.fillStyle = index === 0 ? '#14532d' : '#22a447';
    context.beginPath();
    context.roundRect(part.x * size + 1, part.y * size + 1, size - 2, size - 2, 5);
    context.fill();
  });
}

function endGame() {
  clearInterval(timer);
  scoreText.textContent = `Game over — Score: ${score}`;
}

function step() {
  direction = nextDirection;
  const head = snake[0];
  const next = {
    x: head.x + direction.x,
    y: head.y + direction.y
  };

  const hitWall = next.x < 0 || next.x >= cells || next.y < 0 || next.y >= cells;
  const hitSelf = snake.some(part => part.x === next.x && part.y === next.y);

  if (hitWall || hitSelf) {
    endGame();
    return;
  }

  snake.unshift(next);

  if (next.x === food.x && next.y === food.y) {
    score += 1;
    scoreText.textContent = `Score: ${score}`;
    food = randomFood();
  } else {
    snake.pop();
  }

  draw();
}

function setDirection(name) {
  const directions = {
    up: { x: 0, y: -1 },
    down: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 }
  };

  const candidate = directions[name];
  if (candidate.x + direction.x === 0 && candidate.y + direction.y === 0) return;
  nextDirection = candidate;
}

function reset() {
  clearInterval(timer);
  snake = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
    { x: 7, y: 10 }
  ];
  direction = { x: 1, y: 0 };
  nextDirection = direction;
  score = 0;
  scoreText.textContent = 'Score: 0';
  food = randomFood();
  draw();
  timer = setInterval(step, 140);
}

document.querySelectorAll('[data-direction]').forEach(button => {
  button.addEventListener('click', () => setDirection(button.dataset.direction));
});

document.addEventListener('keydown', event => {
  const names = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right'
  };
  if (names[event.key]) {
    event.preventDefault();
    setDirection(names[event.key]);
  }
});

resetButton.addEventListener('click', reset);
reset();
