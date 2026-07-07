const CHOICES = ["rock", "paper", "scissors"];

const ICONS = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️",
  unknown: "❓",
};

const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const playerChoiceEl = document.getElementById("playerChoice");
const computerChoiceEl = document.getElementById("computerChoice");
const resultMessageEl = document.getElementById("resultMessage");
const roundsPlayedEl = document.getElementById("roundsPlayed");
const drawsCountEl = document.getElementById("drawsCount");
const resetBtn = document.getElementById("resetBtn");
const choiceButtons = document.querySelectorAll(".choice-btn");

let scores = {
  player: 0,
  computer: 0,
  draws: 0,
  rounds: 0,
};

function getComputerChoice() {
  const index = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[index];
}

function getWinner(player, computer) {
  if (player === computer) return "draw";
  if (BEATS[player] === computer) return "player";
  return "computer";
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function updateChoiceDisplay(element, choice) {
  const iconEl = element.querySelector(".choice-icon");
  iconEl.textContent = ICONS[choice];
  element.classList.add("reveal");
}

function resetChoiceDisplay() {
  [playerChoiceEl, computerChoiceEl].forEach((el) => {
    el.querySelector(".choice-icon").textContent = ICONS.unknown;
    el.classList.remove("reveal");
  });
}

function flashScoreCard(selector) {
  const card = document.querySelector(selector);
  card.classList.add("win-flash");
  setTimeout(() => card.classList.remove("win-flash"), 600);
}

function updateScoreboard() {
  playerScoreEl.textContent = scores.player;
  computerScoreEl.textContent = scores.computer;
  roundsPlayedEl.textContent = scores.rounds;
  drawsCountEl.textContent = scores.draws;
}

function getResultMessage(winner, player, computer) {
  if (winner === "draw") {
    return `It's a draw! Both picked ${capitalize(player)}.`;
  }
  if (winner === "player") {
    return `You win! ${capitalize(player)} beats ${capitalize(computer)}.`;
  }
  return `Computer wins! ${capitalize(computer)} beats ${capitalize(player)}.`;
}

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();
  const winner = getWinner(playerChoice, computerChoice);

  updateChoiceDisplay(playerChoiceEl, playerChoice);
  updateChoiceDisplay(computerChoiceEl, computerChoice);

  scores.rounds += 1;

  resultMessageEl.classList.remove("win", "lose", "draw");

  if (winner === "draw") {
    scores.draws += 1;
    resultMessageEl.classList.add("draw");
  } else if (winner === "player") {
    scores.player += 1;
    resultMessageEl.classList.add("win");
    flashScoreCard(".score-card.player");
  } else {
    scores.computer += 1;
    resultMessageEl.classList.add("lose");
    flashScoreCard(".score-card.computer");
  }

  resultMessageEl.textContent = getResultMessage(winner, playerChoice, computerChoice);
  updateScoreboard();
}

function resetGame() {
  scores = { player: 0, computer: 0, draws: 0, rounds: 0 };
  resetChoiceDisplay();
  resultMessageEl.classList.remove("win", "lose", "draw");
  resultMessageEl.textContent = "Choose your weapon!";
  updateScoreboard();
}

choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    playRound(btn.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);

updateScoreboard();
