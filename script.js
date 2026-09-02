"use strict";
alert("Designed & developed by SZATEE CODE CRAFT.")
/* ===== STATE ===== */
let secretNumber;
let score;
let highScore = 0;

/* ===== ELEMENTS ===== */

const body = document.body;
const messageEl = document.querySelector(".message");
const scoreEl = document.querySelector(".score");
const highScoreEl = document.querySelector(".highscore");
const numberBox = document.querySelector(".number-box");
const input = document.querySelector(".guess-input");

const checkBtn = document.querySelector(".check");
const againBtn = document.querySelector(".again");
const themeBtn = document.querySelector(".theme-toggle");

/* ===== FUNCTIONS ===== */

const initGame = () => {
  score = 20;
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  scoreEl.textContent = score;
  numberBox.textContent = "?";
  input.value = "";
  displayMessage("Start guessing...");
  body.style.background = "";
};

const displayMessage = (msg) => {
  messageEl.textContent = msg;
};

const checkGuess = () => {
  const guess = Number(input.value);

  if (!guess) {
    displayMessage("⛔ Enter a valid number");
    return;
  }

  if (guess === secretNumber) {
    displayMessage("🎉 Correct Number!");
    numberBox.textContent = secretNumber;
    numberBox.style.transform = "scale(1.1)";

    if (score > highScore) {
      highScore = score;
      highScoreEl.textContent = highScore;
    }
  } else {
    if (score > 1) {
      displayMessage(
        guess > secretNumber ? "📈 Too high!" : "📉 Too low!"
      );
      score--;
      scoreEl.textContent = score;
    } else {
      displayMessage("💥 Game Over!");
      scoreEl.textContent = 0;
    }
  }
};

const toggleTheme = () => {
  body.classList.toggle("dark");
  body.classList.toggle("light");
  themeBtn.textContent =
    body.classList.contains("dark") ? "🌙 Dark Mode" : "☀️ Light Mode";
};

/* ===== EVENTS ===== */
checkBtn.addEventListener("click", checkGuess);
againBtn.addEventListener("click", initGame);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkGuess();
});

themeBtn.addEventListener("click", toggleTheme);

/* ===== START ===== */
initGame();
