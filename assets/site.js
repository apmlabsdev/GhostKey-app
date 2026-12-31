// Shared by apm-labs-site and GhostKey-app: change both.
document.addEventListener('click', async (e) => {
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
// A link to a section on the same page closes the phone menu.
document.getElementById('nav')?.addEventListener('click', (e) => { if (e.target.closest('a') && e.currentTarget.matches('[popover]') && e.currentTarget.hidePopover) try { e.currentTarget.hidePopover(); } catch { /* not open */ } });
// Sections below the first screen fade in once. Without this script, everything is simply visible.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calm && 'IntersectionObserver' in window) {
  const show = (el) => { el.classList.add('seen'); seen.unobserve(el); };
  const seen = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    // Also the ones a fast scroll jumped over.
    document.querySelectorAll('.later:not(.seen)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * .92) show(el); });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.products > *, :is(.block, .chapter) > h2, :is(.block, .chapter) > .lead, .pair, .way, .film, .evidence, .steps > *, .folds > *, .game, .facts > *, .tiers, .kit > a, .reads > *, .inboxes > *, .log article, .faq').forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('later');
    seen.observe(el);
  });
  // The call demo shows the keys for a moment, then GhostKey covers them. Once, and never after a click.
  document.querySelectorAll('.call').forEach((call) => {
    const box = call.querySelector('.switch input'), say = call.querySelector('.say');
    if (!box) return;
    let timer, played = false;
    const stop = () => { clearTimeout(timer); say?.setAttribute('aria-live', 'polite'); };
    box.addEventListener('change', () => { played = true; stop(); });
    const watch = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || played) return;
      played = true;
      watch.disconnect();
      say?.setAttribute('aria-live', 'off');
      call.classList.add('live');
      box.checked = false;
      timer = setTimeout(() => { box.checked = true; stop(); }, 1500);
    }, { threshold: .5 });
    watch.observe(call);
  });
}
