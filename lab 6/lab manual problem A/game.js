// Game state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

const choices = ["rock", "paper", "scissors"];

// Starts the game after validating the player's name
function startGame() {
  const nameInput = document.getElementById("playerName").value.trim();

  if (nameInput === "") {
    alert("Please enter your name.");
    return;
  }

  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + nameInput + "!";
  document.getElementById("startTime").innerHTML = "Game started: " + new Date().toString();
}

// Returns a random choice ("rock", "paper", or "scissors") using Math.floor and Math.random
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

// Plays one round, updates images, result colour, scores, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update player and computer image attributes
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome;
  let colour;

  if (playerChoice === computerChoice) {
    outcome = "Draw";
    colour = "grey";
    draws++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    colour = "green";
    wins++;
  } else {
    outcome = "Lose";
    colour = "red";
    losses++;
  }

  results.push(outcome);

  // Update result text and colour
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = "Round " + roundCount + ": You chose " + playerChoice +
    ", Computer chose " + computerChoice + " — " + outcome + "!";
  resultEl.style.color = colour;

  // Update scoreboard counts
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Append row to the history table
  const rowHTML =
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td style='color:" + colour + "; font-weight:bold;'>" + outcome + "</td>" +
    "</tr>";
  document.getElementById("historyBody").innerHTML += rowHTML;
}

// Uses a for loop over results to calculate and display total rounds and rounded win percentage
function showSummary() {
  const totalRounds = results.length;
  let winCount = 0;

  for (let i = 0; i < totalRounds; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const percentage = totalRounds === 0 ? 0 : Math.round((winCount / totalRounds) * 100);
  document.getElementById("summaryText").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%.";
}

// Resets scores, history table, results array, and result display
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("summaryText").innerHTML = "";

  const resultEl = document.getElementById("result");
  resultEl.innerHTML = "";
  resultEl.style.color = "grey";
}