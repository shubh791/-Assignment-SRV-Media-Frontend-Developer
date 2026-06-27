/* =========================================================
   sticky-header.js — adds .is-scrolled shadow once the page
   scrolls past the header's own height. Uses passive listener
   for scroll-jank-free performance on iOS/Android.
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var header = document.querySelector('.header');
    if (!header) return;
    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > header.offsetHeight);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  });
})();
