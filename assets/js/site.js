(function () {
  var $ = function (i) {
      return document.getElementById(i);
    },
    all = function (s) {
      return [].slice.call(document.querySelectorAll(s));
    };
  var menu = $('menu'),
    nav = $('nav');
  function setMenu(o) {
    nav.classList.toggle('open', o);
    menu.setAttribute('aria-expanded', o);
    menu.textContent = o ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });
  all('.item').forEach(function (it) {
    var b = it.querySelector('button');
    it.classList.toggle('open', b.getAttribute('aria-expanded') === 'true');
    b.addEventListener('click', function () {
      b.setAttribute('aria-expanded', it.classList.toggle('open'));
    });
  });
  /* Click tracking: sends the data-track name only, never typed text. */
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-track]');
    if (a) window.va('event', { name: a.getAttribute('data-track') });
  });
  /* Home page only from here on. */
  var big = $('big');
  if (!big) return;
  var tabs = all('.picks button');
  function pick(p, focus) {
    big.dataset.on = p;
    tabs.forEach(function (t) {
      var on = t.dataset.p === p;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('say' + t.dataset.p).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      pick(t.dataset.p);
    });
    t.addEventListener('keydown', function (e) {
      var n = { ArrowRight: i + 1, ArrowLeft: i + 2, Home: 0, End: 2 }[e.key];
      if (n === undefined) return;
      e.preventDefault();
      pick(tabs[n % 3].dataset.p, true);
    });
  });
  all('#big g').forEach(function (g) {
    g.addEventListener('click', function () {
      pick(g.dataset.p);
    });
  });
})();
