/* ==========================================================
   A. Anthony Santhosh | Portfolio
   Everything you will want to edit is in the first block below.
   ========================================================== */

/* ---------- 1. EDIT YOUR CONTENT HERE ---------- */

const CONFIG = {
  // Your social links. Leave a value as "" to hide it.
  instagram: "https://instagram.com/fisora_creator",
  linkedin: ""
};

const SKILLS = [
  { name: "HTML", text: "Clean page structure", icon: "<svg viewBox=\"0 0 36 36\" aria-hidden=\"true\"><path d=\"M6 4h24l-2.2 24L18 32 8.2 28z\" fill=\"#e5622d\"/><path d=\"M14.5 13.5l-3.5 3.5 3.5 3.5M21.5 13.5l3.5 3.5-3.5 3.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>" },
  { name: "CSS", text: "Responsive, polished layouts", icon: "<svg viewBox=\"0 0 36 36\" aria-hidden=\"true\"><path d=\"M6 4h24l-2.2 24L18 32 8.2 28z\" fill=\"#2d7fd3\"/><path d=\"M15.5 13c-2.2 0-2.2 1-2.2 2.4v.8c0 1-.6 1.6-1.6 1.8 1 .2 1.6.8 1.6 1.8v.8c0 1.4 0 2.4 2.2 2.4M20.5 13c2.2 0 2.2 1 2.2 2.4v.8c0 1 .6 1.6 1.6 1.8-1 .2-1.6.8-1.6 1.8v.8c0 1.4 0 2.4-2.2 2.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>" },
  { name: "Claude", text: "AI-assisted building", icon: "<svg viewBox=\"0 0 36 36\" aria-hidden=\"true\"><g stroke=\"#d97757\" stroke-width=\"3.2\" stroke-linecap=\"round\"><path d=\"M23 18H32M21.5 21.5l6.4 6.4M18 23v9M14.5 21.5l-6.4 6.4M13 18H4M14.5 14.5L8.1 8.1M18 13V4M21.5 14.5l6.4-6.4\"/></g></svg>" },
  { name: "Power BI", text: "Data and dashboards", icon: "<svg viewBox=\"0 0 36 36\" aria-hidden=\"true\"><rect x=\"7\" y=\"17\" width=\"6\" height=\"14\" rx=\"1.6\" fill=\"#f2c811\"/><rect x=\"15.5\" y=\"11\" width=\"6\" height=\"20\" rx=\"1.6\" fill=\"#e8a90c\"/><rect x=\"24\" y=\"5\" width=\"6\" height=\"26\" rx=\"1.6\" fill=\"#d17d0a\"/></svg>" },
  { name: "Web Development", text: "Sketch to finished site", icon: "<svg viewBox=\"0 0 36 36\" aria-hidden=\"true\" fill=\"none\" stroke=\"#0E8C94\" stroke-width=\"2\" stroke-linecap=\"round\"><circle cx=\"18\" cy=\"18\" r=\"12\"/><ellipse cx=\"18\" cy=\"18\" rx=\"5\" ry=\"12\"/><path d=\"M6 18h24M8 11.5h20M8 24.5h20\"/></svg>" }
];

/*
  HOW TO ADD A NEW PROJECT:
  1. Save a screenshot in the "images" folder (for example images/my-site.jpg).
  2. Copy one block below, paste it at the TOP of the list, and change the values.
  3. Leave "live" empty ("") if you don't have a link yet.
     The card then shows a "Get in touch" button instead.
*/
const PROJECTS = [
  {
    title: "Mens Fashion",
    year: "2026",
    description: "A men's fashion store website with product categories, price tags, a search bar and a simple WhatsApp ordering flow. Tap the screenshots to open the live demo.",
    tags: ["HTML", "CSS", "JavaScript"],
    images: ["images/mens-1.jpg", "images/mens-2.jpg", "images/mens-3.jpg", "images/mens-4.jpg", "images/mens-5.jpg", "images/mens-6.jpg"],
    live: "https://httpsfashion.vercel.app/"
  }
];

const PLANS = [
  {
    name: "Starter page",
    price: "1,999",
    was: "3,499",
    features: ["One-page website", "A small, tasteful animation", "Mobile and desktop friendly"],
    featured: false
  },
  {
    name: "Standard plan",
    price: "4,499",
    was: "6,499",
    features: ["3 to 4 pages", "Custom design to match your brand", "Contact form and social links"],
    featured: true
  }
];

/* ---------- 2. SITE LOGIC (no need to edit below) ---------- */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  });
  [].concat(children).forEach(c => c && node.append(c));
  return node;
}


/* Mobile menu */
const menuBtn = $("#menuBtn");
const nav = $("#nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$(".nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 820) setMenu(false); });

