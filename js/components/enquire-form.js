/* =========================================================
   enquire-form.js — hero "Enquire Now" form handling
   The submit button mirrors the header "Register Now" animation:
   on submit the arrow straightens and the label fills blue
   (.is-active), then reverts after the thank-you confirmation.
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var form = document.querySelector('.enquire');
    if (!form) return;
    var btn = document.getElementById('submitBtn');
    var label = form.querySelector('.btn-split__label');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn) btn.classList.add('is-active');           // straighten arrow + fill blue
      form.reset();
      if (label) {
        var original = label.textContent;
        label.textContent = 'THANK YOU!';
        setTimeout(function () {
          label.textContent = original;
          if (btn) btn.classList.remove('is-active');
        }, 2000);
      }
    });
  });
})();
