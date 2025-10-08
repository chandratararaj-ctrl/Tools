window.includePartials = function includePartials() {
  const headerTarget = document.getElementById('header-include');
  const footerTarget = document.getElementById('footer-include');
  if (headerTarget) {
    fetch('header.html').then(r => r.text()).then(html => {
      headerTarget.innerHTML = html;
      const toggler = document.querySelector('.navbar-toggler');
      if (toggler && !toggler.hasAttribute('aria-label')) toggler.setAttribute('aria-label', 'Toggle navigation');
      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();
      const headerSearch = document.getElementById('headerSearch');
      const mainSearch = document.getElementById('toolSearch');
      if (headerSearch && mainSearch) {
        headerSearch.addEventListener('input', () => {
          mainSearch.value = headerSearch.value;
          filterTools(headerSearch.value);
        });
      }
    }).catch(console.error);
  }
  if (footerTarget) {
    fetch('footer.html').then(r => r.text()).then(html => {
      footerTarget.innerHTML = html;
      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();
    }).catch(console.error);
  }
};

function filterTools(query) {
  const q = (query || '').trim().toLowerCase();
  const cards = document.querySelectorAll('.tool-card');
  cards.forEach(card => {
    const text = (card.textContent || '').toLowerCase();
    const tags = (card.getAttribute('data-keywords') || '').toLowerCase();
    const matched = q === '' || text.includes(q) || tags.includes(q);
    const col = card.closest('.col');
    if (col) col.style.display = matched ? '' : 'none';
  });
}

window.setupSearchFilter = function setupSearchFilter() {
  const input = document.getElementById('toolSearch');
  if (!input) return;
  input.addEventListener('input', () => filterTools(input.value));
};

window.setupCategoryFilters = function setupCategoryFilters() {
  const chips = document.querySelectorAll('[data-filter-category]');
  if (!chips.length) return;
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const target = chip.getAttribute('data-filter-category');
      document.querySelectorAll('[data-filter-category]').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      document.querySelectorAll('.tool-grid').forEach(grid => {
        const show = target === 'all' || grid.getAttribute('data-category') === target;
        grid.closest('section').style.display = show ? '' : 'none';
      });
    });
  });
};


