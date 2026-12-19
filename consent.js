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

  if (!saved) {
    if (document.body) showBanner();
    else document.addEventListener('DOMContentLoaded', showBanner);
  }
})();
