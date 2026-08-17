/* ==========================================================================
   Camille Aubert — site.js

   Plain JavaScript, no libraries, no build step.
   Everything here is progressive enhancement: if this file fails to load,
   the site still renders and every link still works.
   ========================================================================== */

(function () {
  "use strict";

  /* Swap the .no-js class as early as possible so CSS can react. */
  document.documentElement.classList.remove("no-js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Header — switch to the solid background once the page is scrolled.
        Pages without a hero get .is-solid straight from the HTML.
     ------------------------------------------------------------------------ */

  var header = document.querySelector(".site-header");

  if (header && header.dataset.overlay === "true") {
    var onScroll = function () {
      var past = window.scrollY > window.innerHeight * 0.6;
      header.classList.toggle("is-solid", past);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ------------------------------------------------------------------------
     2. Mobile menu
     ------------------------------------------------------------------------ */

  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu");

  if (toggle && menu) {
    var links = menu.querySelectorAll(".menu__link");

    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
      document.body.classList.toggle("is-locked", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

      /* Stagger the links in as the panel opens. */
      Array.prototype.forEach.call(links, function (link, i) {
        link.style.transitionDelay = open && !reduceMotion ? 0.06 * i + 0.1 + "s" : "0s";
      });
    };

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    /* Close on Escape, and whenever a menu link is followed. */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    /* If the viewport grows past the mobile breakpoint, reset state. */
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll reveal
     ------------------------------------------------------------------------ */

  var revealables = document.querySelectorAll(".reveal");

  if (!revealables.length) {
    /* nothing to do */
  } else if (reduceMotion || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 });

    Array.prototype.forEach.call(revealables, function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------------
     4. Concert tabs (Upcoming / Past)
     ------------------------------------------------------------------------ */

  var tabList = document.querySelector("[data-tabs]");

  if (tabList) {
    var tabs = tabList.querySelectorAll(".tab");

    var selectTab = function (tab) {
      Array.prototype.forEach.call(tabs, function (t) {
        var selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.setAttribute("tabindex", selected ? "0" : "-1");
        var panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !selected;
      });
    };

    Array.prototype.forEach.call(tabs, function (tab) {
      tab.addEventListener("click", function () { selectTab(tab); });
    });

    /* Left/right arrow keys move between tabs, as expected of a tablist. */
    tabList.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var current = Array.prototype.indexOf.call(tabs, document.activeElement);
      if (current === -1) return;
      var next = e.key === "ArrowRight"
        ? (current + 1) % tabs.length
        : (current - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      selectTab(tabs[next]);
    });
  }

  /* ------------------------------------------------------------------------
     5. Gallery lightbox
     ------------------------------------------------------------------------ */

  var galleryItems = document.querySelectorAll("[data-lightbox]");
  var lightbox = document.getElementById("lightbox");

  if (galleryItems.length && lightbox) {
    var lbImage = lightbox.querySelector(".lightbox__img");
    var lbCaption = lightbox.querySelector(".lightbox__caption");
    var lbClose = lightbox.querySelector(".lightbox__close");
    var lbPrev = lightbox.querySelector(".lightbox__nav--prev");
    var lbNext = lightbox.querySelector(".lightbox__nav--next");
    var index = 0;
    var lastFocused = null;

    var show = function (i) {
      index = (i + galleryItems.length) % galleryItems.length;
      var item = galleryItems[index];
      var img = item.querySelector("img");
      lbImage.src = item.dataset.full || img.src;
      lbImage.alt = img.alt || "";
      lbCaption.textContent = item.dataset.caption || img.alt || "";
    };

    var openLightbox = function (i) {
      lastFocused = document.activeElement;
      show(i);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      lbClose.focus();
    };

    var closeLightbox = function () {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (lastFocused) lastFocused.focus();
    };

    Array.prototype.forEach.call(galleryItems, function (item, i) {
      item.addEventListener("click", function () { openLightbox(i); });
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrev.addEventListener("click", function () { show(index - 1); });
    lbNext.addEventListener("click", function () { show(index + 1); });

    /* Click the backdrop (but not the image itself) to dismiss. */
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  /* ------------------------------------------------------------------------
     6. Contact form

        This is a front-end demo only — there is no server behind it, so the
        form does not send anything. It validates, then shows a confirmation
        in place of the fields. Connecting it to a real inbox is a one-line
        change to the <form action> (see README).
     ------------------------------------------------------------------------ */

  var form = document.querySelector("[data-demo-form]");

  if (form) {
    var status = form.querySelector(".form__status");

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var name = (form.querySelector("#name") || {}).value || "";
      status.hidden = false;
      status.textContent =
        "Thank you" + (name ? ", " + name.split(" ")[0] : "") +
        ". Your message has been noted. (This demo site has no mail server " +
        "connected, so nothing was actually sent.)";
      status.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Footer year
     ------------------------------------------------------------------------ */

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
