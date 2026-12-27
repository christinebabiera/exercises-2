const menuButton = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function setMenu(isOpen) {
  menu.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

menu.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    setMenu(false);
  }
});

const donateForm = document.getElementById("donateForm");

donateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cause = document.getElementById("cause").value;
  const amount = document.getElementById("amount").value;
  document.getElementById("message").textContent =
    "Thank you for choosing PHP" + amount + "for" + cause + "This is a demo, so no money was sent.";
  donateForm.reset();
})

document.getElementById("year").textContent = new Date().getFullYear();
const hero = document.querySelector(".hero");
const title = hero.querySelector("h1");
const intro = hero.querySelector("p");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function moveText(x,y) {
  title.style.translate = x *30 + "px" + y * 20 + "px";
  intro.style.translate = x *15 + "px" + y * 10 + "px";
}

if (!reduceMotion) {
  hero.addEventListener("pointermove", (event) => {
    const box = hero.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    moveText(x, y);
  });
  hero.addEventListener("pointerleave", () => moveText(0, 0));
}