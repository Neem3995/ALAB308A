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

  for (let number = 2; number <= numberLimit; number++) {
    if (isPrime(number)) {
      primeOutput.textContent += number + " ";
    }
  }

  alert("Prime number calculation finished!");

  statusMessage.textContent = "Calculation complete.";
}

startButton.addEventListener("click", () => {
  displayPrimes(10000);
});