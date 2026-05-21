let currentPlayer = 'X';
let gameActive = true;
const cells = document.querySelectorAll('.cell');
const status = document.getElementById('status');
const board = Array(9).fill(null);

//console.log(board);
// storing the 8 winning combinations in a array
const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],    
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
function checkWinner(board) {
for (const [a,b,c]of winningCombinations) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];// returns X or O
    }
}return null; // no winner yet.
}
//console.log(checkWinner(board)); //should print"X
function handleclick(e){
    const idx = parseInt(e.target.getAttribute('data-index'));

if(!gameActive || board[idx]) return; // ignore click if game is over or cell is occupied
board[idx] = currentPlayer;
e.target.textContent = currentPlayer; // update the UI
const winner= checkWinner(board);
if (winner) {
    status.textContent = winner + ' wins!';
    gameActive = false;
    return;
}
if (!board.includes(null)) {
    status.textContent = "It's a draw!";
    gameActive = false;
    return;
}
currentPlayer= currentPlayer === 'X' ? 'O' : 'X'; // switch player
status.textContent = currentPlayer + "'s turn";
}
cells.forEach(cell => cell.addEventListener('click', handleclick));
const resetButton = document.getElementById('reset');
//RESET BUTTON FUNCTIONALITY
resetButton.addEventListener('click', function() {
    board.fill(null);
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
    gameActive = true;
    status.textContent = 'Your move: X';
});

