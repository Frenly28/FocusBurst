const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');
const presetButtons = document.querySelectorAll(
  '.preset-buttons button'
);
const timer = document.querySelector('#timer');
const alarmSound = document.getElementById('alarm-sound');

let defaultTime = 300;
let timeLeft = defaultTime;
let interval;
let lastPreset = defaultTime;

const updateTimer = () => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  timer.innerHTML = `${minutes.toString().padStart(2, '0')}:${seconds
    .toString()
    .padStart(2, '0')}`;
};

const startTimer = () => {
  if (interval) return;

  startBtn.disabled = true;
  stopBtn.disabled = false;
  resetBtn.disabled = false;

  interval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft === 0) {
      clearInterval(interval);
      interval = null;

      alarmSound.loop = true;
      alarmSound.play();

      alert('Break Time!');

      alarmSound.pause();
      alarmSound.currentTime = 0;

      startBtn.disabled = true;
      stopBtn.disabled = true;
      resetBtn.disabled = false;

      timeLeft = 0;
      updateTimer();
    }
  }, 1000);
};

const stopTimer = () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
  startBtn.disabled = false;
  stopBtn.disabled = true;
};

const resetTimer = () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
  }
  timeLeft = lastPreset;
  updateTimer();

  startBtn.disabled = false;
  stopBtn.disabled = true;
  resetBtn.disabled = false;
};

presetButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (interval) {
      clearInterval(interval);
      interval = null;
    }
    lastPreset = parseInt(button.dataset.time);
    defaultTime = lastPreset;
    timeLeft = lastPreset;
    updateTimer();

    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = false;
  });
});

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

updateTimer();
