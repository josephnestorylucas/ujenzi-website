/* ========================================
   UJENZI SOLVING – Admin Panel Logic
   ======================================== */

let products = [];
let settings = {};
let editingId = null;

async function loadData() {
  try {
    const [pr, sr] = await Promise.all([
      fetch('../data/products.json'),
      fetch('../data/settings.json')
    ]);
    products = await pr.json();
    settings = await sr.json();
  } catch (e) {
    products = JSON.parse(localStorage.getItem('ujenzi_products') || '[]');
    settings = JSON.parse(localStorage.getItem('ujenzi_settings') || '{}');
  }
}

function saveToStorage() {
  localStorage.setItem('ujenzi_products', JSON.stringify(products));
  localStorage.setItem('ujenzi_settings', JSON.stringify(settings));
}

/* ---- Navigation ---- */
function showPanel(name) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');
  document.querySelector(`[data-panel="${name}"]`).classList.add('active');
  document.getElementById('panel-title').textContent =
    name === 'dashboard' ? 'Dashboard' :
    name === 'products' ? 'All Products' :
    name === 'add-product' ? (editingId ? 'Edit Product' : 'Add New Product') :
    'Company Settings';

  if (name === 'products') renderProductsTable();
  if (name === 'settings') populateSettings();
  if (name === 'dashboard') updateDashboard();
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => showPanel(btn.dataset.panel));
});

/* ---- Dashboard ---- */
function updateDashboard() {
  document.getElementById('stat-products').textContent = products.length;
  document.getElementById('stat-cats').textContent = new Set(products.map(p => p.category)).size;
  document.getElementById('stat-wa').textContent = settings.whatsapp || '—';
  document.getElementById('stat-company').textContent = settings.company || '—';
}

/* ---- Products Table ---- */
function renderProductsTable() {
  const q = (document.getElementById('admin-search')?.value || '').toLowerCase();
  const filtered = q
    ? products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
    : products;

  const tbody = document.getElementById('products-tbody');
  tbody.innerHTML = filtered.length ? filtered.map(p => `
    <tr>
      <td><img src="../${p.image}" class="table-img" alt="${p.name}" onerror="this.src='../img/product01.png'"></td>
      <td><strong>${p.name}</strong></td>
      <td>${p.category}</td>
      <td>TZS ${p.price}</td>
      <td><span class="status-badge ${p.available ? 'status-in' : 'status-out'}">
        <i class="fas fa-${p.available ? 'check' : 'times'}"></i>
        ${p.available ? 'In Stock' : 'Out of Stock'}
      </span></td>
      <td class="actions-cell">
        <button class="btn-admin-edit" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i> Edit</button>
        <button class="btn-admin-danger" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i> Delete</button>
      </td>
    </tr>`).join('')
  : '<tr><td colspan="6" style="text-align:center;color:var(--gray);padding:32px">No products found.</td></tr>';
}

/* ---- Product Form ---- */
document.getElementById('product-form').addEventListener('submit', e => {
  e.preventDefault();
  const newProduct = {
    id: editingId || (products.length ? Math.max(...products.map(p => p.id)) + 1 : 1),
    name:      document.getElementById('pf-name').value.trim(),
    description: document.getElementById('pf-desc').value.trim(),
    price:     document.getElementById('pf-price').value.trim(),
    category:  document.getElementById('pf-category').value,
    image:     document.getElementById('pf-image').value.trim() || 'img/product01.png',
    whatsapp:  document.getElementById('pf-whatsapp').value.trim() || settings.whatsapp,
    available: document.getElementById('pf-available').checked,
    featured:  false,
  };

  if (editingId) {
    const idx = products.findIndex(p => p.id === editingId);
    if (idx !== -1) products[idx] = newProduct;
    showToast('Product updated successfully!', 'success');
  } else {
    products.push(newProduct);
    showToast('Product added successfully!', 'success');
  }

  saveToStorage();
  resetProductForm();
  updateDashboard();
});

