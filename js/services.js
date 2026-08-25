/* ---- services carousel ---- */
const svcViewport = document.querySelector(".svc-track-viewport");
const svcTrack = document.getElementById("svcTrack");
const svcPrev = document.getElementById("svcPrev");
const svcNext = document.getElementById("svcNext");

if (svcTrack) {
  const slides = [...svcTrack.children];
  let index = 0;

  function slidesPerView() {
    const w = window.innerWidth;
    if (w <= 560) return 1;
    if (w <= 920) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, slides.length - slidesPerView());
  }

  function update() {
    const perView = slidesPerView();
    index = Math.min(index, maxIndex());
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(svcTrack).gap) || 0;
    svcTrack.style.transform = `translateX(-${index * (slideWidth + gap)}px)`;
    svcPrev.disabled = index === 0;
    svcNext.disabled = index >= maxIndex();
    slides.forEach((s, i) => {
      const visible = i >= index && i < index + perView;
      s.setAttribute("aria-hidden", visible ? "false" : "true");
    });
  }

  svcPrev.addEventListener("click", () => {
    index = Math.max(0, index - 1);
    update();
  });
  svcNext.addEventListener("click", () => {
    index = Math.min(maxIndex(), index + 1);
    update();
  });
  window.addEventListener("resize", update);

  update();
}
