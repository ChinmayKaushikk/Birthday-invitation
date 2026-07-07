(function () {
  'use strict';

  // ---------- Staggered reveal ----------
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function showAll() {
    revealEls.forEach(function (el) {
      var delay = parseInt(el.getAttribute('data-reveal'), 10) || 0;
      setTimeout(function () {
        el.classList.add('is-visible');
      }, 120 + delay * 90);
    });
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    requestAnimationFrame(showAll);
  } else {
    document.addEventListener('DOMContentLoaded', showAll);
  }

  // ---------- Subtle parallax on pointer move (desktop only) ----------
  var card = document.getElementById('card');
  var supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (card && supportsHover && !reduceMotion) {
    var maxTilt = 3.5;

    document.addEventListener('mousemove', function (e) {
      var w = window.innerWidth;
      var h = window.innerHeight;
      var x = (e.clientX / w - 0.5) * 2;
      var y = (e.clientY / h - 0.5) * 2;

      var rotateY = (x * maxTilt).toFixed(2);
      var rotateX = (-y * maxTilt).toFixed(2);

      card.style.transform =
        'perspective(1200px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
    });

    document.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
  }

  // ---------- Countdown to the event ----------
  var eventDate = new Date('2026-07-12T15:00:00+05:30'); // 3PM IST, 12 July 2026

  var elDays = document.getElementById('cd-days');
  var elHours = document.getElementById('cd-hours');
  var elMins = document.getElementById('cd-mins');
  var elSecs = document.getElementById('cd-secs');
  var countdownWrap = document.getElementById('countdown');

  function pad(n) {
    return n < 10 ? '0' + n : '' + n;
  }

  function tick() {
    var now = new Date();
    var diff = eventDate.getTime() - now.getTime();

    if (diff <= 0) {
      if (countdownWrap) {
        countdownWrap.innerHTML =
          '<p style="font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:var(--red-deep);margin:0;">The celebration has begun!</p>';
      }
      return;
    }

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var mins = Math.floor((diff / (1000 * 60)) % 60);
    var secs = Math.floor((diff / 1000) % 60);

    if (elDays) elDays.textContent = pad(days);
    if (elHours) elHours.textContent = pad(hours);
    if (elMins) elMins.textContent = pad(mins);
    if (elSecs) elSecs.textContent = pad(secs);
  }

  tick();
  setInterval(tick, 1000);
})();
