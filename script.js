/* ============================================================
   Two small jobs:

   1. Mark the category chip you tapped, so you can see where
      you are.
   2. Show a "Top" button once you have scrolled down, so you
      can jump back to the categories.
   ============================================================ */

const chips = document.querySelectorAll(".chip");
const toTop = document.querySelector("#to-top");

/* ------------------------------------------------------------
   1. Chips.
   When a chip is tapped, remove the highlight from all of them
   and add it to the one that was tapped.
   ------------------------------------------------------------ */
chips.forEach(function (chip) {
  chip.addEventListener("click", function () {
    chips.forEach(function (other) {
      other.classList.remove("is-active");
    });
    chip.classList.add("is-active");
  });
});

/* ------------------------------------------------------------
   2. The Top button.
   window.scrollY is how far down the page you are.
   ------------------------------------------------------------ */
window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    toTop.classList.add("is-visible");
  } else {
    toTop.classList.remove("is-visible");
  }
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
