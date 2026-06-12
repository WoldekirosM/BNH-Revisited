// Game choices are stored in an array so the computer can select by index.
const choices = ["Bear", "Ninja", "Hunter"];

// Win counters are outside the function so the totals stay saved after each click.
let playerWins = 0;
let computerWins = 0;

const introSection = document.getElementById("introSection");
const resultSection = document.getElementById("resultSection");

const bearButton = document.getElementById("bearButton");
const ninjaButton = document.getElementById("ninjaButton");
const hunterButton = document.getElementById("hunterButton");
const playAgainButton = document.getElementById("playAgainButton");

const playerChoiceDisplay = document.getElementById("playerChoiceDisplay");
const computerChoiceDisplay = document.getElementById("computerChoiceDisplay");
const winnerDisplay = document.getElementById("winnerDisplay");
const playerWinsDisplay = document.getElementById("playerWinsDisplay");
const computerWinsDisplay = document.getElementById("computerWinsDisplay");

// This function runs one single game after the player clicks a choice button.
function playGame(playerChoice) {
  const randomIndex = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomIndex];

  let resultMessage = "";

  if (playerChoice === computerChoice) {
    resultMessage = "This game is a tie.";
  } else if (
    (playerChoice === "Bear" && computerChoice === "Ninja") ||
    (playerChoice === "Ninja" && computerChoice === "Hunter") ||
    (playerChoice === "Hunter" && computerChoice === "Bear")
  ) {
    resultMessage = "You win this game.";
    playerWins++;
  } else {
    resultMessage = "The computer wins this game.";
    computerWins++;
  }

  playerChoiceDisplay.textContent = "You chose: " + playerChoice;
  computerChoiceDisplay.textContent = "The computer chose: " + computerChoice;
  winnerDisplay.textContent = resultMessage;

  playerWinsDisplay.textContent = "Player Wins: " + playerWins;
  computerWinsDisplay.textContent = "Computer Wins: " + computerWins;

  introSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
}

// Button events call the game function instead of holding all game logic inside the event.
bearButton.addEventListener("click", function () {
  playGame("Bear");
});

ninjaButton.addEventListener("click", function () {
  playGame("Ninja");
});

hunterButton.addEventListener("click", function () {
  playGame("Hunter");
});

// Play again returns the player to the starting display while keeping win totals.
playAgainButton.addEventListener("click", function () {
  resultSection.classList.add("hidden");
  introSection.classList.remove("hidden");
});