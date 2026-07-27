let counter = 0;

function causeStackOverflow() {
  counter++;
  causeStackOverflow();
}

try {
  causeStackOverflow();
} catch (error) {
  console.log("Error:", error.message);
  console.log("Recursive calls before overflow:", counter);
}