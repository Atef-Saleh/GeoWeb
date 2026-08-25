/* ---- mobile nav toggle (shared across every page) ---- */
const navToggle = document.getElementById("navToggle");
const headerEl = document.querySelector("header");

if (navToggle && headerEl) {
  navToggle.addEventListener("click", () => {
    const isOpen = headerEl.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // close the menu after tapping a link
  headerEl.querySelectorAll("nav ul a").forEach((a) => {
    a.addEventListener("click", () => {
      headerEl.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}