/* Header border on scroll */
const header = $(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* Profile photo with a graceful fallback */
const profileImg = $("#profileImg");
function photoFallback() {
  const frame = $("#photoFrame");
  frame.replaceChildren(el("span", { class: "photo-initials", text: "AS", "aria-label": "Initials A S" }));
}
profileImg.addEventListener("error", photoFallback);
if (profileImg.complete && profileImg.naturalWidth === 0) photoFallback();

/* Skills */
const skillList = $("#skillList");
SKILLS.forEach(s => {
  const ico = el("span", { class: "chip-ico" });
  ico.innerHTML = s.icon;
  skillList.append(el("li", { class: "chip" }, [ico, el("h3", { text: s.name }), el("p", { text: s.text })]));
});

/* Projects */
function projectCard(p) {
  const hasLive = Boolean(p.live);

  const fallback = () => el("div", { class: "shot-fallback" }, [
    el("div", { class: "shot-bar" }, [el("i"), el("i"), el("i")]),
    el("div", { class: "shot-title", text: p.title })
  ]);

  let shotInner;
  const slideBox = p.images && p.images.length ? el("div", { class: "shot-slides" }) : null;
  if (slideBox) {
    p.images.forEach((src, i) => slideBox.append(el("img", { src, alt: `${p.title} screenshot ${i + 1} of ${p.images.length}`, loading: i ? "lazy" : "eager", width: "1100", height: "540", class: i ? "" : "on" })));
    shotInner = slideBox;
  } else if (p.image) {
    const img = el("img", { src: p.image, alt: `Screenshot of ${p.title}`, loading: "lazy", width: "1280", height: "800" });
    shotInner = img;
    img.addEventListener("error", () => img.replaceWith(fallback()));
  } else {
    shotInner = fallback();
  }

  const shotClass = "project-shot" + (slideBox ? " is-slides" : "");
  const shot = hasLive
    ? el("a", { class: shotClass, href: p.live, target: "_blank", rel: "noopener noreferrer", "aria-label": `Open ${p.title} live demo` }, shotInner)
    : el("div", { class: shotClass }, shotInner);

  const media = el("div", { class: "project-media" }, shot);
  if (slideBox && p.images.length > 1) {
    const slides = $$("img", slideBox);
    const dots = el("div", { class: "shot-dots" }, slides.map((_, i) => el("button", { type: "button", "aria-label": `Show screenshot ${i + 1}` })));
    const dotBtns = $$("button", dots);
    const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur = 0, timer = 0;
    const go = i => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("on", k === cur));
      dotBtns.forEach((d, k) => d.classList.toggle("on", k === cur));
    };
    const play = () => { if (!reduced && !timer) timer = setInterval(() => go(cur + 1), 3500); };
    const stop = () => { clearInterval(timer); timer = 0; };
    dotBtns.forEach((d, i) => d.addEventListener("click", () => { go(i); stop(); }));
    media.addEventListener("pointerenter", stop);
    media.addEventListener("pointerleave", play);
    go(0);
    play();
    media.append(dots);
  }

  const links = el("div", { class: "project-links" });
  if (hasLive) links.append(el("a", { class: "btn btn-solid btn-small", href: p.live, target: "_blank", rel: "noopener noreferrer", text: "Live demo" }));
  if (!hasLive) {
    links.append(el("a", { class: "btn btn-solid btn-small", href: "#contact", text: "Get in touch" }));
  }

  const info = el("div", { class: "project-info" }, [
    el("h3", { text: p.title }),
    p.year ? el("p", { class: "project-year", text: p.year }) : null,
    el("p", { class: "desc", text: p.description }),
    p.tags && p.tags.length ? el("ul", { class: "tags" }, p.tags.map(t => el("li", { text: t }))) : null,
    links
  ]);

  return el("article", { class: "project" }, [media, info]);
}

const projectList = $("#projectList");
if (PROJECTS.length) {
  PROJECTS.forEach(p => projectList.append(projectCard(p)));
} else {
  projectList.append(el("p", { class: "empty-note", text: "New projects are on the way." }));
}

/* Services */
const planGrid = $("#planGrid");

PLANS.forEach(plan => {
  const card = el("article", { class: "plan" + (plan.featured ? " featured" : "") });
  const btn = el("a", { class: "btn btn-solid btn-small", href: "#contact", text: "Choose this plan" });
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--px", `${e.clientX - r.left}px`);
    card.style.setProperty("--py", `${e.clientY - r.top}px`);
  });

  card.append(
    el("h3", { text: plan.name }),
    el("p", { class: "plan-price" }, [
      `₹${plan.price}`,
      el("s", { text: `₹${plan.was}`, "aria-label": `was ₹${plan.was}` }),
      el("small", { text: "starting price" })
    ]),
    el("ul", {}, plan.features.map(f => el("li", { text: f }))),
    btn
  );
  planGrid.append(card);
});

