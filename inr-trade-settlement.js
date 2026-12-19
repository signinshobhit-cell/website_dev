(function () {
  const search = document.getElementById('srva-search');
  const country = document.getElementById('srva-country');
  const count = document.getElementById('srva-count');
  const empty = document.getElementById('srva-empty');
  if (!search || !country || !count || !empty) return;
  const sections = Array.from(document.querySelectorAll('.srva-country'));
  const aliases = {
    'United Arab Emirates': 'UAE',
    'United Kingdom': 'UK Britain',
    'United States': 'USA US America',
    'Hong Kong': 'Hongkong'
  };
  function filterDirectory() {
    const query = search.value.trim().toLocaleLowerCase();
    let total = 0;
    let countries = 0;
    sections.forEach(section => {
      let matches = 0;
      const countryMatch = !country.value || section.dataset.country === country.value;
      section.querySelectorAll('.srva-bank').forEach(bank => {
        const searchable = [section.dataset.country, aliases[section.dataset.country] || '', bank.textContent].join(' ').toLocaleLowerCase();
        const show = countryMatch && (!query || searchable.includes(query));
        bank.hidden = !show;
        if (show) matches++;
      });
      section.hidden = matches === 0;
      if (matches) countries++;
      total += matches;
    });
    count.textContent = `${total} bank listings across ${countries} countries and jurisdictions`;
    empty.hidden = total !== 0;
  }
  search.addEventListener('input', filterDirectory);
  country.addEventListener('change', filterDirectory);
  document.querySelectorAll('.srva-country-nav a').forEach(link => {
    link.addEventListener('click', () => {
      search.value = '';
      country.value = '';
      filterDirectory();
    });
  });
})();
