const counterEl = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");

let count = 0;

// Update UI with animation
function updateCounter() {
  counterEl.textContent = count;

  // Add grow animation
  counterEl.classList.add("grow");
  setTimeout(() => {
    counterEl.classList.remove("grow");
  }, 300);
}

increaseBtn.addEventListener("click", () => {
  count++;
  updateCounter();
});

decreaseBtn.addEventListener("click", () => {
  count--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});
