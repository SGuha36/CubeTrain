// const states = ["idle", "held", "running"];
let timerState = "idle";
let startToHeld = null;
let timerStart = null

let latestTime = 0;

let timeElement = document.getElementById("time");

document.addEventListener("keydown", function (event) {
  event.preventDefault();
  if (event.repeat) return;
  if (event.code === "Space") {
    if (timerState === "idle") {
      timerState = "held";
      startToHeld = performance.now();
      console.log("Space keydown received, current state is held");
    }
    else if (timerState === "running") {
      timerState = "idle";
      latestTime = performance.now() - timerStart;
      console.log("Space keydown received, current state is idle");
    }
  }
});

document.addEventListener("keyup", function (event) {
  event.preventDefault();
  if (event.repeat) return;
  if (event.code === "Space" && timerState === "held") {
    if (performance.now() - startToHeld >= 500) {
      timerState = "running";
      timerStart = performance.now();
      console.log("Space keyup received, current state is running");
    }
    else {
      timerState = "idle";
      console.log("Space keyup received, current state is idle");
    }
  }
});

function updateTimer() {
  if (timerState === "running") {
    let elapsedTime = (Math.floor(performance.now() - timerStart)/1000).toFixed(2);
  
    timeElement.textContent = elapsedTime;
  }
  requestAnimationFrame(updateTimer);
}
requestAnimationFrame(updateTimer);