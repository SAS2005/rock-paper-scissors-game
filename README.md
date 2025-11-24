# ✂️ Rock – Paper – Scissors (Sten – Sax – Påse)

A simple and fun **Rock–Paper–Scissors game** built in **JavaScript**, where the player chooses Sten/Sax/Påse and the computer picks a random option.  
The game compares both choices and determines the winner. The score updates after every round.

---

## 🚀 Features

- Three player buttons: **Sten**, **Sax**, **Påse**
- Computer chooses randomly
- Scoreboard for both player and computer
- Displays round result clearly
- Beginner-friendly JavaScript logic
- No libraries required (pure JS)

---

## 📄 File Structure

rps-game/
│── index.html
│── script.js
└── README.md

---

## 🧠 What You Learn

- Handling user input via buttons
- Using random numbers in JavaScript
- Updating text inside the DOM
- Game logic using if/else
- Tracking scores with variables

---

## 🔧 How It Works

1. Player clicks a button
2. Computer selects one of:
   - `"sten"`
   - `"sax"`
   - `"påse"`
3. JS compares both values and checks who wins

# Rock – Paper – Scissors

Simple Rock–Paper–Scissors game implemented with plain JavaScript, HTML and CSS. The player clicks one of three buttons (Rock / Scissors / Paper) and the computer makes a random choice. The game determines the winner and updates the score.

## Features

- Three buttons: Rock, Scissors, Paper
- Random computer choice
- Live scoreboard for player and computer
- Clear result message after each round
- No external libraries — pure JavaScript

## Files

- `index.html` — the page and user interface
- `style.css` — basic styling for the buttons and layout
- `script.js` — game logic and DOM updates (well commented)
- `READme` — this file (project notes and instructions)

## How to run

1. Open `index.html` in your browser (double-click the file or run `open index.html` on macOS).
2. Click Rock / Scissors / Paper to play a round.
3. Watch the result message and live score updates.

## Example: game logic (English)

The code uses simple comparisons to determine the winner. Example condition for a player win:

```js
// Player wins when rock beats scissors
playerChoice === "rock" && computerChoice === "scissors";
```

The script file `script.js` contains more comments and exposes `playRound()` and `getComputerChoice()` for debugging in the browser console.

## Notes / Next improvements

- Add a reset button to clear scores
- Show computer's choice as an icon or image
- Add animations for button clicks or round results

Enjoy! If you want, I can also rename this file to `README.md` so it shows up nicely on GitHub.
