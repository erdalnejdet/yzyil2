(function () {
  var header = document.getElementById("header");
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");

  function onScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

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
      var kvkk = form.querySelector('[name="kvkk"]');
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
      if (!kvkk.checked) {
        valid = false;
        form.querySelector('[data-error-for="kvkk"]').textContent = "Devam etmek için onayı işaretleyin.";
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
