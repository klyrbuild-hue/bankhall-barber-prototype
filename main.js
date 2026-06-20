/* =========================================
   Bankhall Barber Shop — main.js
   ========================================= */

(function () {
  'use strict';

  /* ----- Hamburger Toggle ----- */
  const hamburger = document.querySelector('.nav__hamburger');
  const navLinks  = document.querySelector('.nav__links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close on link click (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* ----- Active Nav Link (by filename) ----- */
  (function setActiveNav() {
    var path     = window.location.pathname;
    var filename = path.split('/').pop() || 'index.html';

    // Normalise: empty or trailing slash → index.html
    if (filename === '' || filename === '/') filename = 'index.html';

    document.querySelectorAll('.nav__links a').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var linkFile = href.split('/').pop() || 'index.html';
      if (linkFile === filename) {
        link.classList.add('active');
      }
    });
  })();

  /* ----- Scroll-based Nav Border / Shadow ----- */
  (function initNavScroll() {
    var nav = document.querySelector('.nav');
    if (!nav) return;

    function onScroll() {
      if (window.scrollY > 20) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on load
  })();

  /* ----- IntersectionObserver Fade-in ----- */
  (function initFadeIn() {
    var items = document.querySelectorAll('.fade-in');
    if (!items.length) return;

    // Fallback for browsers without IntersectionObserver
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Stagger siblings slightly by their index
          var siblings = Array.from(entry.target.parentElement.children);
          var idx = siblings.indexOf(entry.target);
          entry.target.style.transitionDelay = (idx * 0.08) + 's';
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    items.forEach(function (el) { observer.observe(el); });
  })();

  /* ----- Contact Form Submit ----- */
  (function initContactForm() {
    var form    = document.querySelector('#contact-form');
    var success = document.querySelector('#form-success');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic client-side validation
      var name    = form.querySelector('#name');
      var email   = form.querySelector('#email');
      var message = form.querySelector('#message');

      if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
        // Simple shake animation
        form.style.animation = 'none';
        void form.offsetWidth; // reflow
        return;
      }

      // Show success banner
      form.style.display = 'none';
      success.classList.add('show');

      // Scroll success into view
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  })();

})();
