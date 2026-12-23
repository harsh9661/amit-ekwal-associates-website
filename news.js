(async () => {
  const list = document.querySelector('#news-list');
  if (!list) return;

  try {
    const response = await fetch('news.md', { cache: 'no-cache' });
    if (!response.ok) throw new Error('News unavailable');
    const text = (await response.text()).replace(/<!--[\s\S]*?-->/g, '');
    const entries = text.split(/^##\s+/m).slice(1).map(block => {
      const lines = block.trim().split(/\r?\n/);
      const title = lines.shift().trim();
      const metadata = {};
      while (lines.length && /^(Date|Category|Source):\s*/i.test(lines[0].trim())) {
        const line = lines.shift().trim();
        const separator = line.indexOf(':');
        metadata[line.slice(0, separator).toLowerCase()] = line.slice(separator + 1).trim();
      }
      return { title, ...metadata, body: lines.join('\n').trim() };
    }).filter(entry => entry.title);
    if (!entries.length) return;
    window.updateNewsTicker?.(entries);

    list.replaceChildren();
    entries.forEach((entry, index) => {
      const card = document.createElement('article');
      card.className = 'news-card';
      card.id = 'news-item-' + (index + 1);
      const meta = document.createElement('p');
      meta.className = 'news-meta';
      meta.textContent = [entry.category, entry.date].filter(Boolean).join(' · ');
      if (meta.textContent) card.append(meta);
      const heading = document.createElement('h3');
      heading.textContent = entry.title;
      card.append(heading);
      entry.body.split(/\n\s*\n/).filter(Boolean).forEach(paragraph => {
        const p = document.createElement('p');
        p.textContent = paragraph.replace(/\s*\n\s*/g, ' ');
        card.append(p);
      });
      if (entry.source && /^https?:\/\//i.test(entry.source)) {
        const link = document.createElement('a');
        link.className = 'text-link';
        link.href = entry.source;
        link.textContent = 'Read official source ↗';
        card.append(link);
      }
      list.append(card);
    });
  } catch {
    list.querySelector('.news-empty').textContent = 'Updates are temporarily unavailable.';
  }
})();
