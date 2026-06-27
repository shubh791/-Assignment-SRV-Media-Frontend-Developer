/* =========================================================
   hero-slider.js — Hero gallery as a DUAL-AXIS slider
   • Auto-play that rotates photos through the collage cells,
     alternating the slide-in axis (horizontal ↔ vertical).
   • Swipe (pointer drag) to advance / rewind.
   • Pause on hover / focus.
   • Accessible: prev/next buttons + aria-live status.
   • Honors prefers-reduced-motion (no auto-play, no transform).
   ========================================================= */
(function () {
  'use strict';
  window.PSE.register(function () {
    var gallery = document.getElementById('heroGallery');
    if (!gallery) return;

    var cells = [].slice.call(gallery.querySelectorAll('.hero__cell'));
    var imgs = cells.map(function (c) { return c.querySelector('img'); });
    // capture the original photo set, then extend the pool with more
    // photos so the slider reveals additional images as it rotates
    var photos = imgs.map(function (im) { return { src: im.getAttribute('src'), alt: im.getAttribute('alt') }; });
    photos = photos.concat([
      { src: 'assets/images/preschool-kids.png',           alt: 'Children at an early-learning centre' },
      { src: 'assets/images/cbse-day-school.png',          alt: 'CBSE school student' },
      { src: 'assets/images/heritage-new-age.png',         alt: 'Student in a science lab' },
      { src: 'assets/images/international-curriculum.png', alt: 'Student cycling on campus' },
      { src: 'assets/images/parents-consulting.png',       alt: 'Parents consulting at the exhibition' }
    ]);
    var total = photos.length;
    if (!total) return;

    var offset = 0;
    var axis = 'x';                 // toggles each advance -> dual axis
    var reduced = window.PSE.prefersReduced;
    var status = document.getElementById('heroStatus');
    var prev = document.getElementById('heroPrev');
    var next = document.getElementById('heroNext');

    function render(dir) {
      imgs.forEach(function (im, i) {
        var p = photos[((i + offset) % total + total) % total];
        if (reduced) { im.src = p.src; im.alt = p.alt; return; }
        // slide the new image in along the current axis
        var from = (axis === 'x' ? 'translateX(' : 'translateY(') + (dir * 26) + 'px)';
        im.style.transition = 'none';
        im.style.transform = from;
        im.style.opacity = '0';
        im.src = p.src;
        im.alt = p.alt;
        requestAnimationFrame(function () {
          im.style.transition = 'transform .5s ease, opacity .5s ease';
          im.style.transform = 'translate(0,0)';
          im.style.opacity = '1';
        });
      });
      if (status) status.textContent = 'Showing exhibition photo set ' +
        (((offset % total) + total) % total + 1) + ' of ' + total;
    }

    function advance(dir) {
      offset += dir;
      if (!reduced) axis = (axis === 'x') ? 'y' : 'x';   // alternate axis
      render(dir);
    }

    if (prev) prev.addEventListener('click', function () { advance(-1); });
    if (next) next.addEventListener('click', function () { advance(1); });
    window.PSE.addSwipe(gallery, function (dir) { advance(dir); });

    // auto-play with pause on hover / focus
    var paused = false;
    ['mouseenter', 'focusin'].forEach(function (e) { gallery.addEventListener(e, function () { paused = true; }); });
    ['mouseleave', 'focusout'].forEach(function (e) { gallery.addEventListener(e, function () { paused = false; }); });

    if (!reduced) {
      setInterval(function () { if (!paused) advance(1); }, 2800);
    }
  });
})();
