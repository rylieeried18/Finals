// main.js - dark/light mode toggle, image fallbacks, contact form message

// ----- 1. Dark / light mode -----
const root = document.documentElement;          // the <html> element
const toggle = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);        // CSS reads this attribute
  if (toggle) {
    toggle.textContent = theme === "dark" ? "☀️" : "🌙";
    toggle.setAttribute("aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

// Start with the saved choice, or the visitor's system preference
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (systemDark ? "dark" : "light"));

if (toggle) {
  toggle.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) {}  // remember choice
  });
}

// ----- 2. Image fallback -----
// If a picture file is missing, show a blue box with initials/alt text instead.
function makeFallback(img) {
  const box = document.createElement("div");
  box.className = img.className + " img-fallback";
  box.textContent = img.dataset.initials || img.alt;
  if (img.classList.contains("avatar")) { box.style.fontSize = "0.9rem"; }
  img.replaceWith(box);
}

document.querySelectorAll("img[data-fallback]").forEach(function (img) {
  img.addEventListener("error", function () { makeFallback(img); });
  // Handle images that already failed before this script ran
  if (img.complete && img.naturalWidth === 0) { makeFallback(img); }
});

// ----- 3. Contact form -----
// The site has no server yet, so instead of sending we show a friendly note.
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const note = document.querySelector(".form-note");
    const name = form.querySelector("#name").value.trim();
    note.textContent = "Nice serve, " + (name || "friend") +
      "! 🏐 This form is a demo for now, so please reach me through the links on the right.";
    form.reset();
  });
}
