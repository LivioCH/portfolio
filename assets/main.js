/* Page behaviour: project cards, project modal, language switch, nav highlight. */

let LANG = "zh";
const UI = {
  zh: { noLink: "連結待補充", github: "GitHub 原始碼 ↗", youtube: "示範影片 ↗", canva: "簡報 ↗", shots: "張" },
  en: { noLink: "Link coming soon", github: "Source on GitHub ↗", youtube: "Demo video ↗", canva: "Slides ↗", shots: "shots" }
};

// project in the current language
function L(p) {
  if (LANG !== "en" || !P_EN[p.id]) return p;
  const e = P_EN[p.id];
  return Object.assign({}, p, e, {
    slides: p.slides.map((s, i) => ({ img: s.img, label: (e.slides && e.slides[i]) || s.label }))
  });
}

/* ---------- project cards ---------- */
const grid = document.getElementById("project-grid");

function renderProjects() {
  grid.innerHTML = "";
  PROJECTS.forEach(p0 => {
    const p = L(p0);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.innerHTML = `
      <div class="card-media">
        ${p.slides.map((s, i) => `<img src="${s.img}" alt="${s.label}" loading="lazy" class="${i === 0 ? "on" : ""}">`).join("")}
        <span class="card-count">${p.slides.length} ${UI[LANG].shots}</span>
      </div>
      <div class="card-body">
        <p class="card-role">${p.role}</p>
        <h3>${p.title}</h3>
        <p class="card-desc">${p.shortDesc}</p>
        <p class="card-tech">${p.tech.join(" · ")}</p>
      </div>`;

    // flip through screenshots while hovering
    const imgs = card.querySelectorAll(".card-media img");
    let timer = null, idx = 0;
    const show = i => { imgs[idx].classList.remove("on"); idx = i; imgs[idx].classList.add("on"); };
    if (imgs.length > 1) {
      card.addEventListener("mouseenter", () => { timer = setInterval(() => show((idx + 1) % imgs.length), 1400); });
      card.addEventListener("mouseleave", () => { clearInterval(timer); show(0); });
    }
    card.addEventListener("click", () => openModal(p0.id));
    grid.appendChild(card);
  });
}

/* ---------- modal ---------- */
const modal = document.getElementById("modal");
const $ = id => document.getElementById(id);
let deck = [], deckIdx = 0, lastFocus = null;

function showSlide(i) {
  deckIdx = (i + deck.length) % deck.length;
  $("deck-img").src = deck[deckIdx].img;
  $("deck-img").alt = deck[deckIdx].label;
  $("deck-caption").innerHTML = `<b>${deckIdx + 1} / ${deck.length}</b>${deck[deckIdx].label}`;
}

function openModal(id) {
  const p = L(PROJECTS.find(x => x.id === id));
  lastFocus = document.activeElement;

  $("m-role").textContent = p.role;
  $("m-title").textContent = `${p.title} — ${p.subtitle}`;
  $("m-problem").textContent = p.problem;
  $("m-solution").textContent = p.solution;
  $("m-contrib").innerHTML = p.contributions.map(c => `<li>${c}</li>`).join("");
  $("m-tech").textContent = p.tech.join(" · ");

  deck = p.slides;
  $("deck-prev").hidden = $("deck-next").hidden = deck.length < 2;
  showSlide(0);

  const t = UI[LANG];
  let actions = "";
  if (p.links.github) actions += `<a href="${p.links.github}" target="_blank" rel="noopener">${t.github}</a>`;
  if (p.links.youtube) actions += `<a href="${p.links.youtube}" target="_blank" rel="noopener">${t.youtube}</a>`;
  if (p.links.canva) actions += `<a href="${p.links.canva}" target="_blank" rel="noopener">${t.canva}</a>`;
  if (p.localNote) actions += `<p>${p.localNote}</p>`;
  $("m-actions").innerHTML = actions || `<p>${t.noLink}</p>`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-panel").scrollTop = 0;
  $("modal-close").focus();
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

$("modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
$("deck-prev").addEventListener("click", () => showSlide(deckIdx - 1));
$("deck-next").addEventListener("click", () => showSlide(deckIdx + 1));
document.addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") showSlide(deckIdx + 1);
  if (e.key === "ArrowLeft") showSlide(deckIdx - 1);
});
let touchX = null;
$("deck").addEventListener("touchstart", e => { touchX = e.touches[0].clientX; }, { passive: true });
$("deck").addEventListener("touchend", e => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) showSlide(deckIdx + (dx < 0 ? 1 : -1));
  touchX = null;
});

/* ---------- language switch (繁中 / EN) ---------- */
const META = {
  zh: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
  en: { title: "Livio Clayhans (李星漢) | Portfolio",
        desc: "Livio Clayhans (李星漢): Information Management student at Chung Yuan Christian University. E-commerce operations and web/app development. Portfolio and resume." }
};
const textEls = [...document.querySelectorAll("[data-en]")].map(el => ({ el, zh: el.innerHTML, en: el.dataset.en }));
const altEls = [...document.querySelectorAll("[data-en-alt]")].map(el => ({ el, zh: el.alt, en: el.dataset.enAlt }));
const labelEls = [...document.querySelectorAll("[data-en-label]")].map(el => ({ el, zh: el.getAttribute("aria-label"), en: el.dataset.enLabel }));

function setLang(lang) {
  LANG = lang === "en" ? "en" : "zh";
  const en = LANG === "en";
  textEls.forEach(o => { if (en) o.el.textContent = o.en; else o.el.innerHTML = o.zh; });
  altEls.forEach(o => { o.el.alt = en ? o.en : o.zh; });
  labelEls.forEach(o => o.el.setAttribute("aria-label", en ? o.en : o.zh));
  document.documentElement.lang = en ? "en" : "zh-Hant";
  document.title = META[LANG].title;
  document.querySelector('meta[name="description"]').content = META[LANG].desc;
  const btn = $("lang-btn");
  btn.textContent = en ? "繁中" : "EN";
  btn.setAttribute("aria-label", en ? "切換為繁體中文" : "Switch to English");
  if (modal.classList.contains("open")) closeModal();
  renderProjects();
  try { localStorage.setItem("lang", LANG); } catch (e) {}
}
$("lang-btn").addEventListener("click", () => setLang(LANG === "en" ? "zh" : "en"));

let startLang = "zh";
try { startLang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang") || "zh"; } catch (e) {}
setLang(startLang);

/* ---------- highlight current section in the nav ---------- */
const navLinks = document.querySelectorAll("#nav a");
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => navObserver.observe(s));
