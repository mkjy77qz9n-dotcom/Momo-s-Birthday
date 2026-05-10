const form = document.querySelector(".gate-form");
const input = document.querySelector("#birthdayName");
const gateScreen = document.querySelector(".gate-screen");
const birthdayScene = document.querySelector(".birthday-scene");
const errorText = document.querySelector(".gate-error");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = input.value.trim().toLowerCase();

  if (value === "muhammad") {
    gateScreen.style.display = "none";
    birthdayScene.classList.remove("is-hidden");
  } else {
    errorText.textContent = "Wrong name 😭";
  }
});