const tickerTrack = document.querySelector('#ticker-track');
const tickerToggle = document.querySelector('.ticker-toggle');
const tickerWindow = document.querySelector('.ticker-window');

function sizeTicker() {
  if (!tickerTrack || !tickerWindow) return;
  tickerTrack.style.setProperty('--ticker-width', tickerWindow.clientWidth + 'px');
  const width = tickerTrack.firstElementChild?.scrollWidth || 700;
  tickerTrack.style.setProperty('--ticker-duration', Math.max(18, width / 42) + 's');
}

window.updateNewsTicker = function (entries) {
  if (!tickerTrack || !entries.length) return;
  const group = document.createElement('div');
  group.className = 'ticker-group';
  entries.forEach((entry, index) => {
    const link = document.createElement('a');
    link.href = '#news-item-' + (index + 1);
    link.textContent = entry.title;
    group.append(link);
    const separator = document.createElement('span');
    separator.className = 'ticker-separator';
    separator.textContent = '✦';
    separator.setAttribute('aria-hidden', 'true');
    group.append(separator);
  });
  const copy = group.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  copy.querySelectorAll('a').forEach(link => { link.tabIndex = -1; });
  tickerTrack.replaceChildren(group, copy);
  sizeTicker();
};

if (tickerToggle && tickerTrack) {
  tickerToggle.addEventListener('click', () => {
    const paused = tickerToggle.getAttribute('aria-pressed') !== 'true';
    tickerToggle.setAttribute('aria-pressed', String(paused));
    tickerToggle.textContent = paused ? 'Play' : 'Pause';
    tickerToggle.setAttribute('aria-label', paused ? 'Play news ticker' : 'Pause news ticker');
    tickerTrack.classList.toggle('ticker-paused', paused);
  });
  window.addEventListener('resize', sizeTicker);
  sizeTicker();
}
