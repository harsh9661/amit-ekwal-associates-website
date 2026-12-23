const container = document.querySelector('#entries');
const status = document.querySelector('#status');
const publishButton = document.querySelector('#publish');
const draftKey = 'ekwal-news-draft-v1';
const blank = () => ({ title: '', date: '', category: '', source: '', body: '' });
let entries = [];

function parseNews(text) {
  return text.replace(/<!--[\s\S]*?-->/g, '').split(/^##\s+/m).slice(1).map(block => {
    const lines = block.trim().split(/\r?\n/);
    const entry = { ...blank(), title: lines.shift().trim() };
    while (lines.length && /^(Date|Category|Source):\s*/i.test(lines[0].trim())) {
      const line = lines.shift().trim();
      const colon = line.indexOf(':');
      entry[line.slice(0, colon).toLowerCase()] = line.slice(colon + 1).trim();
    }
    entry.body = lines.join('\n').trim();
    return entry;
  });
}

function render() {
  container.replaceChildren();
  entries.forEach((entry, index) => {
    const card = document.createElement('section');
    card.className = 'entry';
    const head = document.createElement('div');
    head.className = 'entry-head';
    const heading = document.createElement('h2');
    heading.textContent = 'Update ' + (index + 1);
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      if (confirm('Remove this update from the list?')) {
        entries.splice(index, 1);
        render();
      }
    });
    head.append(heading, remove);
    card.append(head);
    const fields = document.createElement('div');
    fields.className = 'fields';
    [
      ['title', 'Title', 'text', 'GST circular update', true],
      ['date', 'Date', 'date', ''],
      ['category', 'Category', 'text', 'GST, Income Tax, Event'],
      ['source', 'Official source link (optional)', 'url', 'https://', true],
      ['body', 'News or event details', 'textarea', 'Paste the verified update here', true]
    ].forEach(([key, labelText, type, placeholder, wide]) => {
      const label = document.createElement('label');
      if (wide) label.className = 'wide';
      label.append(document.createTextNode(labelText));
      const input = document.createElement(type === 'textarea' ? 'textarea' : 'input');
      if (type !== 'textarea') input.type = type;
      input.value = entry[key] || '';
      input.placeholder = placeholder;
      input.addEventListener('input', () => { entry[key] = input.value; });
      label.append(input);
      fields.append(label);
    });
    card.append(fields);
    container.append(card);
  });
}

document.querySelector('#add').addEventListener('click', () => {
  entries.unshift(blank());
  render();
  container.querySelector('input')?.focus();
});
document.querySelector('#draft').addEventListener('click', () => {
  localStorage.setItem(draftKey, JSON.stringify(entries));
  status.textContent = 'Draft saved in this browser. It is not published.';
});
publishButton.addEventListener('click', async () => {
  if (entries.some(e => !e.title.trim() || !e.body.trim())) {
    status.textContent = 'Enter a title and details for each update, or remove empty entries.';
    return;
  }
  if (!confirm('Publish this list of updates to the public website?')) return;
  publishButton.disabled = true;
  status.textContent = 'Publishing to GitHub…';
  try {
    const response = await fetch('api/publish', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entries })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error);
    localStorage.removeItem(draftKey);
    status.textContent = result.message;
  } catch (error) {
    status.textContent = 'Publish failed. ' + error.message;
  } finally {
    publishButton.disabled = false;
  }
});

(async () => {
  try {
    const response = await fetch('api/news');
    if (!response.ok) throw new Error('Could not load news.');
    const published = parseNews((await response.json()).text);
    const draft = localStorage.getItem(draftKey);
    entries = draft ? JSON.parse(draft) : published;
    if (!entries.length) entries = [blank()];
    render();
    status.textContent = draft ? 'Saved draft loaded.' : 'Published updates loaded.';
  } catch (error) {
    status.textContent = error.message;
    publishButton.disabled = true;
  }
})();
