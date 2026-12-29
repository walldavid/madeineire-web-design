(function () {
  "use strict";

  // Sticky nav shadow on scroll
  var nav = document.querySelector(".nav");
  function onScroll() {
    if (window.scrollY > 8) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile nav toggle
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  function setMenuOpen(open) {
    links.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", function () {
    setMenuOpen(!links.classList.contains("open"));
  });
  document.addEventListener("click", function (event) {
    if (!links.classList.contains("open") || toggle.contains(event.target)) return;
    if (!links.contains(event.target) || event.target.closest("a")) {
      setMenuOpen(false);
    }
  });
  document.addEventListener("focusin", function (event) {
    if (!nav.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
  var mobile = window.matchMedia("(max-width: 900px)");
  if (mobile.addEventListener) {
    mobile.addEventListener("change", function () { setMenuOpen(false); });
  }
  nav.classList.add("enhanced");

  // Scroll-reveal animations
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove("reveal-pending");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
      el.classList.add("reveal-pending");
    });
  }

  // Stagger process steps and card grids slightly for a nicer reveal
  function stagger(selector, delayStep) {
    document.querySelectorAll(selector).forEach(function (el, i) {
      el.style.transitionDelay = (i * delayStep) + "ms";
    });
  }
  stagger(".service-card.reveal", 90);
  stagger(".process-step.reveal", 90);
  stagger(".work-card.reveal", 70);
  stagger(".testimonial-card.reveal", 90);
  stagger(".price-card.reveal", 90);

  // Contact form: submits to contact.php, which sends via the server's
  // sendmail transport (Plesk/Postfix) rather than reloading the page.
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var button = form.querySelector("button[type=submit]");
      button.disabled = true;
      note.textContent = "Sending...";

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          note.textContent = data.message;
          if (data.success) {
            form.reset();
          }
        })
        .catch(function () {
          note.textContent = "Something went wrong sending your message — please email us directly instead.";
        })
        .finally(function () {
          button.disabled = false;
        });
    });
  }
})();
