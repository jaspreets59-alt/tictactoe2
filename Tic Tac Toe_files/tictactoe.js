
//variables assigned 
const displayPlayer = document.querySelector(".display-player");
// display player is the elemnt that shows the current player
const announcer = document.querySelector(".announcer");
//to store all the tiles in a array
const tiles = Array.from(document.querySelectorAll(".tile"));

/*
currentPlayer is a variable that holds the value for the currentPlayer.

changePlayer is a function that changes the value of currentPlayer to the other player.

userAction is a function that takes in the tile and index as parameters, sets the innerText of the tile to the currentPlayer, adds a class to the tile for styling, and then calls changePlayer to switch to the other player.

The tiles are mapped over, and an event listener is added to each tile that calls userAction when the tile is clicked.
*/
let currentPlayer = "X";

//this bord array will hold the current state of the game
//it will be updated every time a player makes a move
let board = ["", "", "", "", "", "", "", "", ""];
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
const resetButton = document.querySelector(".reset");
let isGameActive = true;
/*
handleResultValidation is a function that checks if the current player has won the game 
or if the game is a tie.
*/
const handleResultValidation = () => {
    let roundWon = false;
    // loop through the winning conditions
    for (let i = 0; i< winningConditions.length; i++) {
        // get teh current winning condition and store in a,b,c variable
        const winCondition = winningConditions[i];
        const a = board[winCondition[0]];
        const b = board[winCondition[1]];
        const c = board[winCondition[2]];


        // if any one is empty then continue to the next 
        if (a === "" || b === "" || c === "") {
            continue;
        }
// if all the three are same then we have a winner
        if ( a===b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        alert("Player " + currentPlayer + " wins!");
    }

    // if there is no winner and the board is full then its a tie
    if (!board.includes("")) {
        alert("It's a tie!");
    }
}


const handleResultValidation = () => {
    let roundWon = false;
    for (let i = 0; i< winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        const a = board[winCondition[0]];
        const b = board[winCondition[1]];
        const c = board[winCondition[2]];

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if ( a===b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        alert("Player " + currentPlayer + " wins!");
    }

    if (!board.includes("")) {
        alert("It's a tie!");
    }
}

const changePlayer = () => {
    displayPlayer.classList.remove("player" + currentPlayer);
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }
    displayPlayer.innerText = currentPlayer;
    displayPlayer.classList.add("player" + currentPlayer);
}

const userAction = (tile, index) => {
    if (isGameActive){
    tile.innerText = currentPlayer;
    tile.classList.add("player" + currentPlayer);
    board[index] = currentPlayer;
    handleResultValidation();
    changePlayer();
    resetButton.addEventListener("click", () =>{
    board = ["", "", "", "", "", "", "", "", ""];

    isGameActive = true;
    if (currentPlayer === "O") {
        changePlayer();
    }
    tiles.forEach(tile => {
        tile.innerText = "";
        tile.classList.remove("playerX");
        tile.classList.remove("playerO");
    });
})
}
}
tiles.map((tile, index) => {
    tile.addEventListener("click", () => userAction(tile, index));
})

//create a function
const myfunc = () => {
    console.log("Hello World");
}
const calculate = (a,b, operator) => {
    if (operator === "+") {
        console.log("Sum of 2 numbers are" + (a + b));
    }
    if (operator === "-") {
        console.log("Difference of 2 numbers are" + (a - b));
    }
    if (operator === "*") {
        console.log("Product of 2 numbers are" + (a * b));
    }
     if (operator === "/") {
        console.log("Quotient of 2 numbers are" + (a / b));
    }
}
// call the function
myfunc();

const a = 10;
const b = 20;
console.log(a + b);
const c = 20;
const d = 40;
console.log(c + d);


calculate(20, 40, "+");
calculate(20, 40, "-")

