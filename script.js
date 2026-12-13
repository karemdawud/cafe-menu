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
