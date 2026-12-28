// THE BROWN VANITY — Assignment 4 frontend
// Product data comes from the Express REST API; orders require a JWT login.
const API_BASE = '/api';
const CART_KEY = 'brownVanityCart';
const TOKEN_KEY = 'brownVanityToken';
let products = [];
let cart = JSON.parse(sessionStorage.getItem(CART_KEY) || '[]');

function authToken() { return localStorage.getItem(TOKEN_KEY); }
function saveCart() { sessionStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); }
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}
function formatPrice(price) { return 'Rs. ' + Number(price).toLocaleString('en-PK'); }
async function apiRequest(url, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (authToken()) headers.Authorization = 'Bearer ' + authToken();
  const response = await fetch(API_BASE + url, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

async function loadProducts() {
  try {
    products = await apiRequest('/products');
    renderProductGrid(products);
    showProductDetail();
  } catch (error) {
    console.error('Could not load products from API:', error);
    const loading = document.getElementById('loading-message');
    if (loading) loading.textContent = 'The collection could not be loaded. Make sure the backend and MongoDB are running, then refresh.';
    const detailLoading = document.getElementById('product-loading');
    if (detailLoading) detailLoading.textContent = 'Product details could not be loaded. Please try again.';
  }
}
function renderProductGrid(list) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const loading = document.getElementById('loading-message');
  if (loading) loading.hidden = true;
  grid.textContent = '';
  list.forEach(product => {
    const col = document.createElement('div'); col.className = 'col-12 col-sm-6 col-lg-3 product-col'; col.dataset.category = product.category;
    const article = document.createElement('article'); article.className = 'product-card';
    const imageLink = document.createElement('a'); imageLink.className = 'product-image-link'; imageLink.href = 'product.html?id=' + product.id;
    const image = document.createElement('img'); image.className = 'product-image'; image.src = product.image; image.alt = product.name; imageLink.appendChild(image);
    const info = document.createElement('div'); info.className = 'product-info';
    const h2 = document.createElement('h2'); const nameLink = document.createElement('a'); nameLink.href = imageLink.href; nameLink.textContent = product.name; h2.appendChild(nameLink);
    const category = document.createElement('p'); category.className = 'product-category'; category.textContent = product.category;
    const price = document.createElement('p'); price.className = 'product-price'; price.textContent = formatPrice(product.price);
    const button = document.createElement('button'); button.type = 'button'; button.className = 'btn btn-brown'; button.textContent = 'Add to Cart';
    button.addEventListener('click', () => { addToCart(product.id, 1); button.textContent = 'Added to Bag ✓'; setTimeout(() => button.textContent = 'Add to Cart', 1100); });
    info.append(h2, category, price, button); article.append(imageLink, info); col.appendChild(article); grid.appendChild(col);
  });
  const count = document.getElementById('product-count'); if (count) count.textContent = String(list.length).padStart(2, '0');
  applyProductFilters();
}
function addToCart(id, quantity) {
  const product = products.find(item => item.id === id); if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity });
  saveCart();
}
function applyProductFilters() {
  const grid = document.getElementById('product-grid'); if (!grid) return;
  const query = (document.getElementById('search-box')?.value || '').trim().toLowerCase();
  const active = document.querySelector('.filter-label.active'); const category = active ? active.dataset.category : 'All';
  let visible = 0;
  grid.querySelectorAll('.product-col').forEach(card => {
    const name = card.querySelector('h2').textContent.toLowerCase();
    const match = name.includes(query) && (category === 'All' || card.dataset.category === category);
    card.hidden = !match; if (match) visible++;
  });
  const noResults = document.getElementById('no-results'); if (noResults) noResults.hidden = visible !== 0;
}
function setupProductControls() {
  const search = document.getElementById('search-box'); if (search) search.addEventListener('input', applyProductFilters);
  document.querySelectorAll('.filter-label').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.filter-label').forEach(item => item.classList.remove('active')); button.classList.add('active'); applyProductFilters();
  }));
  const sort = document.getElementById('sort-btn'); if (sort) { let ascending = true; sort.addEventListener('click', () => {
    const ordered = products.slice().sort((a,b) => ascending ? a.price-b.price : b.price-a.price);
    sort.textContent = ascending ? 'Price: low to high ↑' : 'Price: high to low ↓'; ascending = !ascending; renderProductGrid(ordered);
  }); }
}
function showProductDetail() {
  const section = document.getElementById('product-detail'); if (!section) return;
  const id = Number(new URLSearchParams(location.search).get('id')) || 1;
  const product = products.find(item => item.id === id); const loading = document.getElementById('product-loading');
  if (!product) { if (loading) loading.textContent = 'This product could not be found. Please return to the collection.'; return; }
  if (loading) loading.hidden = true; section.hidden = false; document.title = product.name + ' | The Brown Vanity';
  document.getElementById('breadcrumb-name').textContent = product.name;
  document.getElementById('detail-image').src = product.image; document.getElementById('detail-image').alt = product.name;
  document.getElementById('detail-name').textContent = product.name; document.getElementById('detail-price').textContent = formatPrice(product.price);
  document.getElementById('detail-description').textContent = product.description;
  document.getElementById('long-description').textContent = 'Category: ' + product.category + '. ' + product.description;
  document.getElementById('detail-add').addEventListener('click', () => {
    const quantity = Number(document.getElementById('detail-quantity').value); addToCart(product.id, quantity);
    document.getElementById('detail-feedback').textContent = quantity + ' item(s) added to your bag.';
  });
}
function renderCartPage() {
  const host = document.getElementById('cart-items'); if (!host) return;
  host.textContent = ''; const empty = document.getElementById('empty-cart'); const summary = document.getElementById('cart-summary');
  empty.hidden = cart.length !== 0; summary.hidden = cart.length === 0;
  cart.forEach(item => {
    const row = document.createElement('article'); row.className = 'cart-row'; const img = document.createElement('img'); img.src = item.image; img.alt = item.name;
    const details = document.createElement('div'); details.className = 'cart-item-details'; const name = document.createElement('h2'); name.textContent = item.name;
    const price = document.createElement('p'); price.textContent = formatPrice(item.price); details.append(name, price);
    const label = document.createElement('label'); label.textContent = 'Quantity '; const input = document.createElement('input'); input.type = 'number'; input.min = '1'; input.max = '99'; input.value = item.quantity; input.className = 'cart-quantity';
    input.addEventListener('change', () => { item.quantity = Math.max(1, Math.min(99, Number(input.value) || 1)); saveCart(); renderCartPage(); renderCheckoutSummary(); }); label.appendChild(input);
    const line = document.createElement('strong'); line.className = 'cart-line-total'; line.textContent = formatPrice(item.price * item.quantity);
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'remove-button'; remove.textContent = 'Remove'; remove.addEventListener('click', () => { cart = cart.filter(x => x.id !== item.id); saveCart(); renderCartPage(); renderCheckoutSummary(); });
    row.append(img, details, label, line, remove); host.appendChild(row);
  });
  const total = cart.reduce((sum,item) => sum + item.price*item.quantity,0); document.getElementById('cart-total').textContent = formatPrice(total);
}
function renderCheckoutSummary() {
  const host = document.getElementById('checkout-summary'); if (!host) return; host.textContent = '';
  cart.forEach(item => { const p = document.createElement('p'); p.className = 'checkout-summary-line'; p.textContent = `${item.name} × ${item.quantity} — ${formatPrice(item.price*item.quantity)}`; host.appendChild(p); });
  const total = cart.reduce((sum,item) => sum + item.price*item.quantity,0); document.getElementById('checkout-total').textContent = formatPrice(total);
}
function setupAuthForms() {
  const register = document.getElementById('register-form');
  if (register) register.addEventListener('submit', async event => {
    event.preventDefault(); const feedback = document.getElementById('auth-feedback'); feedback.textContent = 'Creating your account…';
    try { const data = await apiRequest('/auth/register', { method:'POST', body:JSON.stringify({ name:document.getElementById('register-name').value.trim(), email:document.getElementById('register-email').value.trim(), password:document.getElementById('register-password').value }) });
      localStorage.setItem(TOKEN_KEY,data.token); localStorage.setItem('brownVanityUser',JSON.stringify(data.user)); feedback.textContent = 'Account created. You are now logged in.'; setTimeout(()=>location.href='index.html',700);
    } catch(error) { feedback.textContent = error.message; feedback.classList.add('error-text'); }
  });
  const login = document.getElementById('login-form');
  if (login) login.addEventListener('submit', async event => {
    event.preventDefault(); const feedback = document.getElementById('auth-feedback'); feedback.textContent = 'Signing in…';
    try { const data = await apiRequest('/auth/login', { method:'POST', body:JSON.stringify({ email:document.getElementById('login-email').value.trim(), password:document.getElementById('login-password').value }) });
      localStorage.setItem(TOKEN_KEY,data.token); localStorage.setItem('brownVanityUser',JSON.stringify(data.user)); feedback.textContent = 'Login successful.'; setTimeout(()=>location.href='index.html',700);
    } catch(error) { feedback.textContent = error.message; feedback.classList.add('error-text'); }
  });
}
function setupCheckoutValidation() {
  const form = document.getElementById('checkout-form'); if (!form) return;
  form.addEventListener('submit', async event => {
    event.preventDefault(); const feedback = document.getElementById('checkout-feedback');
    const name = document.getElementById('customer-name').value.trim(); const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim(); const address = document.getElementById('customer-address').value.trim();
    const emailOK = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); const phoneOK = /^(\+92|0)3\d{9}$/.test(phone);
    const errors = { name:name.length>=2?'':'Please enter your full name (at least 2 characters).', email:emailOK?'':'Please enter a valid email address.', phone:phoneOK?'':'Enter a valid Pakistani mobile number.', address:address.length>=8?'':'Please enter a complete delivery address (at least 8 characters).' };
    Object.keys(errors).forEach(field => { document.getElementById(field+'-error').textContent=errors[field]; document.getElementById('customer-'+field).classList.toggle('input-invalid',!!errors[field]); });
    if (Object.values(errors).some(Boolean)) { feedback.textContent='Please correct the highlighted fields.'; feedback.classList.add('error-text'); return; }
    if (!cart.length) { feedback.textContent='Your bag is empty. Add a product before checkout.'; feedback.classList.add('error-text'); return; }
    if (!authToken()) { feedback.textContent='Please log in or create an account before placing your order.'; feedback.classList.add('error-text'); return; }
    feedback.textContent='Submitting your order…'; feedback.classList.remove('error-text');
    try {
      const result = await apiRequest('/orders', { method:'POST', body:JSON.stringify({ items:cart.map(item=>({id:item.id,quantity:item.quantity})), customer:{name,email,phone,address} }) });
      feedback.textContent = `Thank you, ${name}! Your order #${result.order._id} has been saved. Total: ${formatPrice(result.order.total)}.`;
      cart=[]; saveCart(); renderCartPage(); renderCheckoutSummary(); form.reset();
    } catch(error) { feedback.textContent=error.message; feedback.classList.add('error-text'); if (error.message.toLowerCase().includes('token')) { localStorage.removeItem(TOKEN_KEY); } }
  });
}
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount(); setupProductControls(); setupAuthForms(); setupCheckoutValidation(); renderCartPage(); renderCheckoutSummary(); loadProducts();
});
