/* Page-specific behaviour: portfolio filter and contact form validation */

function initPageFeatures() {
  initPortfolioFilter();
  initContactForm();
  highlightHashTarget();
}

/* Portfolio category filter */
function initPortfolioFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project");
  if (!buttons.length) return;
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      buttons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach(card => {
        const match = f === "all" || card.dataset.category === f;
        card.hidden = !match;
      });
    });
  });
}

/* Contact form with inline validation */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const rules = {
    name:    { test: v => v.trim().length >= 2, msg: "Please enter your name (at least 2 characters)." },
    email:   { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "Enter a valid email address, e.g. name@example.com." },
    topic:   { test: v => v !== "", msg: "Please choose a topic." },
    message: { test: v => v.trim().length >= 10, msg: "Message should be at least 10 characters." }
  };

  function check(id) {
    const input = form.elements[id];
    const field = input.closest(".field");
    const ok = rules[id].test(input.value);
    field.classList.toggle("invalid", !ok);
    input.setAttribute("aria-invalid", String(!ok));
    field.querySelector(".error").textContent = ok ? "" : rules[id].msg;
    return ok;
  }

  Object.keys(rules).forEach(id => {
    form.elements[id].addEventListener("blur", () => check(id));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const allOk = Object.keys(rules).map(check).every(Boolean);
    const success = document.getElementById("form-success");
    if (allOk) {
      success.classList.add("show");
      form.reset();
      success.focus();
    } else {
      success.classList.remove("show");
      const firstBad = form.querySelector(".field.invalid input, .field.invalid select, .field.invalid textarea");
      if (firstBad) firstBad.focus();
    }
  });
}

/* Make hash targets (e.g. services.html#seo) visible even when reached from the menu */
function highlightHashTarget() {
  if (!window.location.hash) return;
  const target = document.querySelector(window.location.hash);
  if (!target) return;
  target.classList.add("hash-target");
  setTimeout(() => target.classList.remove("hash-target"), 1600);
}