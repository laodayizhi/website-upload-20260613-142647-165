(function () {
  function ready(callback) {
    if (document.readyState !== "loading") {
      callback();
      return;
    }
    document.addEventListener("DOMContentLoaded", callback);
  }

  ready(function () {
    var menuButton = document.querySelector(".mobile-menu-button");
    var mobilePanel = document.querySelector(".mobile-panel");

    if (menuButton && mobilePanel) {
      menuButton.addEventListener("click", function () {
        var isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        mobilePanel.hidden = isOpen;
      });
    }

    var hero = document.querySelector("[data-hero]");

    if (hero) {
      var slides = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-slide]"));
      var dots = Array.prototype.slice.call(hero.querySelectorAll("[data-hero-dot]"));
      var prev = hero.querySelector("[data-hero-prev]");
      var next = hero.querySelector("[data-hero-next]");
      var active = 0;
      var timer = null;

      function show(index) {
        if (!slides.length) {
          return;
        }
        active = (index + slides.length) % slides.length;
        slides.forEach(function (slide, slideIndex) {
          slide.classList.toggle("is-active", slideIndex === active);
        });
        dots.forEach(function (dot, dotIndex) {
          dot.classList.toggle("is-active", dotIndex === active);
        });
      }

      function restart() {
        window.clearInterval(timer);
        timer = window.setInterval(function () {
          show(active + 1);
        }, 5200);
      }

      if (prev) {
        prev.addEventListener("click", function () {
          show(active - 1);
          restart();
        });
      }

      if (next) {
        next.addEventListener("click", function () {
          show(active + 1);
          restart();
        });
      }

      dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
          show(Number(dot.getAttribute("data-hero-dot")) || 0);
          restart();
        });
      });

      restart();
    }

    var localInput = document.querySelector("[data-local-filter]");
    var filterGrid = document.querySelector("[data-filter-grid]");

    if (localInput && filterGrid) {
      var items = Array.prototype.slice.call(filterGrid.querySelectorAll("[data-filter-item]"));

      localInput.addEventListener("input", function () {
        var value = localInput.value.trim().toLowerCase();
        items.forEach(function (item) {
          var haystack = (item.getAttribute("data-keywords") || "").toLowerCase();
          item.classList.toggle("is-hidden", value && haystack.indexOf(value) === -1);
        });
      });
    }
  });
})();
