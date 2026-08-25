/* ---- FAQ accordion ---- */
const faqItems = [...document.querySelectorAll(".faq-item")];

faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-q");
  const panel = item.querySelector(".faq-a");

  btn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    // close every other item
    faqItems.forEach((other) => {
      if (other !== item) {
        other.classList.remove("open");
        other.querySelector(".faq-a").style.maxHeight = null;
        other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
      }
    });

    if (isOpen) {
      item.classList.remove("open");
      panel.style.maxHeight = null;
      btn.setAttribute("aria-expanded", "false");
    } else {
      item.classList.add("open");
      panel.style.maxHeight = panel.scrollHeight + "px";
      btn.setAttribute("aria-expanded", "true");
    }
  });
});

// open the first item by default
if (faqItems[0]) {
  faqItems[0].querySelector(".faq-q").click();
}
