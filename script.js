const button = document.querySelector(".button");

function initButton() {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
    button.textContent = button.classList.contains("active") ? "Добавлено" : "Купить";
  });
}

initButton();
