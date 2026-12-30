(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Reveal with stagger (80ms) for siblings */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal, .band__words'));
  document.querySelectorAll('.reveal').forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
    el.style.setProperty('--d', (sibs.indexOf(el) * 80) + 'ms');
  });
  function show(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    setTimeout(function () { el.style.removeProperty('--d'); }, 1400);
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { show(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { inView(el) ? show(el) : io.observe(el); });
  } else {
    items.forEach(show);
  }
  setTimeout(function () { items.forEach(show); }, 2500);

  /* Parallax on chapter 03 product (±30px) */
  var px = document.getElementById('parallax');
  var stickyCta = document.querySelector('.sticky-cta');
  var kits = document.getElementById('offer-options');
  var kitsVisible = false;
  var ticking = false;

  function onScroll() {
    if (px && !reduce) {
      var r = px.parentElement.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
        px.style.transform = 'translate3d(0,' + (Math.max(-1, Math.min(1, p)) * 30).toFixed(1) + 'px,0)';
      }
    }
    if (stickyCta) {
      var doc = document.documentElement;
      var progress = window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight);
      var visible = progress > 0.4 && !kitsVisible; stickyCta.classList.toggle('show', visible); stickyCta.setAttribute('aria-hidden', String(!visible)); stickyCta.setAttribute('tabindex', visible ? '0' : '-1');
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  if (kits && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      kitsVisible = e[0].isIntersecting;
      onScroll();
    }, { threshold: 0.05 }).observe(kits);
  }
  onScroll();
})();

// Keep all presentation content accessible after reveal animations.
setTimeout(function(){document.querySelectorAll('.reveal,[data-reveal]').forEach(function(e){e.classList.add('is-in','in-view','visible');});},2500);

// Keyboard-friendly skip control without fragment navigation.
document.querySelector('[data-skip-content]').addEventListener('click',function(){var main=document.getElementById('main');main.focus({preventScroll:true});main.scrollIntoView({behavior:'auto'});});
