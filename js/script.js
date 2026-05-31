const startScreen = document.getElementById("startScreen");
const loveScreen = document.getElementById("loveScreen");
const heartButton = document.getElementById("heartButton");
const smallHeartsContainer = document.getElementById("smallHearts");
const bgMusic = document.getElementById("bgMusic");

const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const startDate = new Date("2026-05-25T00:00:00");

function createSmallHearts() {
  const heartsCount = 55;

  for (let i = 0; i < heartsCount; i++) {
    const heart = document.createElement("span");

    heart.classList.add("small-heart");
    heart.textContent = "♥";

    const angle = Math.random() * Math.PI * 2;
    const distance = 180 + Math.random() * 220;

    const startX = Math.cos(angle) * distance;
    const startY = Math.sin(angle) * distance;

    const endX = (Math.random() - 0.5) * 130;
    const endY = (Math.random() - 0.5) * 130;

    const size = 12 + Math.random() * 20;
    const delay = Math.random() * 1.2;

    heart.style.left = "50%";
    heart.style.top = "50%";
    heart.style.fontSize = `${size}px`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.setProperty("--start-x", `${startX}px`);
    heart.style.setProperty("--start-y", `${startY}px`);
    heart.style.setProperty("--end-x", `${endX}px`);
    heart.style.setProperty("--end-y", `${endY}px`);

    smallHeartsContainer.appendChild(heart);
  }
}

function updateTimer() {
  const now = new Date();
  const difference = now - startDate;

  if (difference < 0) {
    daysElement.textContent = "0";
    hoursElement.textContent = "0";
    minutesElement.textContent = "0";
    secondsElement.textContent = "0";
    return;
  }

  const seconds = Math.floor(difference / 1000);

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const currentSeconds = seconds % 60;

  daysElement.textContent = days;
  hoursElement.textContent = hours;
  minutesElement.textContent = minutes;
  secondsElement.textContent = currentSeconds;
}

function createFloatingHeart() {
  const heart = document.createElement("span");

  heart.classList.add("floating-heart");
  heart.textContent = "♥";

  const size = 14 + Math.random() * 28;
  const left = Math.random() * 100;
  const duration = 5 + Math.random() * 5;

  heart.style.left = `${left}vw`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}

function startMusic() {
  bgMusic.volume = 0.45;

  bgMusic.play().catch(() => {
    console.log("Браузер заблокировал автозапуск музыки.");
  });
}

heartButton.addEventListener("click", () => {
  startMusic();

  startScreen.classList.add("hide");

  setTimeout(() => {
    loveScreen.classList.add("show");
  }, 450);
});

createSmallHearts();
updateTimer();

setInterval(updateTimer, 1000);
setInterval(createFloatingHeart, 450);