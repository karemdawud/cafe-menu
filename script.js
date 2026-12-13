/* ============================================================
   Two small jobs:
   1. Open and close the menu on a phone.
   2. Filter the menu with the chips above it.
   ============================================================ */

const menuButton = document.querySelector("#menu-button");
const nav = document.querySelector("#site-nav");

menuButton.addEventListener("click", function () {
  const isOpen = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

nav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    nav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const chips = document.querySelectorAll(".chip");
const groups = document.querySelectorAll(".menu-group");

chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    const filter = chip.dataset.filter;

    chips.forEach(function (other) {
      other.classList.toggle("is-active", other === chip);
    });

    groups.forEach(function (group) {
      const show = filter === "all" || group.dataset.category === filter;
      group.classList.toggle("is-hidden", !show);
    });
  });
});


/* ---- Demo buttons ------------------------------------------
   The order and booking buttons are samples. They never dial,
   message or open WhatsApp. Clicking one explains that instead.
   ------------------------------------------------------------ */

const demoToast = document.createElement("p");
demoToast.className = "demo-toast";
demoToast.setAttribute("role", "status");
document.body.appendChild(demoToast);

let demoTimer;

document.querySelectorAll("[data-demo]").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    demoToast.textContent =
      "Sample page. In a real shop this button would open WhatsApp. Nothing is sent from here.";
    demoToast.classList.add("is-visible");
    clearTimeout(demoTimer);
    demoTimer = setTimeout(function () {
      demoToast.classList.remove("is-visible");
    }, 4500);
  });
});
