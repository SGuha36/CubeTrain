// const states = ["idle", "held", "running"];
let timerState = "idle"; // Determines if the current state of the timer is idle, held or running
let startToHeld = null; // This is the time when the timer started to be held, in milliseconds since the page loaded
let timerStart = null; // This is the time when the timer started running, in milliseconds since the page loaded

let times = [];

let latestTime = 0;  // This is the latest time the user got, 0 if the user doesn't have any solves.

let timeElement = document.getElementById("time"); // The <h1> element in the html with the id "time"

document.addEventListener("keydown", function (event) {
  if (event.repeat) return; // Prevents this function from being called every frame the space bar is pressed, only called when the last frame didn't have space pressed.
  if (event.code === "Space") {
    event.preventDefault(); // Prevents spacebar from scrolling the page
    if (timerState === "idle") {
      timerState = "held"; // Changes state to held.
      startToHeld = performance.now(); // Sets startToHeld to the current time
    }
    else if (timerState === "running") { // This block stops the timer
      timerState = "idle";
      latestTime = (Math.floor(performance.now() - timerStart) / 1000).toFixed(2); // Saves time to two decimal places.
      times.push(latestTime);
    }
  }
});

document.addEventListener("keyup", function (event) {
  if (event.repeat) return; // Prevents this function from being called every frame the space bar is pressed, only called when the last frame didn't have space pressed.
  if (event.code === "Space" && timerState === "held") {
    event.preventDefault(); // Prevents spacebar from scrolling the page
    if (performance.now() - startToHeld >= 500) { // If the space bar is released after having been held for more than 500 ms, start the timer.
      timerState = "running";
      timerStart = performance.now();
    }
    else { // Else, go back to idle state
      timerState = "idle";
    }
  }
});

function updateTimer() { // Runs every frame
  if (timerState === "running") {
    let elapsedTime = Math.floor(performance.now() - timerStart); // Calculate how long it has been since the timer started
    timeElement.textContent = (elapsedTime/1000).toFixed(2); // Display the time in form SS.nn
  }
  else if (timerState === "held") {
    timeElement.textContent = "0.00"; // If entering held state, display 0.00
  }
  else if (timerState === "idle") {
    timeElement.textContent = latestTime;
  }
  requestAnimationFrame(updateTimer);
}
requestAnimationFrame(updateTimer);