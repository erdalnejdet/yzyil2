(function () {
  var header = document.getElementById("header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  var revealGroups = [
    ".hero__intro",
    ".portrait",
    ".hero__rest",
    ".section__intro",
    ".gallery figure",
    ".topics li",
    ".steps li",
    ".scene__card",
    ".doctor__text",
    ".note",
    ".after > div",
    ".after li",
    ".faq details",
    ".contact__info",
    ".sheet",
    ".footer__top"
  ];
  revealGroups.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el, index) {
      el.classList.add("reveal");
      el.style.setProperty("--d", index * 80 + "ms");
    });
  });

  var motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (motionOk && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) {
      io.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  toggle.addEventListener("click", function () {
    var open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      header.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Menüyü aç");
    }
  });

  function phoneOk(value) {
    var digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 13;
  }

  document.querySelectorAll(".lead-form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = form.querySelector('[name="name"]');
      var phone = form.querySelector('[name="phone"]');
      var website = form.querySelector('[name="website"]');
      var valid = true;

      form.querySelectorAll(".field").forEach(function (field) {
        field.classList.remove("has-error");
      });
      form.querySelectorAll(".field__error").forEach(function (el) {
        el.textContent = "";
      });

      if (!name.value.trim() || name.value.trim().length < 3) {
        valid = false;
        name.closest(".field").classList.add("has-error");
        form.querySelector('[data-error-for="name"]').textContent = "Ad soyad girin.";
      }
      if (!phoneOk(phone.value)) {
        valid = false;
        phone.closest(".field").classList.add("has-error");
        form.querySelector('[data-error-for="phone"]').textContent = "Geçerli bir telefon numarası girin.";
      }
      if (website && website.value.trim()) return;
      if (!valid) return;

      var button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.classList.add("is-loading");
      window.setTimeout(function () {
        form.querySelector(".form-fields").hidden = true;
        form.querySelector(".form-card__sub").hidden = true;
        var title = form.querySelector(".form-card__title");
        if (title) title.hidden = true;
        form.querySelector(".form-success").hidden = false;
      }, 500);
    });
  });
})();
