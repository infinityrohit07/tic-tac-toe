/*
  Tic Tac Toe Game Script
  ------------------------
  This file combines landing-page selection and index-page game logic.
  It stores the first player choice in localStorage and uses it to
  determine which symbol plays first on each new game.
*/

// -----------------------------------------------------------------------------
// Game constants and stored state
// -----------------------------------------------------------------------------

// Winning patterns for the 3x3 board, referenced by board indices.
const winningPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// The current active player. This will be bootstrappped from storage.
let currentPlayer =
  localStorage.getItem("ticTacToeCurrentPlayer") ||
  localStorage.getItem("ticTacToeFirstPlayer") ||
  "X";

// Key that tells the landing page to show the player choice card again.
const landingChoiceFlagKey = "ticTacToeReturnToChoice";

// -----------------------------------------------------------------------------
// Storage helpers
// -----------------------------------------------------------------------------

/**
 * Set and persist the first player choice.
 * Called on landing page when the player selects X or O.
 */
function setFirstPlayer(choice) {
  if (choice === "X" || choice === "O") {
    localStorage.setItem("ticTacToeFirstPlayer", choice);
    localStorage.setItem("ticTacToeCurrentPlayer", choice);
    currentPlayer = choice;
  }
}

/**
 * Toggle the active player and persist the new current player.
 */
function togglePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  localStorage.setItem("ticTacToeCurrentPlayer", currentPlayer);
  return currentPlayer;
}

/**
 * Should the page show the landing choice screen after redirect?
 */
function shouldShowLandingChoiceScreen() {
  return localStorage.getItem(landingChoiceFlagKey) === "true";
}

/**
 * Remove the landing choice flag from storage.
 */
function clearLandingChoiceFlag() {
  localStorage.removeItem(landingChoiceFlagKey);
}

/**
 * Signal that the next page load should return to the landing choice screen.
 */
function returnToLandingChoice() {
  localStorage.setItem(landingChoiceFlagKey, "true");
  window.location.href = "landing.html";
}

// -----------------------------------------------------------------------------
// DOM references
// -----------------------------------------------------------------------------

const boxes = document.querySelectorAll(".box");
const resultBoard = document.querySelector(".result-board");
const resultDisplay = document.querySelector(".result");
const resetButton = document.querySelector(".reset");
const newGameButton = document.querySelector(".newGame");
const getStartedButton = document.querySelector(".getStarted");
const container2 = document.querySelector(".container-2");
const choiceButtons = document.querySelectorAll(".container-2 .x, .container-2 .O");
const container1 = document.querySelector(".container-1");

// -----------------------------------------------------------------------------
// Game state
// -----------------------------------------------------------------------------

const gameBoard = Array(9).fill("");
let gameActive = true;

// -----------------------------------------------------------------------------
// Initialization
// -----------------------------------------------------------------------------

if (shouldShowLandingChoiceScreen() && container1 && container2) {
  clearLandingChoiceFlag();
  container1.classList.add("hidden");
  container2.classList.remove("hidden");
}

// Expose selected helpers to the global window object so other scripts can use them.
window.winningPatterns = winningPatterns;
window.getCurrentPlayer = () => currentPlayer;
window.togglePlayer = togglePlayer;

// -----------------------------------------------------------------------------
// Display helpers
// -----------------------------------------------------------------------------

function displayResult(message) {
  if (resultDisplay) {
    resultDisplay.textContent = message;
  }
}

function showResultOverlay() {
  resultBoard?.classList.add("show");
}

function hideResultOverlay() {
  resultBoard?.classList.remove("show");
}

// -----------------------------------------------------------------------------
// Game logic helpers
// -----------------------------------------------------------------------------

function isWinner(board, player) {
  return winningPatterns.some((pattern) =>
    pattern.every((index) => board[index] === player)
  );
}

function handleBoxClick(index, box) {
  if (!gameActive || gameBoard[index] || !box) {
    return;
  }

  gameBoard[index] = currentPlayer;
  box.textContent = currentPlayer;
  box.classList.add(currentPlayer === "X" ? "x-filled" : "o-filled");

  if (isWinner(gameBoard, currentPlayer)) {
    displayResult(`${currentPlayer} wins!`);
    gameActive = false;
    showResultOverlay();
    return;
  }

  if (gameBoard.every((cell) => cell !== "")) {
    displayResult("Draw!");
    gameActive = false;
    showResultOverlay();
    return;
  }

  togglePlayer();
  displayResult(`Current player: ${currentPlayer}`);
}

function resetBoard() {
  gameBoard.fill("");
  gameActive = true;
  boxes.forEach((box) => {
    box.textContent = "";
    box.classList.remove("x-filled", "o-filled");
  });

  hideResultOverlay();

  // Preserve the originally selected first player on reset.
  currentPlayer = localStorage.getItem("ticTacToeFirstPlayer") || "X";
  localStorage.setItem("ticTacToeCurrentPlayer", currentPlayer);
  displayResult(`Current player: ${currentPlayer}`);
}

// -----------------------------------------------------------------------------
// Event binding
// -----------------------------------------------------------------------------

if (boxes.length > 0) {
  boxes.forEach((box, index) => {
    box.addEventListener("click", () => handleBoxClick(index, box));
  });

  resetButton?.addEventListener("click", resetBoard);
  newGameButton?.addEventListener("click", returnToLandingChoice);
  displayResult(`Current player: ${currentPlayer}`);
}

getStartedButton?.addEventListener("click", () => {
  container1?.classList.add("hidden");
  container2?.classList.remove("hidden");
  container2?.scrollIntoView({ behavior: "smooth", block: "center" });
});

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.textContent?.trim();
    if (choice === "X" || choice === "O") {
      setFirstPlayer(choice);
    }
    window.location.href = "index.html";
  });
});