/* Contact details */
const reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const contactList = $("#contactList");
const contactItems = [
  { label: "Instagram", value: CONFIG.instagram && "@" + CONFIG.instagram.replace(/\/$/, "").split("/").pop(), href: CONFIG.instagram },
  { label: "Brand name", value: "Fisora_Creator", href: "" }
];
contactItems.filter(i => i.value).forEach(i => {
  let content;
  if (i.href) {
    content = el("a", { href: i.href, text: i.value });
    content.setAttribute("target", "_blank");
    content.setAttribute("rel", "noopener noreferrer");
  } else {
    content = el("p", { text: i.value });
  }
  contactList.append(el("li", {}, [el("span", { text: i.label }), content]));
});

/* Social icons: tap one to open the profile */
const SOCIALS = [
  { label: "Instagram", href: CONFIG.instagram, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>' },
  { label: "LinkedIn", href: CONFIG.linkedin, icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 10v9M5.5 5.5v.01M10 19v-9M10 13.5c0-2 1.5-3.5 3.5-3.5s3 1.3 3 3.5V19"/></svg>' }
];
const socialRow = $("#socialRow");
SOCIALS.filter(s => s.href).forEach(s => {
  const a = el("a", { href: s.href, target: "_blank", rel: "noopener noreferrer", "aria-label": s.label, title: s.label });
  a.innerHTML = s.icon;
  socialRow.append(a);
});

/* Highlight current section in the nav and side rail */
const sections = $$("[data-section]");
const navLinks = $$(".nav-link");
const railLinks = $$(".rail a");

const railEl = $(".rail");
let currentId = "home";

function setActive(id) {
  currentId = id;
  navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
  railLinks.forEach(a => a.classList.toggle("active", a.dataset.rail === id));
  const node = railLinks.find(a => a.dataset.rail === id);
  if (node && railEl) railEl.style.setProperty("--fill", `${node.offsetTop + node.offsetHeight / 2}px`);
}
window.addEventListener("resize", () => setActive(currentId));

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => io.observe(s));
}
setActive("home");

/* Theme switch (light / dark), remembered per visitor */
const rootEl = document.documentElement;
const themeBtn = $("#themeBtn");
function applyTheme(t, save) {
  rootEl.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.content = t === "dark" ? "#0b1220" : "#F2FAFC";
  if (save) { try { localStorage.setItem("theme", t); } catch (e) { /* storage unavailable */ } }
}
applyTheme(rootEl.dataset.theme === "dark" ? "dark" : "light", false);
themeBtn.addEventListener("click", () => applyTheme(rootEl.dataset.theme === "dark" ? "light" : "dark", true));

/* Back to top with a scroll-progress ring */
const toTop = $("#toTop");
const ring = $(".totop-ring", toTop);
const RING_LEN = 2 * Math.PI * 22;
ring.style.strokeDasharray = RING_LEN;
function updateTop() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  ring.style.strokeDashoffset = RING_LEN * (1 - p);
  toTop.classList.toggle("show", window.scrollY > 500);
}
updateTop();
window.addEventListener("scroll", updateTop, { passive: true });
window.addEventListener("resize", updateTop);
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

/* Contact card: entrance */
const contactCard = $(".contact-card");
if ("IntersectionObserver" in window) {
  const ioCard = new IntersectionObserver(entries => {
    if (entries.some(en => en.isIntersecting)) { contactCard.classList.add("in"); ioCard.disconnect(); }
  }, { threshold: 0.2 });
  ioCard.observe(contactCard);
} else {
  contactCard.classList.add("in");
}


/* About: entrance and 3D tilt */
const revealEls = $$("[data-reveal]");
if ("IntersectionObserver" in window) {
  const ioReveal = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); ioReveal.unobserve(en.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(r => ioReveal.observe(r));
} else {
  revealEls.forEach(r => r.classList.add("in"));
}

if (!reduceMotion && window.matchMedia && matchMedia("(pointer: fine)").matches) {
  $$(".tilt").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 9}deg) rotateY(${(px - 0.5) * 11}deg)`;
      card.style.setProperty("--gx", `${px * 100}%`);
      card.style.setProperty("--gy", `${py * 100}%`);
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

/* Small soft light that follows the mouse (desktop only) */
(function mouseLight() {
  if (reduceMotion || !(window.matchMedia && matchMedia("(pointer: fine)").matches)) return;
  const light = el("div", { class: "mouse-light", "aria-hidden": "true" });
  document.body.append(light);
  let x = 0, y = 0, lx = 0, ly = 0, raf = 0;
  const loop = () => {
    lx += (x - lx) * 0.2;
    ly += (y - ly) * 0.2;
    light.style.transform = `translate(${lx}px, ${ly}px)`;
    raf = (Math.abs(x - lx) > 0.1 || Math.abs(y - ly) > 0.1) ? requestAnimationFrame(loop) : 0;
  };
  document.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    x = e.clientX; y = e.clientY;
    light.classList.add("on");
    if (!raf) raf = requestAnimationFrame(loop);
  });
  document.documentElement.addEventListener("mouseleave", () => light.classList.remove("on"));
})();
