/* generic photo grid / auto-scrolling strip + lightbox — expects PHOTO_IMAGES
   (array of filenames) and PHOTO_BASE (folder path) to already be defined on
   the page before this runs. Renders into #galleryGrid (static grid) and/or
   #photoMarquee (auto-scrolling strip) — whichever is present on the page. */
(function () {
  if (typeof PHOTO_IMAGES === "undefined" || typeof PHOTO_BASE === "undefined") return;

  const grid = document.getElementById("galleryGrid");
  const marquee = document.getElementById("photoMarquee");

  if (grid) {
    grid.innerHTML = PHOTO_IMAGES.map((f, i) =>
      `<div class="gallery-item" data-index="${i}"><img src="${PHOTO_BASE}${f}" alt="Geograph project photo" loading="lazy"></div>`
    ).join("");
  }

  if (marquee) {
    let imgs = PHOTO_IMAGES.slice();
    while (imgs.length < 8) imgs = imgs.concat(PHOTO_IMAGES);
    const build = () => imgs.map((f, i) =>
      `<div class="sct-tile" data-index="${i % PHOTO_IMAGES.length}"><img src="${PHOTO_BASE}${f}" alt="Geograph project photo" loading="lazy"></div>`
    ).join("");
    marquee.innerHTML = build() + build();
  }

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  let current = 0;

  function renderLightbox() {
    lightboxImg.src = PHOTO_BASE + PHOTO_IMAGES[current];
    lightboxCounter.textContent = (current + 1) + " / " + PHOTO_IMAGES.length;
  }
  function openLightbox(i) {
    current = i;
    renderLightbox();
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  function nextImage() {
    current = (current + 1) % PHOTO_IMAGES.length;
    renderLightbox();
  }
  function prevImage() {
    current = (current - 1 + PHOTO_IMAGES.length) % PHOTO_IMAGES.length;
    renderLightbox();
  }

  if (lightbox) {
    if (grid) {
      grid.addEventListener("click", (e) => {
        const item = e.target.closest(".gallery-item");
        if (item) openLightbox(parseInt(item.dataset.index, 10));
      });
    }
    if (marquee) {
      marquee.addEventListener("click", (e) => {
        const item = e.target.closest(".sct-tile");
        if (item) openLightbox(parseInt(item.dataset.index, 10));
      });
    }
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxNext").addEventListener("click", nextImage);
    document.getElementById("lightboxPrev").addEventListener("click", prevImage);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    });
  }
})();
