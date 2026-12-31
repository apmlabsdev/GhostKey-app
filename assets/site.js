// Shared by apm-labs-site and GhostKey-app: change both.
document.addEventListener('click', async (e) => {
  const video = e.target.closest('button.video');
  if (video) {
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
