/* ==========================================================
   Responsive Navigation System - Syed Sumaan Sajid (160923733165)
   Single source of truth: one config renders header + footer on every page.
   ========================================================== */

const SITE = {
  name: "Navigo",
  tagline: "Responsive Navigation Demo"
};

// Navigation tree. Add/remove items here and every page updates.
const NAV_ITEMS = [
  { label: "Home", href: "index.html" },
  { label: "About", href: "about.html" },
  {
    label: "Services",
    href: "services.html",
    children: [
      { label: "Web Design", href: "services.html#web-design", desc: "Layouts and visual identity" },
      { label: "Development", href: "services.html#development", desc: "Responsive front-end builds" },
      { label: "SEO & Speed", href: "services.html#seo", desc: "Search and performance tuning" }
    ]
  },
  { label: "Portfolio", href: "portfolio.html" },
  { label: "Blog", href: "blog.html" },
  { label: "Contact", href: "contact.html", cta: true }
];

const FOOTER_COLUMNS = [
  { title: "Company", links: [["About", "about.html"], ["Portfolio", "portfolio.html"], ["Blog", "blog.html"]] },
  { title: "Services", links: [["Web Design", "services.html#web-design"], ["Development", "services.html#development"], ["SEO & Speed", "services.html#seo"]] },
  { title: "Help", links: [["Contact", "contact.html"], ["FAQ", "contact.html#faq"], ["Support", "contact.html"]] }
];

const CARET_SVG = '<svg class="caret" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const LOGO_SVG = '<svg class="brand-logo" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#1d4ed8"/><path d="M10 27V13l10 9 10-9v14" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="20" r="2.4" fill="#f59e0b"/></svg>';

/* ---------- Helpers ---------- */
function currentPage() {
  const file = window.location.pathname.split("/").pop();
  return file === "" ? "index.html" : file;
}

function isActive(href, page) {
  return href.split("#")[0] === page;
}

/* ---------- Render header ---------- */
function renderHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;
  const page = currentPage();

  const items = NAV_ITEMS.map((item, i) => {
    const active = isActive(item.href, page) ? ' aria-current="page"' : "";
    if (item.cta) {
      return `<li><a class="btn btn-primary nav-cta" href="${item.href}"${active}>${item.label}</a></li>`;
    }
    if (item.children) {
      const subs = item.children.map(c =>
        `<li><a href="${c.href}"><strong>${c.label}</strong><small>${c.desc}</small></a></li>`
      ).join("");
      const childActive = item.children.some(c => isActive(c.href, page));
      return `
        <li class="has-dropdown" aria-expanded="false">
          <button class="nav-link" type="button" aria-haspopup="true" aria-controls="dd-${i}"${childActive ? ' aria-current="page"' : ""}>
            ${item.label} ${CARET_SVG}
          </button>
          <ul class="dropdown" id="dd-${i}">${subs}</ul>
        </li>`;
    }
    return `<li><a class="nav-link" href="${item.href}"${active}>${item.label}</a></li>`;
  }).join("");

  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <nav class="nav-inner" aria-label="Main navigation">
      <a class="brand" href="index.html" aria-label="${SITE.name} home">
        ${LOGO_SVG}
        <span>${SITE.name}<small>${SITE.tagline}</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="primary-menu">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-menu" id="primary-menu">${items}</ul>
    </nav>
    <div class="nav-overlay" aria-hidden="true"></div>`;
}

/* ---------- Render footer ---------- */
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  const cols = FOOTER_COLUMNS.map(col => `
    <div>
      <h4>${col.title}</h4>
      <ul>${col.links.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul>
    </div>`).join("");

  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html">${LOGO_SVG}<span>${SITE.name}</span></a>
          <p style="margin-top:14px">A demo of a responsive, accessible navigation system that works from wide desktops down to small phones.</p>
        </div>
        ${cols}
      </div>
      <div class="copy">&copy; <span id="year"></span> ${SITE.name}. Built by Syed Sumaan Sajid (Roll No. 160923733165).</div>
    </div>`;
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Mobile menu, dropdowns, keyboard support ---------- */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("primary-menu");
  const overlay = document.querySelector(".nav-overlay");
  if (!header || !toggle || !menu) return;

  const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

  function setMenu(open) {
    menu.classList.toggle("open", open);
    overlay.classList.toggle("show", open);
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) {
      const first = menu.querySelector("a, button");
      if (first) first.focus();
    } else if (isMobile()) {
      toggle.focus();
    }
  }

  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  overlay.addEventListener("click", () => setMenu(false));

  // Dropdowns: click/tap on the parent button toggles the submenu
  menu.querySelectorAll(".has-dropdown > .nav-link").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const li = btn.parentElement;
      const open = li.getAttribute("aria-expanded") !== "true";
      // close siblings
      menu.querySelectorAll(".has-dropdown").forEach(other => {
        if (other !== li) other.setAttribute("aria-expanded", "false");
      });
      li.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  // Close on link click (mobile) and on Escape
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => { if (isMobile()) setMenu(false); });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setMenu(false);
      menu.querySelectorAll(".has-dropdown").forEach(li => {
        li.setAttribute("aria-expanded", "false");
        li.querySelector(".nav-link").setAttribute("aria-expanded", "false");
      });
    }
  });

  // Click outside closes dropdowns
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) {
      menu.querySelectorAll(".has-dropdown").forEach(li => li.setAttribute("aria-expanded", "false"));
    }
  });

  // Reset off-canvas state when resized to desktop
  window.matchMedia("(min-width: 901px)").addEventListener("change", (mq) => {
    if (mq.matches) setMenu(false);
  });

  // Shadow on scroll
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  initNavigation();
  initReveal();
  if (typeof initPageFeatures === "function") initPageFeatures();
});