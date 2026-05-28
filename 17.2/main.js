const toggleButton = document.getElementById("toggle-btn");
const bodyElement = document.body;

function toggleMode() {
  bodyElement.classList.toggle("dark-mode");
}

toggleButton.addEventListener("click", toggleMode);