function editProduct(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  editingId = id;
  document.getElementById('pf-id').value = id;
  document.getElementById('pf-name').value = p.name;
  document.getElementById('pf-desc').value = p.description;
  document.getElementById('pf-price').value = p.price;
  document.getElementById('pf-category').value = p.category;
  document.getElementById('pf-image').value = p.image;
  document.getElementById('pf-whatsapp').value = p.whatsapp || '';
  document.getElementById('pf-available').checked = p.available !== false;
  document.getElementById('product-form-title').textContent = 'Edit Product';
  document.getElementById('pf-submit').innerHTML = '<i class="fas fa-save"></i> Update Product';
  showPanel('add-product');
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  products = products.filter(p => p.id !== id);
  saveToStorage();
  renderProductsTable();
  updateDashboard();
  showToast('Product deleted.', 'error');
}

function resetProductForm() {
  editingId = null;
  document.getElementById('product-form').reset();
  document.getElementById('product-form-title').textContent = 'Add New Product';
  document.getElementById('pf-submit').innerHTML = '<i class="fas fa-save"></i> Save Product';
}

/* ---- Settings ---- */
function populateSettings() {
  document.getElementById('sf-company').value  = settings.company   || '';
  document.getElementById('sf-tagline').value  = settings.tagline   || '';
  document.getElementById('sf-phone').value    = settings.phone     || '';
  document.getElementById('sf-whatsapp').value = settings.whatsapp  || '';
  document.getElementById('sf-email').value    = settings.email     || '';
  document.getElementById('sf-address').value  = settings.address   || '';
  document.getElementById('sf-facebook').value = settings.facebook  || '';
  document.getElementById('sf-instagram').value= settings.instagram || '';
  document.getElementById('sf-gmaps').value    = settings.googleMaps|| '';
  if (settings.businessHours) {
    document.getElementById('sf-hours-wd').value  = settings.businessHours.weekdays  || '';
    document.getElementById('sf-hours-sat').value = settings.businessHours.saturday  || '';
  }
}

document.getElementById('settings-form').addEventListener('submit', e => {
  e.preventDefault();
  settings.company    = document.getElementById('sf-company').value.trim();
  settings.tagline    = document.getElementById('sf-tagline').value.trim();
  settings.phone      = document.getElementById('sf-phone').value.trim();
  settings.whatsapp   = document.getElementById('sf-whatsapp').value.trim();
  settings.email      = document.getElementById('sf-email').value.trim();
  settings.address    = document.getElementById('sf-address').value.trim();
  settings.facebook   = document.getElementById('sf-facebook').value.trim();
  settings.instagram  = document.getElementById('sf-instagram').value.trim();
  settings.googleMaps = document.getElementById('sf-gmaps').value.trim();
  settings.businessHours = {
    weekdays:  document.getElementById('sf-hours-wd').value.trim(),
    saturday:  document.getElementById('sf-hours-sat').value.trim(),
    sunday:    settings.businessHours?.sunday || 'Sun: Closed',
  };
  saveToStorage();
  showToast('Settings saved!', 'success');
});

/* ---- Export JSON ---- */
function exportJSON() {
  const blob = new Blob([JSON.stringify(products, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'products.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('products.json exported!', 'success');
}

function exportSettingsJSON() {
  const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'settings.json'; a.click();
  URL.revokeObjectURL(url);
  showToast('settings.json exported!', 'success');
}

/* ---- Toast ---- */
function showToast(msg, type = '') {
  const t = document.getElementById('admin-toast');
  t.textContent = msg;
  t.className = 'admin-toast show ' + type;
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ---- Date ---- */
function setDate() {
  const el = document.getElementById('admin-date');
  if (el) el.textContent = new Date().toLocaleDateString('en-GB', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
}

/* ---- Init ---- */
(async () => {
  await loadData();
  updateDashboard();
  setDate();

  const stored = localStorage.getItem('ujenzi_products');
  if (stored) {
    try { products = JSON.parse(stored); } catch (_) {}
  }
  const storedS = localStorage.getItem('ujenzi_settings');
  if (storedS) {
    try { settings = JSON.parse(storedS); } catch (_) {}
  }

  updateDashboard();
})();
