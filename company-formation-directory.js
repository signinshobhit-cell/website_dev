(function () {
  const search = document.getElementById('fd-search');
  const region = document.getElementById('fd-region-filter');
  const count = document.getElementById('fd-count');
  const empty = document.getElementById('fd-empty');
  if (!search || !region || !count || !empty) return;
  const cards = Array.from(document.querySelectorAll('.fd-card'));
  const aliases = {
    'United Kingdom': 'UK Britain', 'United States': 'USA US America',
    'United Arab Emirates': 'UAE', 'Dubai': 'UAE', 'Ajman Free Zone': 'UAE AFZ',
    'Hong Kong': 'Hongkong', 'North Macedonia': 'Macedonia'
  };
  function filter() {
    const query = search.value.trim().toLocaleLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const text = [card.textContent, aliases[card.dataset.name] || ''].join(' ').toLocaleLowerCase();
      const show = (!region.value || card.dataset.region === region.value) && (!query || text.includes(query));
      card.hidden = !show;
      if (show) visible++;
    });
    count.textContent = `${visible} of ${cards.length} locations shown`;
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input', filter);
  region.addEventListener('change', filter);
  function revealHash() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card || !card.classList.contains('fd-card')) return;
    search.value = '';
    region.value = '';
    filter();
    const details = card.querySelector('details');
    if (details) details.open = true;
  }
  window.addEventListener('hashchange', revealHash);
  revealHash();
})();
