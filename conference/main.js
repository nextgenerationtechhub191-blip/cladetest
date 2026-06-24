// Rietveld — interaction layer
// Two concerns only: theme plane + scroll reveals. Both transform/opacity safe.

(function () {
  "use strict";

  /* ---------- Theme plane (light / dark) ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var STORAGE_KEY = "rietveld-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  // Resolve initial theme: stored preference > OS preference > light.
  try {
    var stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      applyTheme("dark");
    }
  } catch (e) {
    /* localStorage unavailable — keep markup default */
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    });
  }

  /* ---------- Scroll reveal (staggered cascade) ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      // Stagger siblings inside the same parent for a cascade (80ms steps).
      var siblings = Array.prototype.slice.call(el.parentElement.children)
        .filter(function (c) { return c.hasAttribute("data-reveal"); });
      var index = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = (index * 80) + "ms";
      el.classList.add("is-visible");
      observer.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  reveals.forEach(function (el) { observer.observe(el); });
})();
