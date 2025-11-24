/*
    script.js
    ----------
    Minimal English version of the original game logic.

    - Player clicks a button (rock / scissors / paper)
    - Computer chooses randomly
    - Compare choices and update the DOM with result and scores
*/

// Score counters
let yourPoints = 0;
let computerPoints = 0;

// Return a random computer choice: "rock", "scissors" or "paper"
function getComputerChoice() {
    const options = ["rock", "scissors", "paper"];
    const index = Math.floor(Math.random() * options.length);
    return options[index];
}

// Play one round with the player's choice and update the page
function playRound(playerChoice) {
    const computerChoice = getComputerChoice();
    let resultText = "";

    if (playerChoice === computerChoice) {
        resultText = "Tie! Both chose " + playerChoice;
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        resultText = "You win! " + playerChoice + " beats " + computerChoice;
        yourPoints++;
    } else {
        resultText = "Computer wins! " + computerChoice + " beats " + playerChoice;
        computerPoints++;
    }

    // Update DOM (assume elements exist as in index.html)
    document.getElementById("result").textContent = resultText;
    document.getElementById("yourScore").textContent = "Your score: " + yourPoints;
    document.getElementById("computerScore").textContent = "Computer score: " + computerPoints;
    document.getElementById("yourPoints").textContent = yourPoints;
    document.getElementById("computerPoints").textContent = computerPoints;
}

// Hook up buttons
document.getElementById("rock").addEventListener("click", function () {
    playRound("rock");
});
document.getElementById("scissors").addEventListener("click", function () {
    playRound("scissors");
});
document.getElementById("paper").addEventListener("click", function () {
    playRound("paper");
});