const button = document.querySelector(".button");

function initButton() {
  button.addEventListener("click", () => {
    button.classList.toggle("active");
  });
}

initButton();
