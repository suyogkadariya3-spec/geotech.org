/* Geo-tech Consult & Research Centre (P) Ltd. — site scripts (no dependencies) */
(function () {
  "use strict";

  var CONTACT_EMAIL = "geotech.engg1@gmail.com";
  var doc = document;
  doc.documentElement.classList.add("js");

  // Mobile navigation
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("primary-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    doc.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-wrap")) setOpen(false);
    });
  }

  // Header shadow + back-to-top
  var header = doc.querySelector(".site-header");
  var toTop = doc.querySelector(".to-top");
  var onScroll = function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (toTop) toTop.classList.toggle("show", y > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Reveal on scroll
  var reveals = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("visible"); });
  }

  // Project filters
  var filterBtns = doc.querySelectorAll(".filter-btn");
  var projects = doc.querySelectorAll(".project[data-cat]");
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      projects.forEach(function (p) {
        var show = f === "all" || p.getAttribute("data-cat").split(" ").indexOf(f) !== -1;
        p.classList.toggle("hidden", !show);
      });
    });
  });

  // Contact form (no backend: opens the visitor's email app with the message pre-filled)
  var form = doc.getElementById("contact-form");
  if (form) {
    var status = doc.getElementById("form-status");
    var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var validate = function (field) {
      var input = field.querySelector("input, textarea, select");
      if (!input || !input.hasAttribute("required")) return true;
      var v = input.value.trim();
      var ok = v.length > 0;
      if (ok && input.type === "email") ok = emailRe.test(v);
      field.classList.toggle("invalid", !ok);
      return ok;
    };

    form.querySelectorAll(".field").forEach(function (f) {
      var input = f.querySelector("input, textarea, select");
      if (input) input.addEventListener("blur", function () { validate(f); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var allOk = true;
      form.querySelectorAll(".field").forEach(function (f) { if (!validate(f)) allOk = false; });
      if (!allOk) return;

      var data = new FormData(form);
      var subject = "Enquiry: " + (data.get("service") || "General") + " - " + data.get("name");
      var body =
        "Name: " + data.get("name") + "\n" +
        "Email: " + data.get("email") + "\n" +
        "Phone: " + (data.get("phone") || "-") + "\n" +
        "Service: " + (data.get("service") || "-") + "\n\n" +
        data.get("message");

      window.location.href = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (status) {
        status.textContent = "Your email app should now open with the message ready to send. If it does not, write to us directly at " + CONTACT_EMAIL + " or call 01-6200680.";
        status.classList.add("show");
      }
    });
  }

  // Footer year
  doc.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
