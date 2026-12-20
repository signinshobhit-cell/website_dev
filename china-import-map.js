(function () {
  const mapHost = document.getElementById('china-interactive-map');
  const grid = document.querySelector('.china-market-grid');
  const search = document.getElementById('market-search');
  const count = document.getElementById('market-result-count');
  if (!mapHost || !grid || !search || !count) return;
  const cards = [...grid.querySelectorAll('.china-market-card')];
  const ns = 'http://www.w3.org/2000/svg';
  const markers = [];

  function focusMarket(card) {
    if (card.hidden) {
      search.value = '';
      filterMarkets();
    }
    cards.forEach(item => item.classList.toggle('is-selected', item === card));
    markers.forEach(marker => marker.setAttribute('aria-current', marker.dataset.target === card.id ? 'location' : 'false'));
  }
  function filterMarkets() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const show = card.textContent.toLocaleLowerCase().includes(query);
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = query ? `${visible} of ${cards.length} markets match “${search.value.trim()}”` : `Showing all ${cards.length} sourcing markets`;
    markers.forEach(marker => {
      const card = document.getElementById(marker.dataset.target);
      marker.classList.toggle('is-filtered', Boolean(card && card.hidden));
    });
  }
  search.addEventListener('input', filterMarkets);

  const svg = mapHost.querySelector('svg');
  if (!svg) return;
  svg.setAttribute('role', 'group');
  svg.setAttribute('aria-label', 'Map of China with selectable sourcing market locations');
  const group = document.createElementNS(ns, 'g');
  group.setAttribute('class', 'interactive-market-markers');
  cards.forEach((card, index) => {
    const lat = Number(card.dataset.lat), lon = Number(card.dataset.lon);
    const offsets = { 'market-guzhen': [-12, -10], 'market-longrui': [12, -10], 'market-chenghai': [-10, 11], 'market-chaozhou': [12, 11] };
    const [dx, dy] = offsets[card.id] || [0, 0];
    const x = 40 + (lon - 73.7) * 10.45 + dx;
    const y = 25 + (53.5 - lat) * 13.4 + dy;
    const link = document.createElementNS(ns, 'a');
    link.setAttribute('href', `#${card.id}`);
    link.setAttribute('class', 'map-market-marker');
    link.setAttribute('aria-label', `View ${card.querySelector('h3').textContent} market profile`);
    link.dataset.target = card.id;
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', x); circle.setAttribute('cy', y); circle.setAttribute('r', 12);
    const number = document.createElementNS(ns, 'text');
    number.setAttribute('x', x); number.setAttribute('y', y + 4);
    number.textContent = String(index + 1);
    link.append(circle, number);
    link.addEventListener('click', () => focusMarket(card));
    link.addEventListener('focus', () => focusMarket(card));
    group.append(link);
    markers.push(link);
  });
  svg.append(group);
  const key = document.createElement('div');
  key.className = 'china-map-key';
  key.innerHTML = '<strong>Market locations</strong>' + cards.map((card, index) => `<a href="#${card.id}" data-target="${card.id}"><span>${index + 1}</span>${card.querySelector('h3').textContent}</a>`).join('');
  mapHost.append(key);
  key.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    const card = document.getElementById(link.dataset.target);
    if (card) focusMarket(card);
  }));
})();
