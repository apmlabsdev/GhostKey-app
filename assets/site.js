// Shared by apm-labs-site and GhostKey-app: change both.
document.addEventListener('click', async (e) => {
  const play = e.target.closest('.play');
  if (play) { const film = play.parentElement.querySelector('video'); film.controls = true; film.play(); film.focus(); play.remove(); return; }
  const video = e.target.closest('.video[data-yt]');
  if (video) {
    e.preventDefault();
    const box = document.createElement('div');
    box.className = 'video';
    box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${video.dataset.yt}?rel=0&autoplay=1" title="${video.dataset.title}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    video.replaceWith(box);
    box.firstChild.focus();
    return;
  }
  const copy = e.target.closest('[data-copy]');
  if (copy) {
    if (copy.dataset.copyPending) return;
    copy.dataset.copyPending = 'true';
    const text = document.getElementById(copy.dataset.copy).textContent.trim(), label = copy.textContent;
    try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; } catch { copy.textContent = 'Select and copy it'; }
    setTimeout(() => { copy.textContent = label; delete copy.dataset.copyPending; }, 1600);
  }
});
// Match the native thumb's travel, including its half-width at each end.
document.querySelectorAll('.split input[type=range]').forEach((range) => {
  const sync = () => {
    const fraction = (range.valueAsNumber - Number(range.min)) / (Number(range.max) - Number(range.min));
    range.parentElement.style.setProperty('--position', fraction);
    const light = Math.round(fraction * 100);
    range.setAttribute('aria-valuetext', light + '% light, ' + (100 - light) + '% dark');
  };
  range.addEventListener('input', sync);
  range.addEventListener('change', sync);
  window.addEventListener('pageshow', sync);
  sync();
});
// Desktop programs on a phone: send the page to the computer instead of opening a download.
if (/Android|iPhone|iPad|iPod|Mobi/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) document.querySelectorAll('[data-desk]').forEach((a) => {
  if (a.closest('.gets')) return a.remove(); // the first screen already has the send button
  a.textContent = a.dataset.label || 'Send to my computer';
  a.setAttribute('aria-live', 'polite');
  a.addEventListener('click', async (e) => {
    e.preventDefault();
    const url = a.dataset.desk;
    try {
      if (navigator.share) await navigator.share({ url }); else await navigator.clipboard.writeText(url);
      a.textContent = navigator.share ? 'Now open it on your computer' : 'Link copied. Open it on your computer';
    } catch (err) { if (err.name !== 'AbortError') a.textContent = url; }
  });
});
if (/Windows/.test(navigator.userAgent)) document.querySelectorAll('[data-win]').forEach((a) => { a.href = a.dataset.win; });
// The real editor picture: drag the line, or use the switch.
document.querySelectorAll('.call').forEach((call) => {
  const real = call.querySelector('.real'), box = call.querySelector('.switch input'), range = real?.querySelector('input');
  if (!range) return;
  const edge = () => matchMedia('(max-width:700px)').matches ? 46 : 25; // where the first key starts in the picture
  const pics = real.querySelectorAll('img');
  const say = () => { range.setAttribute('aria-valuetext', `${range.value}% uncovered, keys ${box.checked ? 'hidden' : 'visible'}`); real.classList.toggle('low', range.value < 24); pics.forEach((p, i) => p.setAttribute('aria-hidden', box.checked === !i)); };
  const set = (value, on) => { real.style.setProperty('--at', value + '%'); real.classList.add('drag'); range.value = value; box.checked = on; say(); };
  const rest = () => { real.classList.remove('drag'); real.style.removeProperty('--at'); range.value = box.checked ? 0 : 100; say(); };
  let before;
  range.addEventListener('pointerdown', () => { before = [range.value, box.checked || 'playing' in call.dataset, real.classList.contains('drag')]; }, { capture: true });
  range.addEventListener('input', () => { set(range.value, range.value < edge()); call.dispatchEvent(new Event('touched')); });
  range.addEventListener('keydown', (e) => { const by = { ArrowRight: 10, ArrowUp: 10, ArrowLeft: -10, ArrowDown: -10 }[e.key]; if (!by) return; e.preventDefault(); range.value = +range.value + by; range.dispatchEvent(new Event('input')); });
  say();
  // A finger that only scrolls the page must not move the line. A demo that was playing ends with the keys covered.
  range.addEventListener('pointercancel', () => { if (!before) return; box.checked = before[1]; if (before[2]) set(before[0], before[1]); else rest(); });
  box.addEventListener('change', rest);
  call.addEventListener('replay', rest);
});
// One round play button over our own video. Without this script the browser's own controls stay.
document.querySelectorAll('.screenbox video').forEach((film) => {
  film.controls = false;
  film.insertAdjacentHTML('afterend', '<button class="play" type="button">Play the demo</button>');
});
// The email preview moves its line once, to show that it can be moved.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.split input[type=range]').forEach((range) => {
  let start, touched = false;
  const step = (now) => {
    if (touched) return;
    start ??= now;
    const t = Math.min(1, (now - start) / 2200);
    range.value = 50 + 34 * Math.sin(t * Math.PI * 2) * (1 - t * .35);
    range.dispatchEvent(new Event('change'));
    if (t < 1) requestAnimationFrame(step);
  };
  const peek = new IntersectionObserver(([e]) => { if (e.isIntersecting) { peek.disconnect(); setTimeout(() => requestAnimationFrame(step), 700); } }, { threshold: .6 });
  ['pointerdown', 'keydown'].forEach((type) => range.addEventListener(type, () => { touched = true; }));
  peek.observe(range);
});
// Light that follows the mouse over a card, and a ghost that leans towards it.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const spot = document.querySelector('.spot');
  addEventListener('pointermove', (e) => {
    const card = e.target.closest?.('.scene, .tiers > div, .steps > li, .facts > *, .products > article, .reads > div');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px'); }
    if (spot && scrollY < innerHeight) { spot.style.setProperty('--px', (e.clientX / innerWidth - .5).toFixed(3)); spot.style.setProperty('--py', (e.clientY / innerHeight - .5).toFixed(3)); }
  }, { passive: true });
}
// A link to a section on the same page closes the phone menu.
document.getElementById('nav')?.addEventListener('click', (e) => { if (e.target.closest('a') && e.currentTarget.matches('[popover]') && e.currentTarget.hidePopover) try { e.currentTarget.hidePopover(); } catch { /* not open */ } });
// The open phone menu closes when the window becomes wide.
matchMedia('(min-width:861px)').addEventListener('change', (e) => { const nav = document.getElementById('nav'); if (e.matches && nav?.matches(':popover-open')) nav.hidePopover(); });
// Sections below the first screen fade in once. Without this script, everything is simply visible.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && 'IntersectionObserver' in window) {
  const show = (el) => { el.classList.add('seen'); seen.unobserve(el); };
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    // Also the ones a fast scroll jumped over.
    document.querySelectorAll('.later:not(.seen)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * .92) show(el); });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.products > *, .end > .boo, :is(.block, .chapter) > h2, :is(.block, .chapter) > .lead, .pair, .way, .film, .evidence, .steps > *, .folds > *, .game, .facts > *, .tiers, .close, .sorts > *, .kit > a, .reads > *, .inboxes > *, .log article, :not(.rest) > .faq').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('later');
    seen.observe(el);
  });
  // The call demo shows the keys for a moment, then GhostKey covers them. Once, and never after a click.
  document.querySelectorAll('.call').forEach((call) => {
    const box = call.querySelector('.switch input'), say = call.querySelector('.say');
    if (!box) return;
    let timer, played = false;
    const stop = () => { clearTimeout(timer); delete call.dataset.playing; say?.setAttribute('aria-live', 'polite'); };
    box.addEventListener('change', () => { played = true; stop(); });
    call.addEventListener('touched', () => { played = true; stop(); });
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played) return;
      played = true;
      watch.disconnect();
      say?.setAttribute('aria-live', 'off');
      call.classList.add('live');
      call.dataset.playing = '';
      const turn = (on) => { box.checked = on; call.dispatchEvent(new Event('replay')); };
      timer = setTimeout(() => { turn(false); timer = setTimeout(() => { turn(true); stop(); }, 2300); }, 900);
    }, { threshold: .75 });
    watch.observe(call);
  });
}
// Guides: the list of chapters shows where you are.
document.querySelectorAll('.toc').forEach((toc) => {
  const links = [...toc.querySelectorAll('a[href^="#"]')].map((a) => [document.getElementById(a.hash.slice(1)), a]).filter(([h]) => h);
  const mark = () => {
    const now = links.findLast(([h]) => h.getBoundingClientRect().top < innerHeight * .35) ?? links[0];
    links.forEach(([, a]) => { if (a === now[1]) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
});
