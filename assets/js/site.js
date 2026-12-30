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
  /* Home page only from here on: the call request form. */
  var form = $('lead');
  if (!form) return;
  var started = Date.now(),
    go = $('lead-go'),
    msg = $('lead-msg'),
    checks = {
      name: function (v) {
        return v.length > 1;
      },
      email: function (v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      },
      phone: function (v) {
        var d = v.replace(/\D/g, '').length;
        return !v || (/^[0-9+().\-\s]+$/.test(v) && d > 6 && d < 16);
      },
    };
  function val(n) {
    return form.elements[n].value.trim();
  }
  function check(n) {
    var ok = checks[n](val(n));
    $('e-' + n).hidden = ok;
    form.elements[n].setAttribute('aria-invalid', !ok);
    return ok;
  }
  Object.keys(checks).forEach(function (n) {
    form.elements[n].addEventListener('input', function () {
      if (!$('e-' + n).hidden) check(n);
    });
  });
  function say(text, bad) {
    msg.textContent = text;
    msg.classList.toggle('bad', !!bad);
  }
  function failed() {
    say('Your request was not sent. Please email it to us instead: ', true);
    var a = document.createElement('a');
    a.href =
      'mailto:help@voxflow.agency?subject=' +
      encodeURIComponent('Free 20-minute call') +
      '&body=' +
      encodeURIComponent(
        'Name: ' + val('name') + '\nPhone: ' + val('phone') + '\nBusiness: ' + val('business') + '\n\n' + val('task')
      );
    a.textContent = 'help@voxflow.agency';
    msg.appendChild(a);
    msg.focus();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (go.disabled) return;
    var bad = Object.keys(checks).filter(function (n) {
      return !check(n);
    });
    if (bad.length) {
      form.elements[bad[0]].focus();
      return;
    }
    go.disabled = true;
    say('Sending…');
    fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: val('name'),
        email: val('email'),
        phone: val('phone'),
        business: val('business'),
        task: val('task'),
        website: val('website'),
        elapsed: Date.now() - started,
      }),
    })
      .then(function (r) {
        return r.json().then(function (d) {
          if (!r.ok || !d.ok) throw new Error(d.error);
        });
      })
      .then(function () {
        window.va('event', { name: 'Call form sent' });
        form.reset();
        say('Thank you. Your request was sent. Fahad will reply by email to set a time.');
        msg.focus();
      })
      .catch(failed)
      .then(function () {
        go.disabled = false;
      });
  });
})();
