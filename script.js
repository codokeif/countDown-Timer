const startBtn = document.getElementById("startBtn");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const timerDisplay = document.getElementById("timerDisplay");
const doneMessage = document.getElementById("doneMessage");
const circle = document.querySelector(".progress-ring__circle");

let countdownInterval;

const radius = 90;
const circumference = 2 * Math.PI * radius;
circle.setAttribute("r", radius);
circle.setAttribute("cx", "100");
circle.setAttribute("cy", "100");
circle.style.strokeDasharray = `${circumference}`;
circle.style.strokeDashoffset = `${circumference}`;

function setProgress(percent) {
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;
}

startBtn.addEventListener("click", () => {
  const minutes = parseInt(minutesInput.value) || 0;
  const seconds = parseInt(secondsInput.value) || 0;
  const totalTime = minutes * 60 + seconds;
  let totalSeconds = totalTime;

  if (totalSeconds <= 0) return;

  doneMessage.style.display = "none";
  clearInterval(countdownInterval);

  const minStart = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secStart = String(totalSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${minStart}:${secStart}`;
  setProgress(0);
  circle.style.stroke = "white";

  countdownInterval = setInterval(() => {
    totalSeconds--;

    const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const sec = String(totalSeconds % 60).padStart(2, "0");
    const percent = ((totalTime - totalSeconds) / totalTime) * 100;

    if (totalSeconds <= 5) {
      circle.style.stroke = "red";
    } else if (totalSeconds <= 9) {
      circle.style.stroke = "orange";
    } else {
      circle.style.stroke = "white";
    }

    timerDisplay.textContent = `${min}:${sec}`;
    setProgress(percent);

    if (totalSeconds <= 0) {
      clearInterval(countdownInterval);
      timerDisplay.textContent = "00:00";
      setProgress(100);
      doneMessage.style.display = "block";
    }
  }, 1000);
});
