const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const pairInput = document.getElementById("pairCount");

const gameBoard = document.getElementById("gameBoard");
const gameContainer = document.querySelector(".game-container");
const startScreen = document.querySelector(".start-screen");
const winScreen = document.querySelector(".win-screen");

const timerEl = document.getElementById("timer");
const attemptsEl = document.getElementById("attempts");
const mistakesEl = document.getElementById("mistakes");

const finalTimeEl = document.getElementById("finalTime");
const finalAttemptsEl = document.getElementById("finalAttempts");
const finalMistakesEl = document.getElementById("finalMistakes");
const accuracyEl = document.getElementById("accuracy");
const bestTimeEl = document.getElementById("bestTime");

let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;

let matchedPairs = 0;
let timer = 0;
let interval;

let attempts = 0;
let mistakes = 0;

startBtn.onclick = startGame;
restartBtn.onclick = () => location.reload();

function startGame() {
  let pairs = parseInt(pairInput.value);

  if (pairs < 2 || pairs > 10) {
    alert("Введите число от 2 до 10");
    return;
  }

  startScreen.classList.add("hidden");
  gameContainer.classList.remove("hidden");

  generateCards(pairs);
  startTimer();
}

function generateCards(pairs) {
  let numbers = [];

  for (let i = 1; i <= pairs; i++) {
    numbers.push(i, i);
  }

  numbers.sort(() => Math.random() - 0.5);

  let cols = Math.ceil(Math.sqrt(numbers.length));
  gameBoard.style.gridTemplateColumns = `repeat(${cols}, 70px)`;

  numbers.forEach(num => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.value = num;

    card.onclick = () => flipCard(card);

    gameBoard.appendChild(card);
    cards.push(card);
  });
}

function flipCard(card) {
  if (lockBoard || card.classList.contains("open") || card.classList.contains("matched")) return;

  card.classList.add("open");
  card.textContent = card.dataset.value;

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;

  checkMatch();
}

function checkMatch() {
  attempts++;
  attemptsEl.textContent = attempts;

  if (firstCard.dataset.value === secondCard.dataset.value) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");

    matchedPairs++;

    resetTurn(); 
    if (matchedPairs === cards.length / 2) {
      setTimeout(winGame, 500);
    }

  } else {
    mistakes++;
    mistakesEl.textContent = mistakes;

    setTimeout(() => {
      firstCard.classList.remove("open");
      secondCard.classList.remove("open");

      firstCard.textContent = "";
      secondCard.textContent = "";

      resetTurn();
    }, 700);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function startTimer() {
  interval = setInterval(() => {
    timer++;
    timerEl.textContent = timer;
  }, 1000);
}

function winGame() {
  clearInterval(interval);

  let accuracy = attempts
    ? ((1 - mistakes / attempts) * 100).toFixed(1)
    : 100;

  let bestTime = localStorage.getItem("bestTime");

  if (!bestTime || timer < bestTime) {
    localStorage.setItem("bestTime", timer);
    bestTime = timer;
  }

  setTimeout(() => {
    gameContainer.classList.add("hidden");
    winScreen.classList.remove("hidden");

    finalTimeEl.textContent = timer + " сек";
    finalAttemptsEl.textContent = attempts;
    finalMistakesEl.textContent = mistakes;
    accuracyEl.textContent = accuracy + "%";
    bestTimeEl.textContent = bestTime + " сек";
  }, 800);
}