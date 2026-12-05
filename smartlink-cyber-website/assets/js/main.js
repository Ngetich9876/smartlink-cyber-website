/* Smartlink Cyber & Photostudio — site script (no dependencies).
   Security notes:
   - User input is never written into the page with innerHTML; only textContent is used.
   - Form data is never stored (no localStorage, cookies or network requests). It is only
     URL-encoded into a WhatsApp or mailto link that the visitor reviews and sends themselves. */
(function () {
  'use strict';

  var BUSINESS_WHATSAPP = '254721930536';
  var BUSINESS_EMAIL = 'ngejosphat@gmail.com';

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.hidden = false;
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Floating contact buttons: hide while the hero (which has the same buttons) is on screen ---------- */
  var quick = document.querySelector('.quick-contact');
  var hero = document.querySelector('.hero');
  if (quick && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      var heroVisible = entries[0].isIntersecting;
      quick.classList.toggle('is-hidden', heroVisible);
      quick.querySelectorAll('a').forEach(function (a) {
        if (heroVisible) a.setAttribute('tabindex', '-1'); else a.removeAttribute('tabindex');
      });
    }, { threshold: 0.25 }).observe(hero);
  }

  /* ---------- Service request form ---------- */
  var form = document.getElementById('request-form');
  if (!form) return;

  var loadedAt = Date.now();
  var status = document.getElementById('form-status');
  var counter = document.getElementById('f-count');
  var fields = {
    name: document.getElementById('f-name'),
    phone: document.getElementById('f-phone'),
    service: document.getElementById('f-service'),
    message: document.getElementById('f-message'),
    honeypot: document.getElementById('f-website')
  };

  // Remove control characters and collapse whitespace. Output is only ever URL-encoded,
  // never inserted as HTML, so this is defence-in-depth rather than the primary control.
  function clean(value, keepNewlines) {
    var v = String(value || '').normalize('NFC');
    v = v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, '');
    v = keepNewlines ? v.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n') : v.replace(/\s+/g, ' ');
    return v.trim();
  }

  var SECRET_PATTERN = /\b(pass ?word|passcode|pwd|pin ?(no|number|code)?|otp|cvv|mpesa pin)\b\s*[:=\-]?\s*\S+/i;
  var NAME_PATTERN = /^[\p{L}\p{M}' .\-]{2,60}$/u;
  var PHONE_PATTERN = /^(?:\+?254|0)(?:7|1)\d{8}$/;

  function setError(input, message) {
    var err = document.getElementById(input.id + '-err');
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (err) err.textContent = message || '';
    return !message;
  }

  function validate() {
    var ok = true;
    var name = clean(fields.name.value);
    var phone = clean(fields.phone.value).replace(/[\s\-()]/g, '');
    var message = clean(fields.message.value, true);

    if (!name) ok = setError(fields.name, 'Please enter your name.') && ok;
    else if (!NAME_PATTERN.test(name)) ok = setError(fields.name, 'Please use letters only (2–60 characters).') && ok;
    else setError(fields.name, '');

    if (phone && !PHONE_PATTERN.test(phone)) ok = setError(fields.phone, 'Please enter a valid Kenyan number, for example 0712 345 678.') && ok;
    else setError(fields.phone, '');

    if (!fields.service.value) ok = setError(fields.service, 'Please choose a service.') && ok;
    else setError(fields.service, '');

    if (message.length < 10) ok = setError(fields.message, 'Please describe what you need (at least 10 characters).') && ok;
    else if (message.length > 600) ok = setError(fields.message, 'Please keep your message under 600 characters.') && ok;
    else if (SECRET_PATTERN.test(message)) ok = setError(fields.message, 'It looks like your message contains a password or PIN. Please remove it. Never share passwords with anyone.') && ok;
    else setError(fields.message, '');

    return { ok: ok, name: name, phone: phone, service: fields.service.value, message: message };
  }

  fields.message.addEventListener('input', function () {
    counter.textContent = String(fields.message.value.length);
  });

  // Re-check a field while the user corrects it (not on blur: removing an error message on blur
  // shifts the layout mid-click and can make the submit button miss the click).
  ['name', 'phone', 'service', 'message'].forEach(function (key) {
    var evt = key === 'service' ? 'change' : 'input';
    fields[key].addEventListener(evt, function () {
      if (fields[key].getAttribute('aria-invalid') === 'true') validate();
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.className = 'form-status';
    status.textContent = '';

    // Spam traps: a filled honeypot or an instant submission is silently ignored.
    if (fields.honeypot.value || Date.now() - loadedAt < 2500) {
      status.className = 'form-status ok';
      status.textContent = 'Thank you.';
      return;
    }

    var data = validate();
    if (!data.ok) {
      status.className = 'form-status err';
      status.textContent = 'Please fix the highlighted fields.';
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var lines = [
      'Hello Smartlink Cyber & Photostudio,',
      '',
      'Service: ' + data.service,
      'Name: ' + data.name
    ];
    if (data.phone) lines.push('Phone: ' + data.phone);
    lines.push('', data.message);
    var text = lines.join('\n');

    var via = form.querySelector('input[name="via"]:checked');
    var url;
    if (via && via.value === 'email') {
      url = 'mailto:' + BUSINESS_EMAIL +
        '?subject=' + encodeURIComponent('Service request: ' + data.service) +
        '&body=' + encodeURIComponent(text);
    } else {
      url = 'https://wa.me/' + BUSINESS_WHATSAPP + '?text=' + encodeURIComponent(text);
    }

    status.className = 'form-status ok';
    status.textContent = 'Opening ' + (via && via.value === 'email' ? 'your email app' : 'WhatsApp') + '. Review your message there and press send.';
    window.location.href = url;
  });
})();
