import { fetchPlaceholders } from '../../scripts/placeholders.js';

export default async function decorate(block) {
  const link = block.querySelector('a');
  const jsonUrl = link ? link.href : '/data/destinations.json?sheet=data';

  const [resp, placeholders] = await Promise.all([
    fetch(jsonUrl),
    fetchPlaceholders(),
  ]);
  const json = await resp.json();
  const items = Array.isArray(json.data) ? json.data : (json.data?.data || []);
  const allLabel = placeholders.allFilter || 'All';

  const filterBar = document.createElement('div');
  filterBar.className = 'destinations-filters';

  const list = document.createElement('ul');
  list.className = 'destinations-list';

  const renderCards = (difficulty = 'All') => {
    list.innerHTML = '';
    items
      .filter((item) => difficulty === 'All' || item.difficulty === difficulty)
      .forEach((item) => {
        const li = document.createElement('li');
        li.className = 'destination-card';
        li.innerHTML = `
          <span class="destination-badge">${item.difficulty}</span>
          <h3>${item.title}</h3>
          <p class="destination-region">${item.region}</p>
          <p>${item.summary}</p>
        `;
        list.append(li);
      });
  };

  [allLabel, ...new Set(items.map((i) => i.difficulty))].forEach((level) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = level;
    btn.addEventListener('click', () => renderCards(level === allLabel ? 'All' : level));
    filterBar.append(btn);
  });

  renderCards('All');
  block.replaceChildren(filterBar, list);
}
