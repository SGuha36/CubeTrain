// const states = ["idle", "held", "running"];
let timerState = "idle";
let startToHeld = null;
let timerStart = null

let latestTime = 0;

document.addEventListener("keydown", function (event) {
  event.preventDefault();
  if (event.repeat) return;
  if (event.code === "Space") {
    if (timerState === "idle") {
      timerState = "held";
      startToHeld = performance.now();
    }
    else if (timerState === "running") {
      timerState = "idle";
      latestTime = performance.now() - timerStart;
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
    }
    else {
      timerState = "idle";
    }
  }
});