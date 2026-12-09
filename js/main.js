(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header turns solid on scroll ---------- */
  var header = document.getElementById('site-header');
  function updateHeader() {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  }
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  /* ---------- Offer countdown ---------- */
  var timer = document.getElementById('hero-timer');

  if (timer) {
    var deadline = new Date(timer.getAttribute('data-deadline')).getTime();
    var interval;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var tick = function () {
      var left = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      var values = {
        days: Math.floor(left / 86400),
        hours: Math.floor(left / 3600) % 24,
        minutes: Math.floor(left / 60) % 60,
        seconds: left % 60
      };
      Object.keys(values).forEach(function (unit) {
        timer.querySelector('[data-unit="' + unit + '"]').textContent = pad(values[unit]);
      });
      if (!left) {
        document.getElementById('timer-label').textContent = 'Offer ended';
        clearInterval(interval);
      }
    };
    interval = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
      header.classList.toggle('is-menu-open', isOpen);
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mainNav.classList.remove('is-open');
        header.classList.remove('is-menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  /* ---------- FAQ accordion (one open at a time) ---------- */
  var accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(function (item) {
    var trigger = item.querySelector('.accordion-trigger');

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');

      accordionItems.forEach(function (other) {
        other.classList.remove('is-open');
        other.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Floating WhatsApp button after hero ---------- */
  var floatingWhatsapp = document.getElementById('floating-whatsapp');
  var hero = document.getElementById('hero');

  if (floatingWhatsapp && hero) {
    var heroObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        floatingWhatsapp.classList.toggle('is-visible', !entry.isIntersecting);
      });
    }, { threshold: 0 });

    heroObserver.observe(hero);
  }

  /* ---------- Fade-up on scroll ---------- */
  var fadeEls = document.querySelectorAll('.fade-up');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    fadeEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var fadeObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    fadeEls.forEach(function (el) { fadeObserver.observe(el); });
  }
})();
