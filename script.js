// Mkpokunam Limited: menu, enquiry form (stays on this site), hCaptcha, scroll reveal
(function () {
  document.documentElement.classList.add('js');

  // ---- Mobile menu ----
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Enquiry form ----
  var form = document.getElementById('enquiry-form');
  var statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    var captchaBox = form.querySelector('.h-captcha');
    var siteKey = captchaBox ? captchaBox.getAttribute('data-sitekey') : '';
    
    // SAFE EVALUATION: Ensure captchaReady evaluates to true for real production keys
    var captchaReady = !!siteKey && siteKey.indexOf('YOUR_') !== 0;
    var captchaLoaded = false;

    // Load hCaptcha only when the visitor starts filling in the form.
    function loadCaptcha() {
      if (captchaLoaded || !captchaReady) return;
      captchaLoaded = true;
      var s = document.createElement('script');
      s.src = 'https://hcaptcha.com';
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }
    form.addEventListener('focusin', loadCaptcha);

    function say(msg, isError) {
      statusEl.textContent = msg;
      statusEl.classList.toggle('error', !!isError);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      say('');

      // FIXED: Use the window hcaptcha library context instead of searching for hidden elements
      if (captchaReady) {
        if (window.hcaptcha) {
          var tokenValue = window.hcaptcha.getResponse();
          if (!tokenValue) {
            say('Please complete the check above to show you are a person.', true);
            return;
          }
        } else {
          say('Security check is still loading. Please wait a moment and try again.', true);
          return;
        }
      }

      var submit = form.querySelector('.btn-submit');
      var label = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Sending...';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            if (window.hcaptcha) { try { window.hcaptcha.reset(); } catch (err) {} }
            say('Thank you. We have received your enquiry and will reply to your business email shortly.');
          } else {
            return r.json().then(function (d) {
              var m = d && d.errors ? d.errors.map(function (x) { return x.message; }).join(', ') : '';
              say('We could not send your enquiry. ' + (m ? m + ' ' : '') + 'Please check the form or email info@mkpokunam.com.', true);
            }).catch(function () {
              say('We could not send your enquiry. Please email info@mkpokunam.com.', true);
            });
          }
        })
        .catch(function () {
          say('Network problem. Please try again, or email info@mkpokunam.com.', true);
        })
        .then(function () {
          submit.disabled = false;
          submit.textContent = label;
        });
    });
  }

  // ---- Scroll reveal ----
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
