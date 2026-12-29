const layers = document.querySelectorAll(".bg");
const sidebar = document.querySelector(".sidebar");
const title = sidebar.querySelector("h2");
const body = document.body;

function setTheme(name) {
  layers.forEach((l) => l.classList.toggle("on", l.dataset.bg === name));
  body.classList.remove("theme-space", "theme-tennis", "theme-garden");
  if (name !== "default") body.classList.add("theme-" + name);
}

function show(card) {
  setTheme(card.dataset.bg);
  title.textContent = card.querySelector(".name").textContent;
  sidebar.classList.add("game-on");
}

function hide() {
  setTheme("default");
  sidebar.classList.remove("game-on");
}

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("mouseenter", () => show(card));
  card.addEventListener("focus", () => show(card));
  card.addEventListener("mouseleave", hide);
  card.addEventListener("blur", hide);
});
