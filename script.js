const cells = [...document.querySelectorAll('.cell')];
const status = document.querySelector('#status');
const resetButton = document.querySelector('#reset');

let board = Array(9).fill('');
let currentPlayer = 'X';
let gameOver = false;

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function winner() {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.every(Boolean) ? 'Draw' : null;
}

function play(index) {
  if (gameOver || board[index]) return;

  board[index] = currentPlayer;
  cells[index].textContent = currentPlayer;

  const result = winner();
  if (result) {
    gameOver = true;
    status.textContent = result === 'Draw' ? "It's a draw!" : `Player ${result} wins!`;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  status.textContent = `Player ${currentPlayer}'s turn`;
}

function reset() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = "Player X's turn";
  cells.forEach(cell => {
    cell.textContent = '';
  });
}

cells.forEach(cell => {
  cell.addEventListener('click', () => play(Number(cell.dataset.index)));
});

resetButton.addEventListener('click', reset);
