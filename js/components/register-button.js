/* =========================================================
   register-button.js — header "Register Now" toggle animation
   Click: arrow straightens to → and label fills blue. Click again reverts.
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var btn = document.getElementById('registerBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var active = btn.classList.toggle('is-active');
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  });
})();
