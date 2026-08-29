const PROJECT_CATEGORIES = [
  {
    slug: "uav-surveying",
    eyebrow: "Reality capture",
    title: "Advanced UAV Surveying & Reality Capture",
    desc: "Geograph Co. is committed to utilizing the latest UAV surveying and reality capture technologies to deliver highly accurate, efficient, and cost-effective surveying solutions. Using the DJI Matrice 400 equipped with the Zenmuse L3 LiDAR & Mapping System, our team produces high-density point clouds, high-resolution aerial imagery, orthophotos, 3D models, and digital mapping deliverables.",
    tags: ["Khaybar Heritage — KSA", "Al Karak Castle — Jordan", "Naour Residential Development", "Phosphate Railway, Aqaba & Ghor Al Safi"],
    bg: "assets/sectors/uav-surveying.jpg",
    base: "assets/projects/uav-surveying/",
    images: ["uav-01.jpg","uav-02.jpg","uav-03.jpg","uav-04.jpg","uav-05.jpg","uav-06.jpg"],
  },
  {
    slug: "heritage-documentation",
    eyebrow: "Heritage",
    title: "Heritage Documentation",
    desc: "Geograph Co. utilizes advanced GNSS surveying, UAV surveying, and terrestrial laser scanning (Leica RTC360 & BLK360) to produce highly accurate heritage documentation, including orthophotos, point clouds, 3D models, CAD drawings, and BIM-ready datasets for conservation and restoration projects.",
    tags: ["Bisher & Makidah Heritage Villages — Khaybar, KSA", "Al Nizar Fort", "Al Qamous Castle", "Al Karak Castle — Jordan", "Ministry of Tourism Documentation"],
    bg: "assets/sectors/heritage-documentation.jpg",
    base: "assets/projects/heritage-documentation/",
    images: ["heritage-01.jpg","heritage-02.jpg","heritage-03.jpg","heritage-04.jpg","heritage-05.jpg","heritage-06.jpg","heritage-07.jpg","heritage-08.jpg","heritage-09.jpg","heritage-10.jpg","heritage-11.jpg","heritage-12.jpg","heritage-13.jpg","heritage-14.jpg","heritage-15.jpg","heritage-16.jpg","heritage-17.jpg","heritage-18.jpg","heritage-19.jpg","heritage-20.jpg","heritage-21.jpg"],
  },
  {
    slug: "topographic-survey",
    eyebrow: "Ground survey",
    title: "Topographic Survey",
    desc: "Geograph Co. provides professional topographic surveying services for industrial, infrastructure, urban, and development projects. Our surveys accurately capture terrain, elevations, buildings, roads, walls, fences, utilities, and drainage features, providing reliable base data for planning, design, and construction.",
    tags: ["Sajer, KSA (2,500 dunums)", "Dundo & Soyo, Angola", "Al-Mudawwara (30,000 dunums)", "Mafraq Industrial City", "Tala Bay, Aqaba"],
    bg: "assets/sectors/topographic-survey.jpg",
    base: "assets/projects/topographic-survey/",
    images: ["topo-01.jpg","topo-02.jpg","topo-03.jpg","topo-04.jpg","topo-05.jpg","topo-06.jpg","topo-07.jpg","topo-08.jpg","topo-09.jpg","topo-10.jpg","topo-11.jpg"],
  },
  {
    slug: "as-built-survey",
    eyebrow: "Documentation",
    title: "As-Built Survey",
    desc: "Geograph Co. provides comprehensive As-Built Survey services to accurately document the existing condition of buildings, infrastructure, and facilities — delivering precise drawings and digital data for design, renovation, asset management, and engineering applications.",
    tags: ["Salalah Development — Oman", "Dakar Mosque — Senegal", "Agadir Olympic Pool — Morocco (BIM LOD 300)", "Higher Education Institutions — Jordan", "USAID — 750 Schools Program"],
    bg: "assets/sectors/as-built-survey.jpg",
    base: "assets/projects/as-built-survey/",
    images: ["asbuilt-01.jpg","asbuilt-02.jpg","asbuilt-03.jpg","asbuilt-04.jpg","asbuilt-05.jpg","asbuilt-06.jpg","asbuilt-07.jpg"],
  },
  {
    slug: "road-railway",
    eyebrow: "Infrastructure",
    title: "Road & Railway Projects",
    desc: "Geograph Co. provides professional surveying services for major road and railway projects, covering route and corridor surveys, control networks, detailed topographic mapping, drainage systems, and terrain models across transportation corridors extending hundreds of kilometers.",
    tags: ["Libya, Sudan & Egypt (1,200 km)", "Jubailah, KSA (520 km)", "Refinery Road, Lobito, Angola", "Amman Ring Road", "Phosphate Railway, Aqaba & Safi"],
    bg: "assets/sectors/road-railway.jpg",
    base: "assets/projects/road-railway/",
    images: ["road-01.jpg","road-02.jpg","road-03.jpg","road-04.jpg","road-05.jpg","road-06.jpg"],
  },
  {
    slug: "infrastructure-sewer",
    eyebrow: "Utility networks",
    title: "Infrastructure & Sewer Projects",
    desc: "Geograph Co. provides professional surveying services for infrastructure and sewer network projects, supporting the planning, design, rehabilitation, and construction of major utility networks — from manhole and invert-level measurements to control networks and engineering drawings.",
    tags: ["Irbid (600 km)", "Salt (230 km)", "Northern Jordan Valley — USAID", "BRT Amman, Zarqa, Sweileh & Al Istiklal"],
    bg: "assets/sectors/infrastructure-sewer.jpg",
    base: "assets/projects/infrastructure-sewer/",
    images: ["infra-01.jpg","infra-02.jpg","infra-03.jpg","infra-04.jpg","infra-05.jpg","infra-06.jpg","infra-07.jpg"],
  },
  {
    slug: "bathymetric-hydrographic",
    eyebrow: "Marine & water",
    title: "Bathymetric / Hydrographic Survey",
    desc: "Geograph Co. provides professional Hydrographic Survey services for marine, coastal, reservoir, dam, and water infrastructure projects — mapping water depths, underwater terrain, seabed features, and submerged structures for engineering design, dredging, ports, and navigation.",
    tags: ["Motraba Dam, KSA", "Al-Wehda Dam, Irbid", "DISI Water Project (~500 km)", "Royal Yacht Club & Ayla Beach, Aqaba", "New Southern Port, Aqaba"],
    bg: "assets/sectors/bathymetric-hydrographic.jpg",
    base: "assets/projects/bathymetric-hydrographic/",
    images: ["bathy-01.jpg","bathy-02.jpg"],
  },
];

