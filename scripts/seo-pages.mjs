// Writes static, crawlable landing pages into dist/ after `vite build`, plus sitemap.xml.
// The React homepage is untouched; these pages link back to it and to each other.
import { mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://adspecial1.github.io';
const NAME = 'Aswani Dubey';
const EMAIL = 'ashwindubey496@gmail.com';
const MAIL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
const OUT = 'dist';
const TODAY = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD
const PUBLISHED = '2026-12-19'; // guides' first publish date; bump GUIDES_UPDATED when you edit them
const GUIDES_UPDATED = '2026-12-19';
const PRIVACY_UPDATED = '2026-12-19';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

import { SERVICES, PROJECTS, HIRE, GUIDES, CONSULT, REMOTE, ABOUT, HYNT } from './seo-content.mjs';

// ── Template ──────────────────────────────────────────────────────────────
const person = { '@type': 'Person', '@id': `${SITE}/#person`, name: NAME, alternateName: ['ADspecial1', 'Aswani'], url: `${SITE}/`, image: `${SITE}/og.jpg`, jobTitle: 'React Native & Full-Stack Developer', worksFor: { '@type': 'Organization', name: 'HYNT Solutions', url: 'https://hynt.co.in' }, address: { '@type': 'PostalAddress', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', addressCountry: 'IN' }, sameAs: ['https://www.linkedin.com/in/aswani-dubey-7170b7239/', 'https://github.com/ADspecial1'] };
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) });
const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const CONSULT_MAIL = `${MAIL}&su=${encodeURIComponent(CONSULT.emailSubject)}&body=${encodeURIComponent(CONSULT.emailBody)}`;
const nav = `<nav><a class="brand" href="/">${NAME}</a><div class="nl"><a href="/#services">Services</a><a href="/guides/">Guides</a><a href="/about/">About</a><a href="/${HIRE.slug}/">Hire me</a><a href="/#contact">Contact</a></div><a class="nav-btn" href="/consultation/">Free consultation</a></nav>`;
const footer = `<footer><div><b>Services</b>${SERVICES.map((s) => `<a href="/${s.slug}/">${esc(s.title)}</a>`).join('')}</div><div><b>Guides</b>${GUIDES.map((g) => `<a href="/guides/${g.slug}/">${esc(g.title)}</a>`).join('')}</div><div><b>Projects</b>${PROJECTS.map((p) => `<a href="/projects/${p.slug}/">${esc(p.title)}</a>`).join('')}</div><div><b>Work with me</b><a href="/#contact">Contact</a><a href="/about/">About Aswani Dubey</a><a href="/${HYNT.slug}/">My work on the HYNT app</a><a href="/consultation/">Free 30-minute consultation</a><a href="/${HIRE.slug}/">Hire in Mumbai</a><a href="/${REMOTE.slug}/">Remote: US, UK, EU, AU</a><a href="https://www.linkedin.com/in/aswani-dubey-7170b7239/">LinkedIn</a><a href="https://github.com/ADspecial1">GitHub</a><a href="/">Portfolio home</a><a href="/privacy/">Privacy</a><a href="#" onclick="openConsent();return false">Cookie settings</a></div></footer>`;
const cta = `<section class="cta"><h2>Talk it through for free</h2><p>Book a free 30-minute consultation about your app, bug or website. You leave with a clear next step and a written summary, whether or not we work together.</p><a class="btn" href="/consultation/">Book a free consultation</a><p class="small">Or email <a href="${MAIL}" rel="noopener">${EMAIL}</a></p></section>`;

