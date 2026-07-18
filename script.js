(function () {
  "use strict";

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky nav shrink ---------- */
  var nav = document.getElementById("siteNav");
  function onScroll() {
    if (window.scrollY > 30) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile drawer ---------- */
  var toggle = document.getElementById("navToggle");
  var drawer = document.getElementById("mobileDrawer");
  var closeBtn = document.getElementById("drawerClose");

  function openDrawer() {
    drawer.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (toggle) toggle.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });

  /* ---------- Desktop Products dropdown ---------- */
  var productsNavItem = document.getElementById("productsNavItem");
  var productsCaret = document.getElementById("productsCaret");
  var productsTrigger = document.getElementById("productsTrigger");

  function setDropdown(open) {
    if (!productsNavItem) return;
    productsNavItem.classList.toggle("open", open);
    if (productsCaret) productsCaret.setAttribute("aria-expanded", open ? "true" : "false");
    if (productsTrigger) productsTrigger.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function closeDropdown() {
    setDropdown(false);
  }
  if (productsTrigger) {
    productsTrigger.addEventListener("click", function () {
      setDropdown(!productsNavItem.classList.contains("open"));
    });
  }
  if (productsCaret) {
    productsCaret.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      setDropdown(!productsNavItem.classList.contains("open"));
    });
  }
  document.addEventListener("click", function (e) {
    if (productsNavItem && !productsNavItem.contains(e.target)) {
      closeDropdown();
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDropdown();
  });
  if (productsNavItem) {
    productsNavItem.querySelectorAll(".dropdown-link, .dropdown-panel-foot a").forEach(function (a) {
      a.addEventListener("click", closeDropdown);
    });
  }

  /* ---------- Mobile Products accordion ---------- */
  var mobileProductsRow = document.getElementById("mobileProductsRow");
  var mobileProductsToggle = document.getElementById("mobileProductsToggle");
  if (mobileProductsToggle) {
    mobileProductsToggle.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = mobileProductsRow.classList.toggle("open");
      mobileProductsToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

})();
