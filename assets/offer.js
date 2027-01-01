// The GhostKey offer. The same file lives in apm-labs-site and GhostKey-app: change both.
// The pages say $15. Until END this script shows the lower price and adds the discount code to the checkout link.
// Every price carries translate="no": automatic translation turns $15 into 15 lei or 15 EUR.
// Polar holds the real rule: the discount CODE must exist there, for Personal Pro only, and end at the same moment.
(() => {
  const END = Date.parse('2027-01-07T23:59:59Z'), CODE = 'NEWYEAR50';
  const PRO = 'polar_cl_6JGJ2KTvgk2IgoyeAJQlRMghtuGp7olkUE1DJ1D8dfM', UNTIL = '7 January, 23:59 UTC';
  const bar = document.currentScript.hasAttribute('data-bar');
  const left = () => END - Date.now();
  if (left() <= 0) return;

  const clock = () => {
    const s = Math.max(0, Math.floor(left() / 1000)), two = (n) => String(n).padStart(2, '0');
    return `${Math.floor(s / 86400)}d ${two(Math.floor(s / 3600) % 24)}h ${two(Math.floor(s / 60) % 60)}m ${two(s % 60)}s`;
  };
  const ends = `<span class="sr">Ends ${UNTIL}.</span><span aria-hidden="true">Ends in <span class="clock" translate="no">${clock()}</span></span>`;
  const PRICE = '<s><span class="sr">Regular price </span><span translate="no">$15</span></s> <span class="sr">Now </span><span translate="no">$7.50</span> <span class="cut">50% off</span>';
  const undo = [];
  const change = (el, html) => { const old = el.innerHTML; el.innerHTML = html; undo.push(() => { el.innerHTML = old; }); };
  const add = (el, where, html) => {
    const p = document.createElement('p');
    p.className = 'deal'; p.innerHTML = html; el.insertAdjacentElement(where, p); undo.push(() => p.remove());
  };

  if (bar) {
    const strip = document.createElement('aside');
    strip.className = 'offer'; strip.setAttribute('aria-label', 'Offer');
    strip.innerHTML = `<span><b class="cut">50% off</b> <b><span class="name">GhostKey Pro: </span><span translate="no"><s>$15</s> $7.50</span></b></span><span>${ends}</span><a href="/#pricing">See the offer</a>`;
    document.currentScript.after(strip);
    undo.push(() => strip.remove());
  }

  // Runs while the page is still being read, so the price never pushes the buttons down after they are drawn.
  const show = (all) => document.querySelectorAll(`a[href*="${PRO}"]:not([href*="discount_code"])`).forEach((a) => {
      if (!all && !a.closest('.row, .main')?.nextElementSibling) return; // not read to its end yet
      const href = a.href, label = a.getAttribute('aria-label');
      a.href = `${href}?discount_code=${CODE}`;
      undo.push(() => { a.href = href; if (label) a.setAttribute('aria-label', label); });
      if (label) a.setAttribute('aria-label', label.replace('$15', '$7.50 instead of $15'));
      change(a, a.innerHTML.replace('$15', '$7.50'));
      const price = a.closest('.main')?.querySelector('.price');
      if (price) {
        change(price, `${PRICE} <small>once</small>`);
        add(price, 'afterend', `Half price until ${UNTIL}. Start the free trial today, and buy before then if you like it.`);
      } else add(a.closest('.row'), 'beforebegin', `<span class="price">${PRICE.replace(' <span class="cut"', ' <small class="once">once</small> <span class="cut"')}</span><span>${bar ? `Until ${UNTIL}` : ends}</span>`);
  });
  const reading = new MutationObserver(() => show(false));
  reading.observe(document, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', () => {
    reading.disconnect();
    if (left() <= 0) return;
    show(true);
    const data = document.querySelector('script[type="application/ld+json"]');
    if (data?.textContent.includes('"price": "15"')) change(data, data.innerHTML.replace('"price": "15"', '"price": "7.50",\n          "priceValidUntil": "2027-01-07"'));
    const tick = setInterval(() => {
      if (left() <= 0) { clearInterval(tick); undo.reverse().forEach((f) => f()); return; }
      const now = clock();
      document.querySelectorAll('.clock').forEach((c) => { c.textContent = now; });
    }, 1000);
  });
})();
