let board = document.getElementById("board");
let status = document.getElementById("status");
let resetBtn = document.getElementById("reset");

let data = Array(9).fill(null);
let currentPlayer = "X";
let gameActive = true;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

const handleClick = (e) => {
  const index = e.target.dataset.index;
  if (data[index] || !gameActive) return;

  data[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    status.textContent = `${currentPlayer} wins! 🎉`;
    gameActive = false;
  } else if (data.every((cell) => cell)) {
    status.textContent = "It's a draw ";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    status.textContent = `Player ${currentPlayer}'s turn`;
  }
};


data.forEach((_,index) => {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = index;
  cell.addEventListener("click", handleClick);
  board.appendChild(cell);
});


const checkWinner = () => {
  return winningCombos.some((combo) => {
    const [a, b, c] = combo;
    return data[a] && data[a] === data[b] && data[a] === data[c];
  });
};
resetBtn.addEventListener("click", () => {
  data = Array(9).fill(null);
  currentPlayer = "X";
  gameActive = true;
  status.textContent = "Player X's turn";
  document.querySelectorAll(".cell").forEach((cell) => (cell.textContent = ""));
});

status.textContent = "Player X's turn";
