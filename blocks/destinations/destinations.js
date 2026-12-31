import { fetchPlaceholders } from '../../scripts/placeholders.js';

export default async function decorate(block) {
  // 1. Read the JSON URL authored inside the block cell
  const link = block.querySelector('a');
  const jsonUrl = link ? link.href : '/data/destinations.json?sheet=data';

  // 2. Fetch the live sheet data
  const resp = await fetch(jsonUrl);
  const json = await resp.json();
  // Support both single-sheet (json.data) and multi-sheet (json.data.data)
  const items = Array.isArray(json.data) ? json.data : (json.data?.data || []);

  // 3. Build a difficulty filter bar + card list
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

  const placeholders = await fetchPlaceholders();
  const allLabel = placeholders.allFilter || 'All';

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
