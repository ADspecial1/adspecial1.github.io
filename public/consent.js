// GA4 with Consent Mode v2 + a small cookie banner. Shared by the React homepage and the static pages.
// Until the visitor accepts, GA4 runs cookieless (anonymous pings only). The choice is kept in localStorage.
(function () {
  var GA_ID = 'G-NMT1DKN8EY';
  var KEY = 'ad-consent'; // 'granted' | 'denied'

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: treat as no choice */ }

  gtag('consent', 'default', {
    analytics_storage: saved === 'granted' ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('config', GA_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function choose(value) {
    try { localStorage.setItem(KEY, value); if (value === 'denied') localStorage.removeItem('ad-vid'); } catch (e) { /* ignore */ }
    gtag('consent', 'update', { analytics_storage: value });
    var b = document.getElementById('ad-consent');
    if (b) b.remove();
  }

  function showBanner() {
    if (document.getElementById('ad-consent')) return;
    var b = document.createElement('div');
    b.id = 'ad-consent';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML =
      '<p>I use cookies to understand which pages help visitors. No ads, nothing sold. ' +
      '<a href="/privacy/">Privacy</a></p>' +
      '<div><button type="button" data-v="denied">Decline</button>' +
      '<button type="button" data-v="granted">Accept</button></div>';
    var css = document.createElement('style');
    css.textContent =
      '#ad-consent{position:fixed;z-index:2147483000;left:16px;right:16px;bottom:16px;margin:auto;max-width:560px;display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;justify-content:space-between;padding:16px 18px;border-radius:18px;background:#111;border:1px solid #2a2a2a;color:#f0ede6;font:15px/1.5 Outfit,system-ui,sans-serif;box-shadow:0 18px 40px rgba(0,0,0,.5)}' +
      '#ad-consent p{margin:0;flex:1 1 260px;color:rgba(240,237,230,.8)}#ad-consent a{color:#f0ede6;text-decoration-color:#FF7F3E}' +
      '#ad-consent div{display:flex;gap:10px}' +
      '#ad-consent button{min-height:44px;padding:0 18px;border-radius:999px;font:500 15px Outfit,system-ui,sans-serif;cursor:pointer;border:1px solid #3a3a3a;background:transparent;color:#f0ede6}' +
      '#ad-consent button[data-v=granted]{background:#FF7F3E;border-color:#FF7F3E;color:#000}' +
      '#ad-consent button:focus-visible{outline:2px solid #FF7F3E;outline-offset:2px}';
    b.appendChild(css);
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (v) choose(v);
    });
    document.body.appendChild(b);
  }
  window.openConsent = showBanner; // "Cookie settings" links call this

  // Count email / consultation clicks as leads in GA4.
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/mail\.google\.com|^mailto:/.test(href)) gtag('event', 'generate_lead', { method: 'email', link_text: (a.textContent || '').trim().slice(0, 60) });
    else if (/^\/consultation\/?$/.test(href)) gtag('event', 'select_content', { content_type: 'consultation_link' });
  });

  // First-party visit log (own AWS). No IP, no name/email/phone. Visitor id only after consent.
  var API = 'https://nuq6j1g5md.execute-api.ap-south-1.amazonaws.com';
  window.AD_API = API;
  function visitorId() {
    try {
      if (localStorage.getItem(KEY) !== 'granted') return undefined;
      var v = localStorage.getItem('ad-vid');
      if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('ad-vid', v); }
      return v;
    } catch (e) { return undefined; }
  }
  window.adVisitorId = visitorId;
  function track() {
    if (/^localhost$|^127\./.test(location.hostname) && !/[?&]track=1/.test(location.search)) return;
    var ua = navigator.userAgent, q = new URLSearchParams(location.search);
    var os = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : 'Other';
    var br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
    var dev = /iPad|Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua)) ? 'tablet' : /Mobi|iPhone|Android/.test(ua) ? 'mobile' : 'desktop';
    var data = {
      p: location.pathname + location.hash, ref: document.referrer, title: document.title,
      tz: (Intl.DateTimeFormat().resolvedOptions() || {}).timeZone, lang: navigator.language,
      sw: screen.width, sh: screen.height, dev: dev, os: os, br: br,
      src: q.get('utm_source') || undefined, med: q.get('utm_medium') || undefined, cmp: q.get('utm_campaign') || undefined,
      vid: visitorId(), consent: localStorage.getItem(KEY) || 'none',
    };
    function send() { try { navigator.sendBeacon(API + '/t', JSON.stringify(data)); } catch (e) { /* ignore */ } }
    var uad = navigator.userAgentData;
    if (uad && uad.getHighEntropyValues) {
      uad.getHighEntropyValues(['model', 'platformVersion']).then(function (h) { data.model = h.model || undefined; data.osv = h.platformVersion; send(); }, send);
    } else send();
  }
  try { track(); } catch (e) { /* never break the page */ }

  // Lead forms (any page): POST to own API.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.matches || !f.matches('form.lead')) return;
    e.preventDefault();
    var msg = f.querySelector('.msg'), btn = f.querySelector('button');
    if (!f.reportValidity()) return;
    var d = Object.fromEntries(new FormData(f));
    d.consent = f.consent.checked; d.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; d.page = location.pathname; d.vid = visitorId();
    btn.disabled = true; msg.textContent = 'Sending...';
    fetch(API + '/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Something went wrong.'); }); })
      .then(function () { f.reset(); msg.textContent = 'Thanks! I will reply within 24 hours.'; gtag('event', 'generate_lead', { method: 'form' }); },
            function (err) { msg.textContent = err.message + ' You can also email ashwindubey496@gmail.com.'; })
      .then(function () { btn.disabled = false; });
  });

  // WhatsApp button (every page except the dashboard). Clicks are logged as leads in GA4 and the own visit log.
  var WA = 'https://wa.me/919326239179?text=' + encodeURIComponent('Hi Aswani, I found your website and need help with ');
  function waButton() {
    if (document.getElementById('ad-wa')) return;
    var a = document.createElement('a');
    a.id = 'ad-wa'; a.href = WA; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'Chat on WhatsApp');
    a.innerHTML = '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.8c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.8 10.8 0 1 1 16 26.8zm5.9-8.1c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.1 1.1-1.1 2.7 1.2 3.2 1.3 3.4c.2.2 2.3 3.5 5.6 4.9 2.1.9 2.9 1 4 .8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5c-.1-.2-.3-.2-.6-.4z"/></svg><span>Chat on WhatsApp</span>';
    var css = document.createElement('style');
    css.textContent = '#ad-wa{position:fixed;right:20px;bottom:20px;z-index:2147482000;display:flex;align-items:center;gap:8px;padding:12px 18px 12px 14px;border-radius:999px;background:#25D366;color:#062d17;font:500 15px Outfit,system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 28px rgba(0,0,0,.45);transition:transform .2s}#ad-wa:hover{transform:translateY(-2px)}#ad-wa:focus-visible{outline:2px solid #fff;outline-offset:3px}@media(max-width:760px){#ad-wa{padding:14px;right:16px;bottom:16px}#ad-wa span{display:none}}';
    document.head.appendChild(css);
    document.body.appendChild(a);
  }
  if (document.body) waButton(); else document.addEventListener('DOMContentLoaded', waButton);
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (!a) return;
    gtag('event', 'generate_lead', { method: 'whatsapp' });
    try { navigator.sendBeacon(API + '/t', JSON.stringify({ ev: 'whatsapp', p: location.pathname, vid: visitorId(), tz: Intl.DateTimeFormat().resolvedOptions().timeZone })); } catch (err) { /* ignore */ }
  });

  if (!saved) {
    if (document.body) showBanner();
    else document.addEventListener('DOMContentLoaded', showBanner);
  }
})();
