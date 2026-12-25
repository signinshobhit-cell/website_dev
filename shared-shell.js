/* Shared navigation and copyright behaviour. */
(() => {
function updateFooterYear() {
  const yearElements = document.querySelectorAll('.footer-year, #year');
  const currentYear = new Date().getFullYear();
  yearElements.forEach(el => {
    el.textContent = currentYear;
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
const init=()=>{updateFooterYear();initServicesDropdown();initNavbarTransparency();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
