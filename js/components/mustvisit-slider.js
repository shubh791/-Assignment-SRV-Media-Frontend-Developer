/* =========================================================
   mustvisit-slider.js — exhibition highlights carousel
   Arrows + autoplay + pause on hover/focus + swipe. Number of
   visible cards is computed from the viewport width, so it scales.
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var track = document.getElementById('mvTrack');
    var viewport = document.getElementById('mvViewport');
    var prev = document.getElementById('mvPrev');
    var next = document.getElementById('mvNext');
    var status = document.getElementById('mvStatus');
    if (!track) return;

    var CARD_STEP = 324; // 300px card + 24px gap
    var count = track.children.length;
    var index = 0;
    var paused = false;

    function visible() { return viewport ? Math.max(1, Math.floor(viewport.clientWidth / CARD_STEP)) : 1; }
    function max() { return Math.max(0, count - visible()); }
    function apply() {
      index = Math.min(index, max());
      track.style.transform = 'translateX(' + (-index * CARD_STEP) + 'px)';
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= max();
      if (status) status.textContent = 'Showing highlight ' + (index + 1) + ' of ' + count;
    }
    function go(i) { index = Math.max(0, Math.min(max(), i)); apply(); }

    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });

    if (viewport) {
      ['mouseenter', 'focusin'].forEach(function (e) { viewport.addEventListener(e, function () { paused = true; }); });
      ['mouseleave', 'focusout'].forEach(function (e) { viewport.addEventListener(e, function () { paused = false; }); });
    }
    window.PSE.addSwipe(viewport, function (dir) { go(index + dir); });

    if (count && !window.PSE.prefersReduced) {
      setInterval(function () {
        if (paused) return;
        index = (index >= max()) ? 0 : index + 1;
        apply();
      }, 3400);
    }

    window.addEventListener('resize', apply);
    apply();
  });
})();
