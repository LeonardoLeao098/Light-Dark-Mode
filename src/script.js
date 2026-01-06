const toggleButton = document.querySelector(".toggle-button");
const backgroundContainer = document.querySelector(".background-container");

toggleButton.addEventListener("click", () => {
  toggleButton.classList.toggle("dark");
  backgroundContainer.classList.toggle("dark");
});
