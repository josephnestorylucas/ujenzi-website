/* ========================================
   UJENZI SOLVING – Products Renderer
   ======================================== */

const CATEGORY_ICONS = {
  'Cement':    'fas fa-industry',
  'Steel':     'fas fa-grip-lines',
  'Paint':     'fas fa-paint-roller',
  'Roofing':   'fas fa-home',
  'Tiles':     'fas fa-th-large',
  'Electrical':'fas fa-bolt',
  'Plumbing':  'fas fa-faucet',
  'Tools':     'fas fa-tools',
  'Water Tanks':'fas fa-water',
  'Doors':     'fas fa-door-open',
  'Windows':   'fas fa-window-maximize',
  'Pipes':     'fas fa-minus',
  'Blocks':    'fas fa-cube',
  'Aggregates':'fas fa-mountain',
  'Safety Equipment': 'fas fa-hard-hat',
};

function getCategoryIcon(cat) {
  return CATEGORY_ICONS[cat] || 'fas fa-box';
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img-wrap" onclick="openModal(${product.id})">
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='img/product01.png'">
      <span class="product-cat-badge">${product.category}</span>
    </div>
    <div class="product-body">
      <div class="product-name" onclick="openModal(${product.id})">${product.name}</div>
      <div class="product-desc">${product.description}</div>
      <div class="product-price">${formatPrice(product.price)} <span>/ unit</span></div>
      <div class="product-footer">
        <a href="${productWhatsAppURL(product)}" target="_blank" class="btn-whatsapp" onclick="event.stopPropagation()">
          <i class="fab fa-whatsapp"></i> Order on WhatsApp
        </a>
      </div>
    </div>`;
  return card;
}

function getCategories() {
  const cats = [...new Set(PRODUCTS.map(p => p.category))];
  return cats.sort();
}

/* ---- Homepage ---- */
function initHomepage() {
  renderCategoryCards();
  renderHomeProductSections();
}

function renderCategoryCards() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;
  const cats = getCategories();
  const counts = {};
  PRODUCTS.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
  grid.innerHTML = cats.map(cat => `
    <div class="cat-card" onclick="window.location.href='products.html?cat=${encodeURIComponent(cat)}'">
      <div class="cat-icon"><i class="${getCategoryIcon(cat)}"></i></div>
      <div class="cat-name">${cat}</div>
      <div class="cat-count">${counts[cat]} item${counts[cat] !== 1 ? 's' : ''}</div>
    </div>`).join('');
}

function renderHomeProductSections() {
  const container = document.getElementById('products-by-cat');
  if (!container) return;
  const cats = getCategories();
  container.innerHTML = '';

  cats.forEach(cat => {
    const catProducts = PRODUCTS.filter(p => p.category === cat).slice(0, 8);
    if (!catProducts.length) return;

    const section = document.createElement('div');
    section.className = 'cat-section';
    section.id = 'cat-' + cat.toLowerCase().replace(/\s+/g, '-');
    section.innerHTML = `
      <div class="cat-section-header">
        <div class="cat-section-title">${cat}</div>
        <a href="products.html?cat=${encodeURIComponent(cat)}" class="view-all">
          View All <i class="fas fa-arrow-right"></i>
        </a>
      </div>
      <div class="products-grid"></div>`;

    const grid = section.querySelector('.products-grid');
    catProducts.forEach(p => grid.appendChild(createProductCard(p)));
    container.appendChild(section);
  });
}

/* ---- Products Page ---- */
function initProductsPage() {
  const filterBar = document.getElementById('filter-bar');
  if (!filterBar) return;

  const cats = getCategories();
  const filterCats = document.getElementById('filter-cats');
  if (filterCats) {
    filterCats.innerHTML = `<button class="filter-btn active" data-cat="all">All</button>` +
      cats.map(c => `<button class="filter-btn" data-cat="${c}">${c}</button>`).join('');

    filterCats.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterCats.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  }

  const searchInput = document.getElementById('products-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('cat');
  const urlQ   = params.get('q');

  if (urlCat && filterCats) {
    const btn = filterCats.querySelector(`[data-cat="${urlCat}"]`);
    if (btn) {
      filterCats.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
  }
  if (urlQ && searchInput) {
    searchInput.value = urlQ;
  }

  applyFilters();
}

function applyFilters() {
  const activeBtn = document.querySelector('#filter-cats .filter-btn.active');
  const activeCat = activeBtn ? activeBtn.dataset.cat : 'all';
  const searchInput = document.getElementById('products-search-input');
  const q = searchInput ? searchInput.value.trim().toLowerCase() : '';

  let filtered = PRODUCTS;
  if (activeCat !== 'all') filtered = filtered.filter(p => p.category === activeCat);
  if (q) filtered = filtered.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );

  const grid = document.getElementById('products-full-grid');
  const countEl = document.getElementById('products-count');
  if (!grid) return;

  if (countEl) {
    countEl.innerHTML = `Showing <strong>${filtered.length}</strong> product${filtered.length !== 1 ? 's' : ''} ${activeCat !== 'all' ? 'in <strong>' + activeCat + '</strong>' : ''}`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column:1/-1">
        <i class="fas fa-search-minus"></i>
        <h3 style="margin-bottom:8px;font-family:var(--font-head)">No products found</h3>
        <p>Try a different search or category.</p>
      </div>`;
    return;
  }

  grid.innerHTML = '';
  filtered.forEach(p => grid.appendChild(createProductCard(p)));
}
