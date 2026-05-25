const count = document.getElementById("count");
let isRunning = true;
let timer = null;
let second = 0;
function start() {
  isRunning = true;
  if (isRunning) {
    timer = setInterval(() => {
      second++;
      const hours = Math.floor(second / 3600);
      const minutes = Math.floor((second % 3600) / 60);
      const seconds = second % 60;
      count.textContent = `${hours.toString().padStart(2, "0")}:${minutes
        .toString()
        .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }, 1000);
  }
}

function pause() {
  isRunning = false;
  clearInterval(timer);
}
function reset() {
  second = 0;
  isRunning = false;
  clearInterval(timer);
  count.textContent = "00:00:00";
}