function page({ path, title: full, desc, image = '/og.jpg', ld, body }) {
  const url = SITE + path;
  const title = fitTitle(full);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#080808">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<script src="/consent.js"></script>
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}${image}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/seo.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>
</head>
<body>
${nav}
<main>
${body}
</main>
${footer}
</body>
</html>
`;
}

// Google shows about 60 characters of a title: drop the name suffix when it would be cut off.
const fitTitle = (t) => (t.length <= 60 ? t : t.replace(` | ${NAME}`, ''));

const list = (items) => `<ul class="checks">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
const faqHtml = (faq) => `<section><h2>Questions clients ask</h2>${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
const guideLinks = (gs) => (gs.length ? `<section><h2>Guides on this topic</h2><ul class="links">${gs.map((g) => `<li><a href="/guides/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ul></section>` : '');
const pills = (tags) => `<div class="pills">${tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;

const pages = [];

for (const s of SERVICES) {
  const path = `/${s.slug}/`;
  const related = PROJECTS.filter((p) => p.service === s.slug);
  pages.push({
    path,
    title: `${s.title} | ${NAME}`,
    desc: s.desc,
    ld: [
      { '@type': 'Service', name: s.title, description: s.desc, provider: person, areaServed: ['IN', 'GB', 'US', 'AU'], url: SITE + path },
      faqLd(s.faq),
      crumbs([['Home', '/'], [s.title, path]]),
    ],
    body: `<header class="hero"><p class="eyebrow">Service</p><h1>${esc(s.h1)}</h1><p class="lede">${esc(s.desc)}</p><a class="btn" href="${MAIL}" rel="noopener">Get a fixed quote</a></header>
<section><p>${esc(s.intro)}</p></section>
<section><h2>What's included</h2>${list(s.includes)}</section>
<section><h2>Work I have done</h2>${list(s.proof)}${related.length ? `<div class="cards">${related.map((p) => `<a class="card" href="/projects/${p.slug}/"><img src="${p.image}" alt="${esc(p.title)} screenshot" loading="lazy" width="640" height="360"><b>${esc(p.title)}</b><span>${esc(p.desc)}</span></a>`).join('')}</div>` : ''}</section>
${guideLinks(GUIDES.filter((g) => g.service === s.slug))}
${faqHtml(s.faq)}
${cta}`,
  });
}

for (const p of PROJECTS) {
  const path = `/projects/${p.slug}/`;
  const svc = SERVICES.find((s) => s.slug === p.service);
  pages.push({
    path,
    title: `${p.title} | Project by ${NAME}`,
    desc: p.desc,
    image: p.image,
    ld: [
      { '@type': 'CreativeWork', name: p.title, description: p.desc, image: SITE + p.image, creator: person, keywords: p.tags.join(', '), url: SITE + path },
      crumbs([['Home', '/'], [p.title, path]]),
    ],
    body: `<header class="hero"><p class="eyebrow">Project</p><h1>${esc(p.title)}</h1><p class="lede">${esc(p.desc)}</p>${pills(p.tags)}</header>
<figure><img src="${p.image}" alt="${esc(p.title)} screenshot" width="1280" height="720"></figure>
<section>${p.body.map((t) => `<p>${esc(t)}</p>`).join('')}</section>
<section><h2>Need something like this?</h2><p>This is the kind of work I do under <a href="/${svc.slug}/">${esc(svc.title)}</a>.</p></section>
${cta}`,
  });
}

pages.push({
  path: `/${HIRE.slug}/`,
  title: `${HIRE.title} | ${NAME}`,
  desc: HIRE.desc,
  ld: [
    { '@type': 'ProfessionalService', name: `${NAME}, React Native Developer`, description: HIRE.desc, url: `${SITE}/${HIRE.slug}/`, image: `${SITE}/og.jpg`, founder: person, address: person.address, areaServed: ['Mumbai', 'IN', 'GB', 'US', 'AU'] },
    crumbs([['Home', '/'], [HIRE.title, `/${HIRE.slug}/`]]),
  ],
  body: `<header class="hero"><p class="eyebrow">Mumbai · Remote worldwide</p><h1>${esc(HIRE.h1)}</h1><p class="lede">${esc(HIRE.desc)}</p><a class="btn" href="${MAIL}" rel="noopener">Tell me about your project</a></header>
<section><p>${esc(HIRE.intro)}</p></section>
<section><h2>What I can take on</h2><div class="cards">${SERVICES.map((s) => `<a class="card" href="/${s.slug}/"><b>${esc(s.title)}</b><span>${esc(s.desc)}</span></a>`).join('')}</div></section>
<section><h2>Experience</h2>${list(['React Native Developer at HYNT Solutions: chat, calling, push notifications, crash fixes and an AWS analytics pipeline', 'React Native Developer at Converge Digital: features and performance work on client apps', 'React Native Developer at Sencilla: real-time WebSocket chat and event features'])}</section>
${cta}`,
});

pages.push({
  path: `/${CONSULT.slug}/`,
  title: `${CONSULT.title} | ${NAME}`,
  desc: CONSULT.desc,
  ld: [
    { '@type': 'Service', name: CONSULT.title, description: CONSULT.desc, provider: person, url: `${SITE}/${CONSULT.slug}/`, areaServed: 'Worldwide', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: '30-minute video or phone call' } },
    faqLd(CONSULT.faq),
    crumbs([['Home', '/'], [CONSULT.title, `/${CONSULT.slug}/`]]),
  ],
  body: `<header class="hero"><p class="eyebrow">Free · 30 minutes · No obligation</p><h1>${esc(CONSULT.h1)}</h1><p class="lede">${esc(CONSULT.desc)}</p><a class="btn" href="#request">Send your requirement</a><p class="small">Or <a href="${CONSULT_MAIL}" rel="noopener">request a time by email</a>.</p></header>
<section><p>${esc(CONSULT.intro)}</p></section>
<section id="request"><h2>Tell me what you need</h2><p>Fill this in and I reply within 24 hours with times for a call. Prefer email? Write to ${EMAIL}.</p>
<form class="lead" novalidate>
<label>Your name<input name="name" required maxlength="100" autocomplete="name"></label>
<label>Email<input name="email" type="email" required maxlength="200" autocomplete="email"></label>
<label><span>Phone or WhatsApp <small>(optional)</small></span><input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
<label><span>Budget <small>(optional)</small></span><select name="budget"><option value="">Not sure yet</option><option>Under $500</option><option>$500 to $2,000</option><option>$2,000 to $5,000</option><option>Over $5,000</option></select></label>
<label class="full">What do you need?<textarea name="need" required maxlength="3000" rows="5" placeholder="New app, a bug to fix, a website, AI chatbot... deadline and platform help."></textarea></label>
<label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
<label class="check full"><input type="checkbox" name="consent" required><span>I agree that Aswani Dubey may store these details to reply to me, as described in the <a href="/privacy/">privacy policy</a>.</span></label>
<button class="btn" type="submit">Send request</button><p class="msg" role="status" aria-live="polite"></p>
</form>
<script>
document.querySelector('form.lead').addEventListener('submit', async function (e) {
  e.preventDefault();
  var f = e.target, msg = f.querySelector('.msg'), btn = f.querySelector('button');
  if (!f.reportValidity()) return;
  var d = Object.fromEntries(new FormData(f));
  d.consent = f.consent.checked; d.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; d.page = location.pathname; d.vid = window.adVisitorId && window.adVisitorId();
  btn.disabled = true; msg.textContent = 'Sending...';
  try {
    var r = await fetch(window.AD_API + '/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
    var j = await r.json().catch(function () { return {}; });
    if (!r.ok) throw new Error(j.error || 'Something went wrong.');
    f.reset(); msg.textContent = 'Thanks! I will reply by email within 24 hours.';
    window.gtag && gtag('event', 'generate_lead', { method: 'form' });
  } catch (err) { msg.textContent = err.message + ' You can also email ${EMAIL}.'; }
  btn.disabled = false;
});
</script></section>

<section><h2>Who it's for</h2><div class="cards">${CONSULT.forWho.map(([t, d]) => `<div class="card"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></section>
<section><h2>What you get</h2>${list(CONSULT.youGet)}</section>
<section><h2>How it works</h2><ol class="steps">${CONSULT.steps.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol><a class="btn" href="#request">Send your requirement</a></section>
<section><h2>Topics I can help with</h2><div class="cards">${SERVICES.map((s) => `<a class="card" href="/${s.slug}/"><b>${esc(s.title)}</b><span>${esc(s.desc)}</span></a>`).join('')}</div></section>
${faqHtml(CONSULT.faq)}`,
});

pages.push({
  path: `/${REMOTE.slug}/`,
  title: `${REMOTE.title} | ${NAME}`,
  desc: REMOTE.desc,
  ld: [
    { '@type': 'ProfessionalService', name: `${NAME}, Remote React Native Developer`, description: REMOTE.desc, url: `${SITE}/${REMOTE.slug}/`, founder: person, areaServed: ['GB', 'US', 'AU', 'DE', 'FR', 'NL', 'IE', 'CA'] },
    crumbs([['Home', '/'], [REMOTE.title, `/${REMOTE.slug}/`]]),
  ],
  body: `<header class="hero"><p class="eyebrow">Remote · IST, UTC+5:30</p><h1>${esc(REMOTE.h1)}</h1><p class="lede">${esc(REMOTE.desc)}</p><a class="btn" href="/consultation/">Book a free consultation</a></header>
<section><p>${esc(REMOTE.intro)}</p></section>
<section><h2>How my day overlaps yours</h2><div class="bars">${REMOTE.overlap.map(([z, t, pct]) => `<div><b>${esc(z)}</b><span class="bar"><i style="width:${pct}%"></i></span><span class="small">${esc(t)}</span></div>`).join('')}</div><p class="small">Bars show roughly how much of your working day overlaps with mine. Times shift by an hour when your clocks change.</p></section>
<section><h2>How we work together</h2>${list(REMOTE.how)}</section>
<section><h2>What I can take on</h2><div class="cards">${SERVICES.map((s) => `<a class="card" href="/${s.slug}/"><b>${esc(s.title)}</b><span>${esc(s.desc)}</span></a>`).join('')}</div></section>
${cta}`,
});

for (const g of GUIDES) {
  const path = `/guides/${g.slug}/`;
  const svc = SERVICES.find((s) => s.slug === g.service);
  const sec = ([h, paras, code]) => `<section><h2>${esc(h)}</h2>${h === 'Checklist' ? list(paras) : paras.map((t) => `<p>${esc(t)}</p>`).join('')}${code ? `<pre><code>${esc(code)}</code></pre>` : ''}</section>`;
  pages.push({
    path,
    title: `${g.seoTitle} | ${NAME}`,
    desc: g.desc,
    ld: [
      { '@type': 'TechArticle', headline: g.title, description: g.desc, author: person, publisher: person, datePublished: PUBLISHED, dateModified: GUIDES_UPDATED, mainEntityOfPage: SITE + path, image: `${SITE}/og.jpg` },
      crumbs([['Home', '/'], ['Guides', '/guides/'], [g.title, path]]),
    ],
    body: `<header class="hero"><p class="eyebrow">Guide</p><h1>${esc(g.title)}</h1><p class="lede">${esc(g.desc)}</p><p class="small">By ${NAME} · Updated ${GUIDES_UPDATED}</p></header>
${g.sections.map(sec).join('\n')}
<section><h2>Need a hand with this?</h2><p>I fix problems like this for clients under <a href="/${svc.slug}/">${esc(svc.title)}</a>. If you are stuck, <a href="/consultation/">book a free 30-minute consultation</a> and send the error or a screen recording.</p></section>
${guideLinks(GUIDES.filter((o) => o !== g && o.service === g.service))}`,
  });
}

pages.push({
  path: '/guides/',
  title: `React Native, AWS & Web Development Guides | ${NAME}`,
  desc: 'Practical fixes for real React Native, iOS, Android, AWS and React problems, written from production work: calls, uploads, crashes, builds and analytics.',
  ld: [
    { '@type': 'CollectionPage', name: 'Guides', url: `${SITE}/guides/`, hasPart: GUIDES.map((g) => ({ '@type': 'TechArticle', headline: g.title, url: `${SITE}/guides/${g.slug}/` })) },
    crumbs([['Home', '/'], ['Guides', '/guides/']]),
  ],
  body: `<header class="hero"><p class="eyebrow">Guides</p><h1>Fixes from real production apps</h1><p class="lede">Each guide is a problem I hit in a live app, what caused it, and the fix that held.</p></header>
<section><div class="cards">${GUIDES.map((g) => `<a class="card" href="/guides/${g.slug}/"><b>${esc(g.title)}</b><span>${esc(g.desc)}</span></a>`).join('')}</div></section>
${cta}`,
});

pages.push({
  path: '/about/',
  title: ABOUT.title,
  desc: ABOUT.desc,
  ld: [{ '@type': 'ProfilePage', url: `${SITE}/about/`, mainEntity: person }, crumbs([['Home', '/'], ['About', '/about/']])],
  body: `<header class="hero"><p class="eyebrow">About</p><h1>${esc(ABOUT.h1)}</h1><p class="lede">React Native &amp; full-stack developer in Mumbai. Working on the <a href="/${HYNT.slug}/">HYNT app</a>, open to freelance projects.</p><a class="btn" href="/consultation/">Book a free consultation</a></header>
<section>${ABOUT.paras.map((t) => `<p>${esc(t)}</p>`).join('')}</section>
<section><h2>At a glance</h2><dl class="facts">${ABOUT.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>
<section><h2>Explore</h2><div class="cards"><a class="card" href="/${HYNT.slug}/"><b>My work on the HYNT app</b><span>${esc(HYNT.desc)}</span></a><a class="card" href="/guides/"><b>Guides</b><span>Real production bugs and the fixes that held.</span></a><a class="card" href="/#services"><b>Services</b><span>What I can build or fix for you.</span></a></div></section>
${cta}`,
});

pages.push({
  path: `/${HYNT.slug}/`,
  title: HYNT.title,
  desc: HYNT.desc,
  ld: [
    { '@type': 'CreativeWork', name: HYNT.title, description: HYNT.desc, creator: person, about: { '@type': 'SoftwareApplication', name: 'HYNT', operatingSystem: 'iOS, Android', applicationCategory: 'LifestyleApplication', url: 'https://hynt.co.in' }, url: `${SITE}/${HYNT.slug}/` },
    crumbs([['Home', '/'], ['About', '/about/'], ['HYNT app', `/${HYNT.slug}/`]]),
  ],
  body: `<header class="hero"><p class="eyebrow">Work · HYNT</p><h1>${esc(HYNT.h1)}</h1><p class="lede">${esc(HYNT.desc)}</p><p class="small">HYNT is a product of HYNT Solutions: <a href="https://hynt.co.in" rel="noopener">hynt.co.in</a></p></header>
<section><p>${esc(HYNT.intro)}</p></section>
<section><h2>Areas I work on</h2><div class="cards">${HYNT.areas.map(([t, d]) => `<div class="card"><b>${esc(t)}</b><span>${esc(d)}</span></div>`).join('')}</div></section>
<section><h2>Related guides</h2><ul class="links">${GUIDES.filter((g) => g.service === 'react-native-chat-calls-push').slice(0, 6).map((g) => `<li><a href="/guides/${g.slug}/">${esc(g.title)}</a></li>`).join('')}</ul></section>
${cta}`,
});

pages.push({
  path: '/privacy/',
  title: `Privacy Policy | ${NAME}`,
  desc: 'How this website uses analytics and cookies, what is collected, and how to ask for your data to be deleted.',
  ld: [crumbs([['Home', '/'], ['Privacy', '/privacy/']])],
  body: `<header class="hero"><p class="eyebrow">Privacy</p><h1>Privacy policy</h1><p class="lede">Short version: I count visits to improve this site. No ads, nothing sold, and you can say no.</p><p class="small">Last updated ${PRIVACY_UPDATED}</p></header>
<section><h2>What is collected</h2>${list([
    'If you accept cookies: Google Analytics 4 records the pages you view, how you arrived (for example a search or a link), approximate location (city or country), device type, browser, operating system and screen size, using a cookie to recognise repeat visits.',
    'If you decline: Google Analytics receives anonymous, cookieless signals only, used for counting visits. Nothing is stored on your device.',
    'Visit log on my own server (Amazon Web Services, Mumbai): the page, the referring site, device type, operating system, browser, screen size, language and time zone. No IP address is stored. A random visitor ID is added only if you accept cookies. Entries are deleted automatically after about 13 months.',
    'If you use the request form, email me or book a consultation: your name, email address, phone number if you give one, and whatever you write, used only to reply to you and stored on my AWS account.',
    'I do not collect your phone number, email address or name automatically, and I do not buy or sell personal data.',
  ])}</section>
<section><h2>Who processes it</h2><p>Analytics is provided by Google (Google Analytics 4) and by my own logging on Amazon Web Services in Mumbai, India. The site is hosted on GitHub Pages, which keeps standard server logs. Email goes through Gmail.</p></section>
<section><h2>Your choices</h2><ul class="checks"><li>Change your cookie choice at any time: <a href="#" onclick="openConsent();return false">Cookie settings</a>.</li><li>Ask me to delete anything you sent me by writing to ${EMAIL}.</li><li>Browser tools such as private browsing or tracking protection also block analytics.</li></ul></section>
${cta}`,
});

// Guard: every page must have a unique title, description and path.
for (const key of ['path', 'title', 'desc']) {
  const seen = new Set();
  for (const p of pages) {
    if (!p[key] || seen.has(p[key])) throw new Error(`seo-pages: duplicate or empty ${key}: ${p[key]}`);
    seen.add(p[key]);
  }
}
for (const p of pages) if (fitTitle(p.title).length > 60) throw new Error(`seo-pages: title over 60 chars: ${p.path}`);
for (const p of pages) if (p.desc.length > 160) throw new Error(`seo-pages: description over 160 chars (${p.desc.length}): ${p.path}`);

for (const p of pages) {
  const dir = join(OUT, p.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), page(p));
}

writeFileSync(join(OUT, 'seo.css'), `/* Matches the React site: Outfit text, bold sans headlines, italic serif section titles, orange labels. */
:root{color-scheme:dark;--bg:#000;--panel:#111;--ink:#f0ede6;--soft:rgba(240,237,230,.66);--mute:rgba(240,237,230,.6);--acc:#FF7F3E;--line:#1f1f1f;--serif:ui-serif,Georgia,Cambria,'Times New Roman',serif;--mono:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:80px;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 Outfit,system-ui,sans-serif;font-weight:300;overflow-x:clip}
::selection{background:#fff;color:#000}
a{color:inherit}
b,strong{font-weight:500}
img{max-width:100%;height:auto}

nav{position:sticky;top:0;z-index:10;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:12px 28px;padding:14px max(5vw,16px);background:rgba(0,0,0,.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.brand{font-weight:700;font-size:20px;letter-spacing:-.02em;text-decoration:none}
.nl{display:flex;gap:26px;justify-content:flex-end;overflow-x:auto;scrollbar-width:none}
.nl::-webkit-scrollbar{display:none}
.nl a{color:var(--soft);text-decoration:none;font-weight:400;white-space:nowrap;padding:10px 0}
.nl a:hover{color:var(--ink)}
.nav-btn{background:var(--acc);color:#000;text-decoration:none;font-weight:500;padding:10px 18px;border-radius:999px;white-space:nowrap;font-size:15px}
.nav-btn:hover{background:#fff}

main{max-width:1180px;margin:auto;padding:0 max(5vw,16px)}
.hero{position:relative;padding:clamp(56px,10vw,128px) 0 clamp(32px,5vw,56px)}
.hero::before{content:'';position:absolute;top:-10%;right:0;width:min(620px,100%);aspect-ratio:1;background:radial-gradient(circle,rgba(255,127,62,.16),transparent 65%);pointer-events:none;z-index:-1}
.hero>*{max-width:880px}
.eyebrow{color:var(--acc);text-transform:uppercase;letter-spacing:.2em;font-size:13px;font-weight:500;margin:0 0 18px}
h1{font-weight:700;font-size:clamp(34px,6.2vw,72px);line-height:1.02;letter-spacing:-.035em;margin:0 0 22px;overflow-wrap:break-word;hyphens:auto}
h2{font-family:var(--serif);font-style:italic;font-weight:700;font-size:clamp(30px,4.4vw,48px);line-height:1.08;letter-spacing:-.01em;margin:0 0 22px;overflow-wrap:break-word}
h3{font-weight:500;font-size:20px;line-height:1.3;margin:0}
.lede{font-size:clamp(18px,2.1vw,22px);color:var(--soft);line-height:1.55;max-width:60ch}
section{padding:clamp(36px,5vw,64px) 0;border-top:1px solid var(--line)}
section>p,section>ul,section>ol,section>details,section>pre,section>.bars{max-width:760px}
section p{color:var(--soft)}
section a{text-decoration-color:var(--acc);text-underline-offset:3px}
section a:hover{color:var(--acc)}
.small{font-size:14px;color:var(--mute)}

.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;background:var(--acc);color:#000;font-weight:500;font-size:17px;text-decoration:none;margin-top:10px;transition:background .2s,transform .2s}
.btn:hover{background:#fff;color:#000;transform:translateY(-1px)}
a:focus-visible,summary:focus-visible,.btn:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:6px}

.checks{list-style:none;padding:0;margin:0;display:grid;gap:12px}
.checks li{position:relative;padding-inline-start:30px;color:var(--soft)}
.checks li::before{content:'';position:absolute;left:0;top:.7em;width:14px;height:2px;background:var(--acc)}
.links{padding-inline-start:20px;display:grid;gap:10px}

.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:20px;margin-top:8px}
.card{display:flex;flex-direction:column;gap:10px;padding:26px;background:var(--panel);border:1px solid #262626;border-radius:22px;text-decoration:none;color:var(--ink);transition:border-color .3s,background .3s,transform .3s}
a.card:hover{border-color:rgba(255,127,62,.5);background:#151515;color:var(--ink);transform:translateY(-2px)}
.card b{font-size:19px;font-weight:500;line-height:1.3}
.card span{color:var(--soft);font-size:15.5px;line-height:1.55}
.card img{border-radius:14px;aspect-ratio:16/9;object-fit:cover;width:100%;margin-bottom:6px;background:#0c0c0c}

.pills{display:flex;flex-wrap:wrap;gap:8px}
.pills span{font-family:var(--mono);font-size:13px;color:var(--soft);border:1px solid #2a2a2a;border-radius:999px;padding:5px 12px}
figure{margin:0 0 clamp(24px,4vw,48px)}figure img{display:block;width:100%;border-radius:22px;border:1px solid var(--line)}

pre{background:#0c0c0c;border:1px solid #262626;border-radius:16px;padding:18px 20px;overflow-x:auto;font:14px/1.65 var(--mono);color:#e8e3da;tab-size:2}
code{font-family:var(--mono)}

details{border-bottom:1px solid var(--line);padding:18px 0}
summary{cursor:pointer;font-weight:500;font-size:18px;list-style:none;display:flex;justify-content:space-between;gap:16px}
summary::-webkit-details-marker{display:none}
summary::after{content:'+';color:var(--acc);font-size:24px;line-height:1;transition:transform .2s}
details[open] summary::after{transform:rotate(45deg)}
details p{margin:12px 0 0}

.steps{list-style:none;padding:0;margin:0 0 16px;display:grid;gap:18px;counter-reset:s}
.steps li{counter-increment:s;display:grid;grid-template-columns:44px 1fr;column-gap:14px}
.steps li::before{content:counter(s);grid-row:span 2;width:36px;height:36px;border-radius:50%;background:var(--acc);color:#000;display:grid;place-items:center;font-weight:700}
.steps b{font-size:18px}.steps span{color:var(--soft)}

.bars{display:grid;gap:18px}.bars div{display:grid;gap:6px}
.bar{display:block;height:10px;border-radius:99px;background:#1c1c1c}.bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#ff9a63,var(--acc))}

.cta{text-align:center;padding:clamp(56px,8vw,110px) 0}
.cta h2{margin-inline:auto}.cta p{margin-inline:auto;max-width:56ch}

footer{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:32px;padding:56px max(5vw,16px);border-top:1px solid var(--line);background:#050505;border-radius:40px 40px 0 0;margin-top:24px}
footer div{display:flex;flex-direction:column;gap:9px}
footer b{color:var(--acc);text-transform:uppercase;letter-spacing:.18em;font-size:12px;font-weight:500;margin-bottom:4px}
footer a{color:var(--mute);text-decoration:none;font-size:15px;line-height:1.45}footer a:hover{color:var(--ink)}

.facts{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:2px;margin:0;max-width:none!important}
form.lead{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;max-width:820px;margin-top:24px}
form.lead label{display:flex;flex-direction:column;gap:8px;font-size:15px;color:var(--mute)}form.lead .full{grid-column:1/-1}form.lead small{opacity:.8}
form.lead input,form.lead select,form.lead textarea{font:inherit;color:var(--ink);background:var(--panel);border:1px solid #2a2a2a;border-radius:14px;padding:12px 14px;min-height:48px}
form.lead input:focus,form.lead select:focus,form.lead textarea:focus{outline:2px solid var(--acc);outline-offset:1px}
form.lead .check{flex-direction:row;align-items:flex-start;gap:10px}form.lead .check input{min-height:0;width:20px;height:20px;margin-top:2px;accent-color:var(--acc)}
form.lead .hp{position:absolute;left:-9999px}form.lead button{justify-self:start;border:0;cursor:pointer}form.lead button:disabled{opacity:.6}form.lead .msg{grid-column:1/-1;margin:0;color:var(--ink)}
.facts div{background:var(--panel);padding:18px 20px}.facts dt{color:var(--acc);font-size:13px;text-transform:uppercase;letter-spacing:.15em}.facts dd{margin:4px 0 0}
@media(max-width:760px){
  nav{grid-template-columns:1fr auto;padding:12px 16px}
  .nl{grid-column:1/-1;grid-row:2;justify-content:flex-start;gap:22px;margin:0 -16px;padding:0 16px}
  .brand{font-size:18px}
  .nav-btn{padding:9px 14px;font-size:14px}
  body{font-size:16.5px}
  .card{padding:22px}
  .btn{width:100%}
  footer{border-radius:28px 28px 0 0}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
`);

// sitemap.xml: the homepage plus every generated page.
const urls = ['/', ...pages.map((p) => p.path)];
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${TODAY}</lastmod></url>`).join('\n')}
</urlset>
`);

// Every image a page references must exist in dist.
for (const p of PROJECTS) statSync(join(OUT, p.image));
console.log(`seo-pages: wrote ${pages.length} pages + sitemap (${urls.length} urls) into ${OUT}/ [${readdirSync(OUT).length} entries]`);
