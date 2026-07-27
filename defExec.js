const startButton = document.querySelector("#startButton");
const statusMessage = document.querySelector("#status");
const primeOutput = document.querySelector("#primeOutput");

function isPrime(number) {
  if (number < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) {
      return false;
    }
  }

  return true;
}

function displayPrimes(numberLimit) {
  primeOutput.textContent = "";
  statusMessage.textContent = "Calculating...";
  startButton.disabled = true;

  let currentNumber = 2;

  function checkNextNumber() {
    if (currentNumber > numberLimit) {
      statusMessage.textContent = "Calculation complete.";

      setTimeout(() => {
        alert("Prime number calculation finished!");
        startButton.disabled = false;
      }, 0);

      return;
    }

    if (isPrime(currentNumber)) {
      primeOutput.textContent += currentNumber + " ";
    }

    currentNumber++;

    setTimeout(checkNextNumber, 0);
  }

  checkNextNumber();
}

startButton.addEventListener("click", () => {
  displayPrimes(10000);
});