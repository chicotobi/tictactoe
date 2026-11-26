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
  context.fillStyle = 'white';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.fillStyle = '#e63946';
  context.fillRect(food.x * size, food.y * size, size - 1, size - 1);

  context.fillStyle = '#3a86ff';
  snake.forEach(part => {
    context.fillRect(part.x * size, part.y * size, size - 1, size - 1);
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
  snake = [{ x: 10, y: 10 }];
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
