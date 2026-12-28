/* Shared navigation and copyright behaviour. */
(() => {
function updateFooterYear() {
  const yearElements = document.querySelectorAll('.footer-year, #year');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => {
    el.textContent = currentYear;
  });
}
function initFooterSocialLinks() {
  const profiles = [
    { name: 'YouTube', href: 'https://www.youtube.com/@yuvglobal', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.8V8.2l6.6 3.8-6.6 3.8Z" fill="currentColor"/></svg>' },
    { name: 'Instagram', href: 'https://www.instagram.com/yuvglobal_/', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.8" cy="6.5" r="1.2" fill="currentColor"/></svg>' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/yuvglobal', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8.5A2 2 0 1 0 5 4.5a2 2 0 0 0 0 4ZM3.3 10h3.4v10H3.3zM8.5 10h3.3v1.4h.1a3.6 3.6 0 0 1 3.2-1.7c3.4 0 4 2.2 4 5.1V20h-3.4v-4.6c0-1.1 0-2.6-1.7-2.6s-2 1.2-2 2.5V20H8.5z" fill="currentColor"/></svg>' },
    { name: 'Reddit', href: 'https://www.reddit.com/user/Yuvgloball/', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.2 16.2 5l.8 2.7a7.2 7.2 0 0 1 2.1 1.1 1.8 1.8 0 1 1 1.2 3.2c0 3.4-3.7 6.1-8.3 6.1s-8.3-2.7-8.3-6.1A1.8 1.8 0 1 1 5 8.8a7.2 7.2 0 0 1 2.1-1.1l.8-2.7L12 4.2Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="11" r=".9" fill="currentColor"/><circle cx="15" cy="11" r=".9" fill="currentColor"/><path d="M9 14c1.7 1.2 4.3 1.2 6 0" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="m12 4.2 1-2.4 2.5.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>' },
    { name: 'Facebook', href: 'https://www.facebook.com/Yuvglobal', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.3H7.7V13h2.7v8z" fill="currentColor"/></svg>' },
    { name: 'Quora', href: 'https://www.quora.com/profile/YuvGlobal', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 1 0 5.7 17.1l2.2 2.2 1.6-1.6-2.2-2.2A9.5 9.5 0 0 0 12 2.5Zm0 3.2a6.3 6.3 0 1 1 0 12.6 6.3 6.3 0 0 1 0-12.6Zm-1.1 2.2 3.3 6.1h-1.8l-3.3-6.1z" fill="currentColor"/></svg>' },
    { name: 'X', href: 'https://x.com/Yuvglobal', icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2.5h3.3L15 11.1l8.5 10.4h-6.7l-5.3-6.5-5.9 6.5H2.3l7.7-9L1.9 2.5h6.9l4.8 6zm-1.2 17.2h1.8L7.7 4.2H5.8z" fill="currentColor"/></svg>' }
  ];
  document.querySelectorAll('footer.footer').forEach(footer => {
    let social = footer.querySelector('.footer-social');
    if (!social) {
      const brand = footer.querySelector('.footer-grid > div');
      if (!brand) return;
      social = document.createElement('div');
      brand.append(social);
    }
    social.classList.add('footer-social');
    social.setAttribute('role', 'group');
    social.setAttribute('aria-label', 'Yuvglobal social media');
    social.innerHTML = profiles.map(profile => '<a href="' + profile.href + '" target="_blank" rel="noopener noreferrer" aria-label="Yuvglobal on ' + profile.name + '">' + profile.icon + '</a>').join('');
  });
}
function initServicesDropdown() {

  const dropdown = document.querySelector('.nav-dropdown');
  const toggle = document.querySelector('.nav-dropdown-toggle');

  if (!dropdown || !toggle) return;

  const servicesGrid = dropdown.querySelector('.services-dropdown-grid');
  if (servicesGrid && !servicesGrid.querySelector('[data-ygi-link]')) {
    const link = document.createElement('a');
    link.href = '/ygi/';
    link.className = 'service-dropdown-item';
    link.dataset.ygiLink = '';
    link.innerHTML = '<span><strong>YGI Logistics Platform</strong><small>Freight, clearance and yard workflows</small></span>';
    servicesGrid.append(link);
  }


  toggle.addEventListener('click', function(e) {

    e.preventDefault();
    e.stopPropagation();

    const isOpen = dropdown.classList.contains('open');

    dropdown.classList.toggle('open');

    toggle.setAttribute(
      'aria-expanded',
      String(!isOpen)
    );

  });


  /* Close when clicking outside */

  document.addEventListener('click', function(e) {

    if (!dropdown.contains(e.target)) {

      dropdown.classList.remove('open');

      toggle.setAttribute(
        'aria-expanded',
        'false'
      );

    }

  });


  /* Close when pressing Escape */

  document.addEventListener('keydown', function(e) {

    if (e.key === 'Escape') {

      dropdown.classList.remove('open');

      toggle.setAttribute(
        'aria-expanded',
        'false'
      );

      toggle.focus();

    }

  });

}
function initNavbarTransparency() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  let scheduled = false;
  const update = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 60);
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, {passive:true});
  window.addEventListener('pageshow', update);
  update();
}
const init=()=>{updateFooterYear();initFooterSocialLinks();initServicesDropdown();initNavbarTransparency();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
