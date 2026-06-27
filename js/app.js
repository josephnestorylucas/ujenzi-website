/* ========================================
   UJENZI SOLVING – App Core
   ======================================== */

let SETTINGS = {};
let PRODUCTS = [];

async function loadData() {
  const [settingsRes, productsRes] = await Promise.all([
    fetch('data/settings.json'),
    fetch('data/products.json')
  ]);
  SETTINGS = await settingsRes.json();
  PRODUCTS = await productsRes.json();
}

function applySettings() {
  document.querySelectorAll('[data-company]').forEach(el => el.textContent = SETTINGS.company);
  document.querySelectorAll('[data-tagline]').forEach(el => el.textContent = SETTINGS.tagline);
  document.querySelectorAll('[data-phone]').forEach(el => {
    el.textContent = SETTINGS.phone;
    if (el.tagName === 'A') el.href = 'tel:' + SETTINGS.phone.replace(/\s/g, '');
  });
  document.querySelectorAll('[data-email]').forEach(el => {
    el.textContent = SETTINGS.email;
    if (el.tagName === 'A') el.href = 'mailto:' + SETTINGS.email;
  });
  document.querySelectorAll('[data-address]').forEach(el => el.textContent = SETTINGS.address);
  document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
    el.href = 'https://wa.me/' + SETTINGS.whatsapp;
  });
  document.querySelectorAll('[data-copyright]').forEach(el => el.textContent = SETTINGS.copyright);
  if (SETTINGS.businessHours) {
    document.querySelectorAll('[data-hours-weekdays]').forEach(el => el.textContent = SETTINGS.businessHours.weekdays);
    document.querySelectorAll('[data-hours-saturday]').forEach(el => el.textContent = SETTINGS.businessHours.saturday);
    document.querySelectorAll('[data-hours-sunday]').forEach(el => el.textContent = SETTINGS.businessHours.sunday);
  }
  if (SETTINGS.googleMaps) {
    document.querySelectorAll('[data-gmaps]').forEach(el => el.href = SETTINGS.googleMaps);
  }
  if (SETTINGS.facebook) {
    document.querySelectorAll('[data-facebook]').forEach(el => el.href = SETTINGS.facebook);
  }
  if (SETTINGS.instagram) {
    document.querySelectorAll('[data-instagram]').forEach(el => el.href = SETTINGS.instagram);
  }
}

function buildWhatsAppURL(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function productWhatsAppURL(product) {
  const phone = product.whatsapp || SETTINGS.whatsapp;
  const msg = `Hello,\n\nI would like to order:\n\nProduct: ${product.name}\nPrice: TZS ${product.price}\n\nPlease assist me.`;
  return buildWhatsAppURL(phone, msg);
}

function formatPrice(price) {
  return 'TZS ' + price;
}

/* ---- Navbar ---- */
function initNavbar() {
  const burger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* ---- Search Overlay ---- */
function initSearchOverlay() {
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-overlay-input');
  const resultsBox = document.getElementById('search-overlay-results');
  const closeBtn = document.getElementById('search-overlay-close');
  const openBtns = document.querySelectorAll('.nav-search-btn, .open-search');

  if (!overlay) return;

  openBtns.forEach(btn => btn.addEventListener('click', () => {
    overlay.classList.add('active');
    setTimeout(() => input && input.focus(), 100);
  }));

  closeBtn && closeBtn.addEventListener('click', closeSearch);
  overlay.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
  });

  function closeSearch() {
    overlay.classList.remove('active');
    if (input) input.value = '';
    if (resultsBox) resultsBox.innerHTML = '';
  }

  if (input) {
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      if (!q || q.length < 2) { resultsBox.innerHTML = ''; return; }
      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      ).slice(0, 8);
      resultsBox.innerHTML = matches.length
        ? matches.map(p => `
          <div class="search-result-item" onclick="openModal(${p.id}); document.getElementById('search-overlay').classList.remove('active');">
            <img class="search-result-img" src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='img/product01.png'">
            <div>
              <div class="search-result-name">${p.name}</div>
              <div class="search-result-cat">${p.category}</div>
            </div>
            <div class="search-result-price">${formatPrice(p.price)}</div>
          </div>`).join('')
        : '<p style="padding:16px;color:var(--gray);font-size:.87rem;">No products found.</p>';
    });
  }

  const goBtn = document.querySelector('.search-btn-go');
  if (goBtn && input) {
    goBtn.addEventListener('click', () => {
      const q = input.value.trim();
      if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
    });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        const q = input.value.trim();
        if (q) window.location.href = `products.html?q=${encodeURIComponent(q)}`;
      }
    });
  }
}

/* ---- Product Modal ---- */
function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  if (!overlay || !content) return;

  content.innerHTML = `
    <div class="modal-img-wrap">
      <img src="${product.image}" alt="${product.name}" onerror="this.src='img/product01.png'">
      <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
    </div>
    <div class="modal-body">
      <div class="modal-cat">${product.category}</div>
      <div class="modal-name">${product.name}</div>
      <p class="modal-desc">${product.description}</p>
      <div class="modal-price">${formatPrice(product.price)} <span>/ unit</span></div>
      ${product.available ? '<div class="modal-avail"><i class="fas fa-check-circle"></i> In Stock</div>' : '<div class="modal-avail" style="background:rgba(239,68,68,.1);color:#dc2626;"><i class="fas fa-times-circle"></i> Out of Stock</div>'}
      <a href="${productWhatsAppURL(product)}" target="_blank" class="btn-whatsapp-lg" style="margin-top:8px;">
        <i class="fab fa-whatsapp" style="font-size:1.3rem;"></i>
        Order on WhatsApp
      </a>
    </div>`;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* ---- Back to Top ---- */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---- Preloader ---- */
function hidePreloader() {
  const pre = document.getElementById('preloader');
  if (pre) {
    setTimeout(() => pre.classList.add('hidden'), 300);
  }
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', async () => {
  try {
    await loadData();
    applySettings();
    initNavbar();
    initSearchOverlay();
    initBackToTop();

    const modalOverlay = document.getElementById('modal-overlay');
    if (modalOverlay) {
      modalOverlay.addEventListener('click', e => {
        if (e.target === modalOverlay) closeModal();
      });
    }

    if (typeof initHomepage === 'function') initHomepage();
    if (typeof initProductsPage === 'function') initProductsPage();
    if (typeof initContactPage === 'function') initContactPage();

  } catch (err) {
    console.error('Failed to load data:', err);
  } finally {
    hidePreloader();
  }
});
