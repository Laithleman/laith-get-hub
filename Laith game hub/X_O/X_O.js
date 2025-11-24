// Global variables
let turn = 'X';
let squares = [];
let gameMode = '';

// Display the winning message
function showWinner(winner) {
    const messageBox = document.getElementById("winning-message");
    const messageText = document.getElementById("message-text");
    messageText.innerHTML = winner;
    messageBox.style.display = "flex";
}    

// Restart the game and reset the board
function restartGame() {
    for (let i = 1; i < 10; i++) {
        document.getElementById("item" + i).innerHTML = '';
        document.getElementById("item" + i).style.background = 'white';
    }
    squares = [];
    document.getElementById("winning-message").style.display = "none";
    turn = 'X';
    gameMode = '';
    document.getElementById("mode-select").style.display = "flex";
    document.getElementById("board").style.display = "none";
}

// Set the game mode (vs friend or vs computer)
function chooseMode(mode) {
    gameMode = mode;
    document.getElementById("mode-select").style.display = "none";
    document.getElementById("board").style.display = "grid";
}

// Handle click on board cell
function board(id) {
    let element = document.getElementById(id);
    if (element.innerHTML !== '') return;

    if (gameMode === "friend") {
        element.innerHTML = turn;
        element.style.color = (turn === 'X') ? "blue" : "red";
        Winner();
        turn = (turn === 'X') ? 'O' : 'X';
    }

    if (gameMode === "computer" && turn === 'X') {
        element.innerHTML = 'X';
        element.style.color = "blue";
        Winner();
        turn = 'O';
        setTimeout(computerMove, 500);
    }
}

// Computer makes a random move
function computerMove() {
    if (turn !== "O") return;

    let emptyCell = [];
    for (let i = 1; i <= 9; i++) {
        if (document.getElementById("item" + i).innerHTML === "") {
            emptyCell.push(i);
        }
    }
    
    if (emptyCell.length === 0) return;

    let randomIndex = Math.floor(Math.random() * emptyCell.length);
    let cellId = "item" + emptyCell[randomIndex];
    let cell = document.getElementById(cellId);

    cell.innerHTML = 'O';
    cell.style.color = "red";
    Winner();
    turn = 'X';
}

// Highlight the 3 winning cells
function bgWinner(num1, num2, num3) {
    document.getElementById('item' + num1).style.background = '#B0B0B0';
    document.getElementById('item' + num2).style.background = '#B0B0B0';
    document.getElementById('item' + num3).style.background = '#B0B0B0';
    showWinner(squares[num1] + " Wins!");
}

// Check if there's a winner or a draw
function Winner() {
    for (let i = 1; i < 10; i++) {
        squares[i] = document.getElementById("item" + i).innerHTML;
    }

    if (squares[1] === squares[2] && squares[2] === squares[3] && squares[1] !== '') return bgWinner(1, 2, 3), true;
    if (squares[4] === squares[5] && squares[5] === squares[6] && squares[4] !== '') return bgWinner(4, 5, 6), true;
    if (squares[7] === squares[8] && squares[8] === squares[9] && squares[7] !== '') return bgWinner(7, 8, 9), true;
    if (squares[1] === squares[4] && squares[4] === squares[7] && squares[1] !== '') return bgWinner(1, 4, 7), true;
    if (squares[2] === squares[5] && squares[5] === squares[8] && squares[2] !== '') return bgWinner(2, 5, 8), true;
    if (squares[3] === squares[6] && squares[6] === squares[9] && squares[3] !== '') return bgWinner(3, 6, 9), true;
    if (squares[1] === squares[5] && squares[5] === squares[9] && squares[1] !== '') return bgWinner(1, 5, 9), true;
    if (squares[3] === squares[5] && squares[5] === squares[7] && squares[3] !== '') return bgWinner(3, 5, 7), true;

    let draw = true;
    for (let i = 1; i < 10; i++) {
        if (squares[i] === '') {
            draw = false;
        }
    }
    if (draw) {
        showWinner("Draw!");
        return true;
    }
    return false;
}

// Hide winning message on page load
window.onload = function () {
    document.getElementById("winning-message").style.display = "none";
}
