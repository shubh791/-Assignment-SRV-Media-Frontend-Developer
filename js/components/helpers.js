/* =========================================================
   helpers.js — shared namespace, module registry, utilities
   Loaded first; every component registers itself via PSE.register()
   ========================================================= */
(function () {
  'use strict';
  var PSE = window.PSE = window.PSE || {};

  // honor reduced-motion preference globally
  PSE.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // module registry — main.js runs these on DOMContentLoaded
  PSE.modules = [];
  PSE.register = function (fn) { PSE.modules.push(fn); };

  /* Lightweight swipe / pointer-drag helper.
     onSwipe(dir) is called with +1 (left swipe / next) or -1 (right swipe / prev). */
  PSE.addSwipe = function (el, onSwipe) {
    if (!el) return;
    var startX = null;
    el.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    el.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX; startX = null;
      if (dx < -40) onSwipe(1);
      else if (dx > 40) onSwipe(-1);
    });
    el.addEventListener('pointercancel', function () { startX = null; });
  };
})();
