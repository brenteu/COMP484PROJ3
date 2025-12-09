// Task 1: Verification Log
console.log("Status Manager Started");

// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
mainTitle.innerHTML = "DOM Project: Ready!";

/* ======================================= */
// --- Task 4: Attribute Modification ---
toggleButton.setAttribute("data-action", "status-toggle");

/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
function highlightListItems() {
  const listItems = document.querySelectorAll("#item-list li");
  listItems.forEach(function (item) {
    item.style.color = "blue";
  });
}

// Run once on load
highlightListItems();

/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
function createTimestamp() {
  const span = document.createElement("span");
  span.innerHTML = " " + new Date().toLocaleTimeString();
  statusOutput.appendChild(span);
}

function toggleStatus(e) {
  // Task 6: Prevent default anchor behavior
  e.preventDefault();

  // Toggle visibility of the status output
  statusOutput.classList.toggle("hidden");

  const isVisible = !statusOutput.classList.contains("hidden");

  // Task 7: Inline styles on mainTitle based on visibility
  if (isVisible) {
    mainTitle.style.backgroundColor = "yellow";
    // Task 8: Add a timestamp whenever status becomes visible
    createTimestamp();
  } else {
    mainTitle.style.backgroundColor = "";
  }
}

// Event listener for the toggle button (Task 5)
toggleButton.addEventListener("click", toggleStatus);

/* ======================================= */
// --- Task 10: Timed Animation ---
function startFlashing() {
  // Avoid starting multiple intervals
  if (intervalId !== null) return;

  intervalId = setInterval(function () {
    controlPanel.classList.toggle("hidden");
  }, 500);
}

function stopFlashing() {
  if (intervalId !== null) {
    clearInterval(intervalId);
    intervalId = null;
    // Ensure the control panel is visible when stopping
    controlPanel.classList.remove("hidden");
  }
}

// Bind start/stop to timer button events
timerButton.addEventListener("click", startFlashing);
timerButton.addEventListener("dblclick", stopFlashing);
