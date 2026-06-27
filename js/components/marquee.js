/* =========================================================
   marquee.js — participating-school logo rows
   Builds two continuous rows (left + right flow). Logos duplicated
   so the CSS translateX(-50%) loop is seamless. Pause on hover/focus
   is handled in css/sections/schools.css.
   ========================================================= */
(function () {
  'use strict';

  // Single source of truth for participating schools
  var SCHOOLS = [
    { name: 'Harrow International School',     logo: 'assets/logos/harrow.png' },
    { name: 'Shrewsbury International School', logo: 'assets/logos/shrewsbury.png' },
    { name: "King's College India",           logo: 'assets/logos/kings-college.png' },
    { name: 'Woodstock School',               logo: 'assets/logos/woodstock.png' },
    { name: 'The Aga Khan Academy',           logo: 'assets/logos/aga-khan.png' },
    { name: 'The International School Bangalore', logo: 'assets/logos/tisb.png' },
    { name: 'GD Goenka World School',         logo: 'assets/logos/gd-goenka.png' },
    { name: 'The Blue Bells School',          logo: 'assets/logos/blue-bells.png' },
    { name: 'Satya School',                   logo: 'assets/logos/satya.png' }
  ];

  function buildRow(id) {
    var ul = document.getElementById(id);
    if (!ul) return;
    // duplicate the set so the track is 200% wide and loops seamlessly
    var doubled = SCHOOLS.concat(SCHOOLS);
    doubled.forEach(function (school, i) {
      var li = document.createElement('li');
      li.className = 'school-logo';
      var img = document.createElement('img');
      img.src = school.logo;
      img.loading = 'lazy';
      if (i < SCHOOLS.length) {
        li.setAttribute('role', 'listitem');
        li.setAttribute('tabindex', '0');
        li.setAttribute('aria-label', school.name);
        img.alt = school.name;
      } else {
        li.setAttribute('aria-hidden', 'true');
        img.alt = '';
      }
      li.appendChild(img);
      ul.appendChild(li);
    });
  }

  window.PSE.register(function () {
    buildRow('marqueeRow1');
    buildRow('marqueeRow2');
  });
})();
