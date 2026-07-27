let counter = 0;

function causeStackOverflow() {
  counter++;
  causeStackOverflow();
}