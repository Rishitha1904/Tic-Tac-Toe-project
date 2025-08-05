const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('reset');
let currentPlayer = 'X';
let board = Array(9).fill('');

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] || checkWinner()) return;
  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    return;
  }
  if (board.every(cell => cell)) {
    statusText.textContent = 'Draw!';
    return;
  }
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWinner() {
  return winPatterns.some(pattern => {
    return pattern.every(i => board[i] === currentPlayer);
  });
}

function resetGame() {
  board.fill('');
  cells.forEach(cell => cell.textContent = '');
  currentPlayer = 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(cell => cell.addEventListener('click', handleClick));
resetBtn.addEventListener('click', resetGame);
