/* Antik & Goldankauf Heilsbronn — interactions */
(function () {
  "use strict";

  /* year */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* header scroll state */
  var header = document.getElementById("header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile menu */
  var toggle = document.getElementById("menuToggle");
  var menu = document.getElementById("mobileMenu");
  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.classList.remove("open");
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.classList.toggle("open");
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* hero delays from data-delay -> --d */
  document.querySelectorAll(".hero [data-delay]").forEach(function (el) {
    el.style.setProperty("--d", el.getAttribute("data-delay"));
  });

  /* trigger hero load */
  var hero = document.querySelector(".hero");
  function playHero() { if (hero) hero.classList.add("ready"); }
  if (document.readyState === "complete") requestAnimationFrame(playHero);
  else window.addEventListener("load", function () { requestAnimationFrame(playHero); });
  /* safety: never leave hero hidden */
  setTimeout(playHero, 600);

  /* scroll reveals (skip hero, it self-orchestrates) */
  var reveals = [].slice.call(document.querySelectorAll(".reveal-up")).filter(function (el) {
    return !el.closest(".hero");
  });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var el = e.target;
          /* stagger siblings within a group */
          var sibs = [].slice.call(el.parentNode.children).filter(function (c) {
            return c.classList.contains("reveal-up");
          });
          var i = Math.max(0, sibs.indexOf(el));
          el.style.transitionDelay = (i * 90) + "ms";
          el.classList.add("in");
          io.unobserve(el);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
