// Headstart Community Website - script.js
// Shared by every page. Each feature checks that its element exists first,
// so the same file works on all five pages.

// Netlify Identity sends invite / password-reset links to the site's home page.
// If the link contains a token, send the admin to the admin page instead.
(function () {
  var hash = window.location.hash || "";
  if (hash.indexOf("invite_token=") !== -1 ||
      hash.indexOf("confirmation_token=") !== -1 ||
      hash.indexOf("recovery_token=") !== -1) {
    window.location.replace("admin/" + hash);
  }
})();

document.addEventListener("DOMContentLoaded", function () {

  // 1. MOBILE MENU ---------------------------------------
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("open"));
    });
  }

  // 2. LIGHTBOX (Gallery page only) ----------------------
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) { return; }
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  if (lightbox) {
    // One listener on the whole gallery, so photos added later by js/gallery.js also open
    document.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".gallery-btn") : null;
      if (!btn) { return; }
      var img = btn.querySelector("img");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    });
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) { closeLightbox(); }
    });
  }

  // Escape key closes the menu and the lightbox
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (toggle && menu) { setMenu(false); }
      closeLightbox();
    }
  });

  // 3. SCROLL REVEAL ANIMATION ---------------------------
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    revealItems.forEach(function (el) { el.classList.add("visible"); });
  }

  // 4. FOOTER YEAR ---------------------------------------
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }
});
