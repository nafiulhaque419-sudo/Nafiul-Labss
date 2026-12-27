// 1. Game Configuration
const BOARD_SIZE = 6;
const WIN_LENGTH = 4;
const TOTAL_PLAYERS = 2;

const gravityDirections= ["up", "down", "left", "right"];

const PLAYER_TOKENS = {
    1: "red",
    2: "blue"
};

const GRAVITY_VECTORS = {
    up: [-1, 0],
    down: [1, 0],
    left: [0, -1],
    right: [0, 1]
};

const WIN_DIRECTIONS = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
];

const p1Win = document.querySelector("#player1WinAudio");
const p2Win = document.querySelector("#player2WinAudio");


// 2. Game State
let board = [];
let cells=[];
let currentPlayer = 1;
let p1t=0;
let p2t=0;
let placementComplete=false;
let selectedGravity=null;
let lastGravity = {
    1: null,
    2: null
};
let selectedCell = null;
let gameOver = false;
let winner = null;
let moveCount = 0;
let gameStarted = false;
let waitingForGravity = false;


// 3. DOM Elements
const gameBoard = document.querySelector(".game-board");
const gravityButtons = document.querySelectorAll(".gravity-button");
const restartButton = document.querySelector(".secondary-button");
const helpButton = document.querySelector(".primary-button");

const turnHeading = document.querySelector(".turn-card h2");
const turnDescription = document.querySelector(".turn-description");
const turnNumber = document.querySelector(".turn-number");
const turnProgress = document.querySelector(".turn-progress span");

const statusDisplay = document.querySelector(".game-status span:last-child");
const boardHint = document.querySelector(".board-hint");

function creatBoard(){
  board=Array.from({ length: 6 }, () =>
    Array.from({ length: 6 }, () => null)
  );

  cells=[];
  gameBoard.innerHTML="";
  
  for(let i=0; i<BOARD_SIZE; i++){
    let row=[];
    for(let j=0; j<BOARD_SIZE; j++){
      let cell=document.createElement("div");
      cell.className="cell";
      gameBoard.appendChild(cell);
      row.push(cell);
    }
    cells.push(row);
  }
}

function placeToken(){
  for(let i=0; i<BOARD_SIZE; i++){
    for(let j=0; j<BOARD_SIZE; j++){
      cells[i][j].addEventListener("click", ()=>{
        if(board[i][j]!==null || gameOver || placementComplete){
          return;
        }
        
        if(currentPlayer===1){          board[i][j]="red";
           cells[i][j].classList.add("red");
           p1t++;
           if(p1t===4 && p2t===4){
             placementComplete=true;
           }
        }else{
          board[i][j]="blue";
          cells[i][j].classList.add("blue");
          p2t++;
          if(p1t===5 && p2t===5){
             placementComplete=true;
          }
        }

        if(currentPlayer===1){
           currentPlayer=2;
        }else{
          currentPlayer=1;
        }
      });
    }
  }
}

function selectGravity(){
  gravityButtons.forEach(button =>{
    button.addEventListener("click", ()=>{
      if(!placementComplete || gameOver){
        return;
      }

      const direction=button.dataset.direction;

      if(direction===lastGravity[currentPlayer]){
        return;
      }
      console.log(lastGravity);

      selectedGravity=direction;
    });
  });
}

function selectToken() {
  for (let i = 0; i < BOARD_SIZE; i++) {
    for (let j = 0; j < BOARD_SIZE; j++) {

      cells[i][j].addEventListener("click", () => {

        if (!placementComplete || !selectedGravity || gameOver) {
          return;
        }
      
        if (board[i][j] !== PLAYER_TOKENS[currentPlayer]) {
          return;
        }

        selectedCell = [i, j];

        moveToken(selectedCell, selectedGravity);

        let result = checkWinner();
        
        if (result !== null) {
          gameOver = true;
          winner = result;

          if (winner === "red") {
            p1Win.play();
          } else {
            p2Win.play();
          }

          statusDisplay.textContent =
        `Player ${winner === "red" ? 1 : 2} wins!`;
          return;
        }

        lastGravity[currentPlayer]=selectedGravity;

        currentPlayer = currentPlayer === 1 ? 2 : 1;
        selectedGravity = null;
        selectedCell = null;

        updateGravityButtons();
      });
    }
  }
}

function moveToken(position, direction) {
  let [row, col]=position;
  
  let orgRow=row;
  let orgCol=col;

  let [rowChange, colChange]=GRAVITY_VECTORS[direction];

  let nextRow=row+rowChange;
  let nextCol=col+colChange;

  while(nextRow>=0 && nextRow<BOARD_SIZE && nextCol>=0 && nextCol<BOARD_SIZE && board[nextRow][nextCol]===null){
    row=nextRow;
    col=nextCol;

    nextRow+=rowChange;
    nextCol+=colChange;
  }

  let token=board[orgRow][orgCol];
  board[orgRow][orgCol]=null;
  board[row][col]=token;

  cells[orgRow][orgCol].className = "cell";

  cells[row][col].classList.add(token);
}

function updateGravityButtons() {
    gravityButtons.forEach(button => {
        const direction = button.dataset.direction;

        button.classList.remove("selected", "dull");

        if (direction === selectedGravity) {
            button.classList.add("selected");
        }

        if (direction === lastGravity[currentPlayer]) {
            button.classList.add("dull");
        }
    });
}

function checkWinner() {
  for (let i = 0; i < BOARD_SIZE; i++) {
    for (let j = 0; j < BOARD_SIZE; j++) {

      let token = board[i][j];

      if (token === null) {
        continue;
      }

      for (let [rowChange, colChange] of WIN_DIRECTIONS) {

        let count = 1;

        for (let k = 1; k < WIN_LENGTH; k++) {

          let row = i + rowChange * k;
          let col = j + colChange * k;

          if (row < 0 || row >= BOARD_SIZE || col < 0 || col >= BOARD_SIZE || board[row][col] !== token) {
            break;
          }

          count++;
        }

        if (count === WIN_LENGTH) {
          return token;
        }
      }
    }
  }

  return null;
}

function restartGame() {
    board = [];
    cells = [];

    currentPlayer = 1;
    p1t = 0;
    p2t = 0;

    placementComplete = false;
    selectedGravity = null;

    lastGravity = {
        1: null,
        2: null
    };

    selectedCell = null;
    gameOver = false;
    winner = null;
    moveCount = 0;
    gameStarted = false;
    waitingForGravity = false;

    creatBoard();
    placeToken();
    selectGravity();
    selectToken();

    updateGravityButtons();
}

restartButton.addEventListener("click", restartGame);

creatBoard();
placeToken();
selectGravity();
selectToken();