const panelEyebrow = document.getElementById("panelEyebrow");
const panelTitle = document.getElementById("panelTitle");
const panelDesc = document.getElementById("panelDesc");
const panelBg = document.getElementById("panelBg");
const listEl = document.getElementById("selectorList");
const tagsEl = document.getElementById("activeTags");
const projMarqueeTrack = document.getElementById("activeMarquee");
const projSection = document.querySelector(".proj-selector-section");

let activeIndex = 0;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setPanelContent(cat) {
  panelEyebrow.textContent = cat.eyebrow;
  panelTitle.textContent = cat.title;
  panelDesc.textContent = cat.desc;
}

function setPanelBackground(cat, animate) {
  if (!panelBg) return;

  const src = cat.bg;
  const alt = cat.title;

  if (!animate || prefersReducedMotion() || !panelBg.querySelector("img")) {
    panelBg.innerHTML = `<img src="${src}" alt="${alt}" class="is-active">`;
    return;
  }

  const current = panelBg.querySelector("img.is-active");
  const next = document.createElement("img");
  next.src = src;
  next.alt = alt;
  panelBg.appendChild(next);

  requestAnimationFrame(() => {
    next.classList.add("is-active");
    if (current) current.classList.add("is-leaving");
  });

  setTimeout(() => {
    panelBg.querySelectorAll("img.is-leaving").forEach((img) => img.remove());
  }, 650);
}

function setTagsAndMarquee(cat) {
  if (tagsEl) {
    tagsEl.innerHTML = cat.tags.map((t) => `<span class="proj-tag">${t}</span>`).join("");
  }
  if (projMarqueeTrack) {
    let imgs = cat.images.slice();
    while (imgs.length < 8) imgs = imgs.concat(cat.images);
    const build = () => imgs.map((f) =>
      `<div class="proj-tile"><img src="${cat.base}${f}" alt="${cat.title} photo" loading="lazy"></div>`
    ).join("");
    projMarqueeTrack.innerHTML = build() + build();
  }
}

function renderList() {
  listEl.innerHTML = PROJECT_CATEGORIES.map((cat, i) => `
    <button class="proj-selector-item${i === activeIndex ? " active" : ""}" data-index="${i}">
      <span class="s-title">${cat.title}</span>
    </button>
  `).join("");
  [...listEl.children].forEach((btn) => {
    btn.addEventListener("click", () => selectCategory(parseInt(btn.dataset.index, 10)));
    btn.addEventListener("dblclick", () => {
      const cat = PROJECT_CATEGORIES[parseInt(btn.dataset.index, 10)];
      window.location.href = `sectors/${cat.slug}.html`;
    });
  });
}

function renderPanel(animate = false) {
  const cat = PROJECT_CATEGORIES[activeIndex];
  setPanelContent(cat);
  setTagsAndMarquee(cat);
  setPanelBackground(cat, animate && !prefersReducedMotion());
}

function selectCategory(i) {
  if (i === activeIndex) return;
  activeIndex = i;
  [...listEl.children].forEach((btn, idx) => btn.classList.toggle("active", idx === i));
  renderPanel(true);
}

function revealProjSection() {
  projSection?.classList.add("is-visible");
  if (prefersReducedMotion()) {
    projSection?.classList.add("has-entered");
  } else {
    setTimeout(() => projSection?.classList.add("has-entered"), 1200);
  }
}

const panelEl = document.querySelector(".proj-panel");
if (panelEl) {
  panelEl.addEventListener("dblclick", () => {
    window.location.href = `sectors/${PROJECT_CATEGORIES[activeIndex].slug}.html`;
  });
}

if (projSection) {
  if (prefersReducedMotion()) {
    revealProjSection();
  } else if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          revealProjSection();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(projSection);
  } else {
    revealProjSection();
  }
}

if (listEl) {
  const hashSlug = window.location.hash.replace("#", "");
  const hashIndex = PROJECT_CATEGORIES.findIndex((c) => c.slug === hashSlug);
  if (hashIndex >= 0) activeIndex = hashIndex;

  renderList();
  renderPanel();

  if (hashIndex >= 0) {
    projSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
