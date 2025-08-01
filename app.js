let count = 0;

const valueElement = document.getElementById("value");

const decreaseElement = document.getElementById("decrease");
const resetElement = document.getElementById("reset");
const increaseElement = document.getElementById("increase");

decreaseElement.addEventListener("click", function () {
  count --;
  color();
  valueElement.innerHTML = count;
});

increaseElement.addEventListener("click", function () {
  count ++;
  color();
  valueElement.innerHTML = count;
});
resetElement.addEventListener("click", function () {
  count = 0;
  color();
  valueElement.innerHTML = count;
});

function color() {
  if (count > 0) {
    valueElement.style.color = "green";
  }
  if (count < 0) {
    valueElement.style.color = "red";
  }
  if (count === 0) {
    valueElement.style.color = "black";
  }
}
