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

console.log(isPrime(2));
console.log(isPrime(4));
console.log(isPrime(17));
console.log(isPrime(21));

startButton.addEventListener("click", () => {
  statusMessage.textContent = "Button connected successfully.";
});