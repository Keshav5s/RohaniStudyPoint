/* =========================================================
   Rohani Study Point — shared script
   EDIT THE SETTINGS BELOW to fill in the centre's details.
   They appear automatically on every page.
   ========================================================= */
const CENTRE = {
  name: "Rohani Study Point",
  address: "",          // e.g. "Street, Area, City - PIN"
  phone: "",            // e.g. "+91 98XXXXXXXX"
  email: "",            // e.g. "hello@example.com"
  hours: "",            // e.g. "Mon–Sat, 8 AM – 8 PM"
  branches: [           // add { name, address, phone } for each branch
    { name: "", address: "", phone: "" },
    { name: "", address: "", phone: "" },
    { name: "", address: "", phone: "" }
  ]
};
const TBF = "To be filled later";
const val = v => v && v.trim() ? v : `<span class="fill">${TBF}</span>`;

const IMG = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=70`;

/* ---------- Header & footer ---------- */
const LINKS = [
  ["index.html", "Home"], ["about.html", "About Us"], ["branches.html", "Branches"],
  ["contact.html", "Contact Us"], ["email.html", "Email Us"]
];
const here = (location.pathname.split("/").pop() || "index.html");

document.getElementById("site-header").innerHTML = `
<header class="site-header" id="hdr">
  <div class="max-w-7xl mx-auto px-5 md:px-10 h-20 flex items-center justify-between">
    <a href="index.html" class="logo" aria-label="Rohani Study Point home">Rohani<small>Study Point</small></a>
    <nav class="hidden md:flex gap-9" aria-label="Main">
      ${LINKS.map(([h, t]) => `<a class="nav-link ${h === here ? "active" : ""}" href="${h}">${t}</a>`).join("")}
    </nav>
    <button class="menu-btn md:hidden" id="menuBtn" aria-label="Open menu" aria-expanded="false"><div><span></span><span></span><span></span></div></button>
  </div>
</header>
<div class="mobile-menu" id="mobileMenu">
  ${LINKS.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}
</div>`;

document.getElementById("site-footer").innerHTML = `
<footer class="invert">
  <div class="max-w-7xl mx-auto px-5 md:px-10 py-16 grid gap-12 md:grid-cols-3">
    <div>
      <p class="display text-4xl">Rohani Study Point</p>
      <p class="mt-3 text-neutral-400 max-w-xs">Coaching for classes 1 to 12, in every subject.</p>
    </div>
    <div>
      <p class="text-neutral-400 text-sm mb-3">Visit us</p>
      <p>${val(CENTRE.address)}</p>
      <p class="mt-3">${val(CENTRE.phone)}</p>
      <p>${val(CENTRE.email)}</p>
    </div>
    <div>
      <p class="text-neutral-400 text-sm mb-3">Pages</p>
      <ul class="space-y-1">${LINKS.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
    </div>
  </div>
  <div class="border-t border-neutral-800">
    <p class="max-w-7xl mx-auto px-5 md:px-10 py-5 text-sm text-neutral-500">© ${new Date().getFullYear()} Rohani Study Point. All rights reserved.</p>
  </div>
</footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

/* fill-in placeholders anywhere: <span data-fill="address"></span> */
document.querySelectorAll("[data-fill]").forEach(el => { el.innerHTML = val(CENTRE[el.dataset.fill]); });

/* ---------- Page curtain transitions ---------- */
const curtain = document.createElement("div");
curtain.className = "curtain";
document.body.appendChild(curtain);
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
window.addEventListener("pageshow", e => { if (e.persisted) curtain.classList.remove("in"); });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey) return;
  const href = a.getAttribute("href");
  if (!href || href.startsWith("#") || /^(mailto|tel|https?):/.test(href)) return;
  e.preventDefault();
  document.body.classList.remove("menu-open");
  curtain.classList.add("in");
  setTimeout(() => (location.href = href), 520);
});

/* ---------- Header behaviour ---------- */
const hdr = document.getElementById("hdr");
let lastY = 0;
window.addEventListener("scroll", () => {
  const y = scrollY;
  hdr.classList.toggle("scrolled", y > 20);
  hdr.classList.toggle("hide", y > lastY && y > 400 && !document.body.classList.contains("menu-open"));
  lastY = y;
}, { passive: true });

const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuBtn.setAttribute("aria-expanded", open);
});

/* ---------- Images with graceful fallback ---------- */
document.querySelectorAll("img[data-img]").forEach(img => {
  img.src = IMG(img.dataset.img);
  img.addEventListener("error", () => img.closest(".img-frame")?.classList.add("noimg"));
});

/* ---------- Parallax ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pEls = [...document.querySelectorAll("[data-speed]")];
let ticking = false;
function parallax() {
  const vh = innerHeight;
  pEls.forEach(el => {
    const host = el.parentElement.getBoundingClientRect();
    if (host.bottom < -200 || host.top > vh + 200) return;
    const offset = (host.top + host.height / 2 - vh / 2) * parseFloat(el.dataset.speed);
    el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
  });
  ticking = false;
}
if (!reduce && pEls.length) {
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } }, { passive: true });
  addEventListener("resize", parallax);
  parallax();
}

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); }
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- Class tabs (home) ---------- */
document.querySelectorAll("[data-tabs]").forEach(wrap => {
  const tabs = [...wrap.querySelectorAll(".tab")], panels = [...wrap.querySelectorAll(".panel")];
  tabs.forEach((t, i) => t.addEventListener("click", () => {
    tabs.forEach(x => x.setAttribute("aria-selected", x === t));
    panels.forEach((p, j) => p.classList.toggle("show", i === j));
  }));
});

/* ---------- Accordion (about) ---------- */
document.querySelectorAll(".acc-item").forEach(item => {
  const head = item.querySelector(".acc-head"), body = item.querySelector(".acc-body");
  head.addEventListener("click", () => {
    const open = item.classList.toggle("open");
    head.setAttribute("aria-expanded", open);
    body.style.height = open ? body.scrollHeight + "px" : "0px";
  });
});

/* ---------- Branches ---------- */
const bl = document.getElementById("branchList");
if (bl) {
  bl.innerHTML = CENTRE.branches.map((b, i) => `
    <article class="card reveal">
      <h3 class="text-3xl mb-4">${b.name ? b.name : `Branch ${i + 1}`}</h3>
      <p class="text-sm text-neutral-500">Address</p><p class="mb-3">${val(b.address)}</p>
      <p class="text-sm text-neutral-500">Phone</p><p>${val(b.phone)}</p>
    </article>`).join("");
  bl.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ---------- Toast + forms ---------- */
function toast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("show"), 4200);
}
const enquiry = document.getElementById("enquiryForm");
if (enquiry) enquiry.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(enquiry));
  if (CENTRE.phone) {
    const text = encodeURIComponent(`Hello Rohani Study Point, I am ${d.name}. Class: ${d.class}. ${d.message || ""}`);
    window.open(`https://wa.me/${CENTRE.phone.replace(/\D/g, "")}?text=${text}`, "_blank");
  }
  enquiry.reset();
  toast("Thanks. We have noted your enquiry and will get back to you.");
});
const mailForm = document.getElementById("mailForm");
if (mailForm) mailForm.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(mailForm));
  if (!CENTRE.email) { toast("Our email address will be added soon. Please check back."); return; }
  location.href = `mailto:${CENTRE.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n" + d.name)}`;
});
