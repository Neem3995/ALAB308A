const startButton = document.querySelector("#startButton");
const statusMessage = document.querySelector("#status");
const primeOutput = document.querySelector("#primeOutput");

startButton.addEventListener("click", () => {
  statusMessage.textContent = "Button connected successfully.";
});