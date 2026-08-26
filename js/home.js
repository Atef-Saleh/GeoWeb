/* ---- founded odometer (hero stats) ---- */
const foundedOdometer = document.getElementById("foundedOdometer");
const foundedStat = document.querySelector(".stat-founded");

function buildOdometer(el) {
  const target = String(el.dataset.target || "1995");
  el.innerHTML = [...target].map((digit) => `
    <span class="odometer-digit" data-target="${digit}">
      <span class="odometer-roll">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<span>${n}</span>`).join("")}</span>
    </span>
  `).join("");
}

function animateFoundedOdometer() {
  if (!foundedOdometer || foundedOdometer.dataset.started === "true") return;
  foundedOdometer.dataset.started = "true";

  const digits = [...foundedOdometer.querySelectorAll(".odometer-digit")];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    digits.forEach((digitEl) => {
      const roll = digitEl.querySelector(".odometer-roll");
      const target = parseInt(digitEl.dataset.target, 10);
      roll.style.transform = `translateY(-${target * 1.15}em)`;
    });
    foundedStat?.classList.add("is-complete");
    return;
  }

  const stagger = 120;
  const rollDuration = 1350;
  const lastIndex = digits.length - 1;

  digits.forEach((digitEl, i) => {
    const roll = digitEl.querySelector(".odometer-roll");
    const target = parseInt(digitEl.dataset.target, 10);

    setTimeout(() => {
      roll.classList.add("is-rolling");
      roll.style.transform = `translateY(-${target * 1.15}em)`;

      if (i === lastIndex) {
        setTimeout(() => {
          foundedOdometer.classList.add("is-flash");
          foundedStat?.classList.add("is-complete");
          setTimeout(() => foundedOdometer.classList.remove("is-flash"), 450);
        }, rollDuration);
      }
    }, i * stagger);
  });
}

if (foundedOdometer) {
  buildOdometer(foundedOdometer);
}

/* ---- years counter (hero stats) ---- */
const yearsCounter = document.getElementById("yearsCounter");

function startHeroStatsAnimations() {
  animateFoundedOdometer();
  animateYearsCounter();
}

function animateYearsCounter() {
  if (!yearsCounter || yearsCounter.dataset.started === "true") return;
  yearsCounter.dataset.started = "true";

  const target = parseInt(yearsCounter.dataset.target, 10) || 30;
  const suffix = yearsCounter.dataset.suffix || "+";
  const duration = 1800;

  function setValue(n) {
    yearsCounter.textContent = n + suffix;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setValue(target);
    return;
  }

  const startDelay = 900;
  setTimeout(() => {
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, startDelay);
}

const statsSection = document.querySelector(".hero-stats");
if (statsSection && (foundedOdometer || yearsCounter)) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    startHeroStatsAnimations();
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startHeroStatsAnimations();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(statsSection);
  } else {
    startHeroStatsAnimations();
  }
}

/* ---- CEO welcome entrance ---- */
const ceoSection = document.querySelector(".ceo");
if (ceoSection) {
  const ceoQuote = document.getElementById("ceoQuote");
  const quoteText = ceoQuote?.dataset.quote || "";
  const quoteTypeEl = ceoQuote?.querySelector(".ceo-quote-type");
  const quoteCursorEl = ceoQuote?.querySelector(".ceo-quote-cursor");

  function finishQuote() {
    ceoSection.classList.add("ceo-quote-done");
    quoteCursorEl?.classList.add("is-done");
  }

  function startCeoQuoteTypewriter() {
    if (!quoteTypeEl || !quoteText) {
      finishQuote();
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      quoteTypeEl.textContent = quoteText;
      finishQuote();
      return;
    }

    let index = 0;
    const charDelay = 46;
    const startDelay = 900;

    setTimeout(() => {
      function typeNext() {
        quoteTypeEl.textContent = quoteText.slice(0, index);
        if (index < quoteText.length) {
          index += 1;
          setTimeout(typeNext, charDelay);
        } else {
          finishQuote();
        }
      }
      typeNext();
    }, startDelay);
  }

  const showCeo = () => {
    ceoSection.classList.add("is-visible");
    startCeoQuoteTypewriter();
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showCeo();
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          showCeo();
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(ceoSection);
  } else {
    showCeo();
  }
}

const CLIENT_LOGOS = [
  "royal-marine.png","jor-post.png","egis.png","systra.png","parson.png",
  "daewoo.png","jt.png","alkarmi.png","dar.png","potash-company.png",
  "rss-logo.png","balad.png","podium.png","world-vision-logo.png","dk-designs.png",
  "nicc.png","sajdi.png","water-authority.png","er.png","bojamhoor.png",
  "ad.png","taamer.png","tala-bay.png","develop-jor.png","rscn.png",
  "aecom.png","ird.png","world-bank.png","capital.png","mostaqbal-arabic-logo.png",
  "aces.png","dar-al-omran.png","adc.png","usaid.png","astraco.png",
  "mca-j.png","engicon.png","almaabar.png","baha.png","millennium-energy-industries.png",
  "sobeh.png","abstract-design.png","ccg.png","ace.png","gama.png",
  "aji-group.png","cdm.png","mda.png","el-concode.png","nps.png",
  "unrwa.png","petra-dev.png","ministry-of-education-logo-01-0.png","bitar.png",
  "union-bank.png","housing-bank.png","tatweer-jordan.png","dept-culture-tourism.png",
  "aqaba-zone-authority.png","jordan-valley-authority.png","jordan-electric-power.png",
  "philadelphia-energy.png","khbtda-mafraq.png","miyahuna.png","jordan-engineers-association.png",
  "abu-dhabi-authority.png","investment-authority.png","trc.png","ministry-of-public-works.png",
  "jordan-ministry-of-agriculture.png","saudi-ministry-of-agriculture.png","ministry-of-tourism-antiquities.png",
  "ministry-of-health.png","ministry-of-water-irrigation.png","wahib-madanat.png"
];
const CLIENT_LOGOS_BASE = "assets/clients/";

/* ---- marquee (homepage clients section) ---- */
const marqueeTrack = document.getElementById("marqueeTrack");
if (marqueeTrack) {
  const build = () => CLIENT_LOGOS.map(f =>
    `<div class="m-tile"><img src="${CLIENT_LOGOS_BASE}${f}" alt="Client logo" loading="lazy"></div>`
  ).join("");
  marqueeTrack.innerHTML = build() + build(); // doubled for seamless loop
}

/* ---- marquee (homepage "from the field" gallery section) ---- */
const GALLERY_PHOTOS = [
  "field-01.jpg","field-02.jpg","field-03.jpg","field-04.jpg","field-05.jpg",
  "field-06.jpg","field-07.jpg","field-08.jpg","field-09.jpg","field-10.jpg",
  "field-11.jpg","field-12.jpg","field-13.jpg","field-14.jpg","field-15.jpg",
  "field-16.jpg","field-17.jpg","field-18.jpg","field-19.jpg","field-20.jpg",
  "field-21.jpg","field-22.jpg","field-23.jpg","field-24.jpg","field-25.jpg",
  "field-26.jpg","field-27.jpg","field-28.jpg","field-29.jpg","field-30.jpg",
  "field-31.jpg","field-32.jpg","field-33.jpg","field-34.jpg","field-35.jpg",
  "field-36.jpg","field-37.jpg","field-38.jpg","field-39.jpg","field-40.jpg",
  "field-41.jpg","field-42.jpg","field-43.jpg","field-44.jpg","field-45.jpg",
  "field-46.jpg","field-47.jpg","field-48.jpg","field-49.jpg","field-50.jpg",
  "field-51.jpg","field-52.jpg","field-53.jpg","field-54.jpg","field-55.jpg",
  "field-56.jpg","field-57.jpg",
];
const GALLERY_PHOTOS_BASE = "assets/gallery/";

const galleryMarqueeTrack = document.getElementById("galleryMarqueeTrack");
if (galleryMarqueeTrack) {
  const buildGallery = () => GALLERY_PHOTOS.map((f, i) =>
    `<div class="g-tile" data-index="${i}"><img src="${GALLERY_PHOTOS_BASE}${f}" alt="Geograph field work" loading="lazy"></div>`
  ).join("");
  galleryMarqueeTrack.innerHTML = buildGallery() + buildGallery(); // doubled for seamless loop
}

/* ---- lightbox for the gallery marquee ---- */
const galleryLightbox = document.getElementById("galleryLightbox");
if (galleryMarqueeTrack && galleryLightbox) {
  const lbImg = document.getElementById("galleryLightboxImg");
  const lbCounter = document.getElementById("galleryLightboxCounter");
  let galleryCurrent = 0;

  function renderGalleryLightbox() {
    lbImg.src = GALLERY_PHOTOS_BASE + GALLERY_PHOTOS[galleryCurrent];
    lbCounter.textContent = (galleryCurrent + 1) + " / " + GALLERY_PHOTOS.length;
  }
  function openGalleryLightbox(i) {
    galleryCurrent = i;
    renderGalleryLightbox();
    galleryLightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeGalleryLightbox() {
    galleryLightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  function nextGalleryImage() {
    galleryCurrent = (galleryCurrent + 1) % GALLERY_PHOTOS.length;
    renderGalleryLightbox();
  }
  function prevGalleryImage() {
    galleryCurrent = (galleryCurrent - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    renderGalleryLightbox();
  }

  galleryMarqueeTrack.addEventListener("click", (e) => {
    const tile = e.target.closest(".g-tile");
    if (tile) openGalleryLightbox(parseInt(tile.dataset.index, 10));
  });
  document.getElementById("galleryLightboxClose").addEventListener("click", closeGalleryLightbox);
  document.getElementById("galleryLightboxNext").addEventListener("click", nextGalleryImage);
  document.getElementById("galleryLightboxPrev").addEventListener("click", prevGalleryImage);
  galleryLightbox.addEventListener("click", (e) => {
    if (e.target === galleryLightbox) closeGalleryLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!galleryLightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeGalleryLightbox();
    if (e.key === "ArrowRight") nextGalleryImage();
    if (e.key === "ArrowLeft") prevGalleryImage();
  });
}
