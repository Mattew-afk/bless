document.addEventListener("DOMContentLoaded", function () {
  /* 1. Мобильное меню */
  var burger = document.getElementById("burger");
  var nav = document.getElementById("nav");

  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      nav.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", false);
    });
  });

  /* 2. Тень у шапки при скролле */
  var header = document.getElementById("header");

  function onScroll() {
    header.classList.toggle("is-stuck", window.scrollY > 10);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* 3. Частые вопросы */
  var faqItems = document.querySelectorAll(".faq__item");

  faqItems.forEach(function (item) {
    var button = item.querySelector(".faq__q");
    var answer = item.querySelector(".faq__a");

    button.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");

      faqItems.forEach(function (other) {
        other.classList.remove("is-open");
        other.querySelector(".faq__a").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("is-open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* 4. Переключение отзывов */
  var track = document.getElementById("reviewsTrack");
  var prevBtn = document.getElementById("revPrev");
  var nextBtn = document.getElementById("revNext");

  function getScrollStep() {
    var card = track.querySelector(".review");
    return card ? card.offsetWidth + 20 : 350;
  }

  prevBtn.addEventListener("click", function () {
    track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", function () {
    track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
  });

  /* 5. Плавное появление элементов */
  var revealTargets = document.querySelectorAll(
    ".hair-card, .about__media, .about__text, .gallery__item, .review, .faq__item",
  );

  revealTargets.forEach(function (el) {
    el.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* 6. Подсветка активного пункта меню */
  var sections = document.querySelectorAll("section[id]");
  var navLinks = nav.querySelectorAll('a[href^="#"]');

  function updateNav() {
    var current = "";
    sections.forEach(function (sec) {
      if (window.scrollY >= sec.offsetTop - 140) {
        current = sec.getAttribute("id");
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle(
        "is-active",
        link.getAttribute("href") === "#" + current,
      );
    });
  }

  window.addEventListener("scroll", updateNav, { passive: true });
  updateNav();

  /* 7. Закрытие меню по клику вне него */
  document.addEventListener("click", function (e) {
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      nav.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", false);
    }
  });

  /* 8. Закрытие меню клавишей Escape */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      nav.classList.remove("is-open");
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", false);
    }
  });

  /* 9. Текущий год в подвале */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
