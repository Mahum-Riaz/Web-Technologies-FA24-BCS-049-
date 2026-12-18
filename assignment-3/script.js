// THE BROWN VANITY — Assignment 3
// Product data is fetched from products.json. Cart data is kept in an array
// and synchronised with sessionStorage so it survives navigation between pages.

const CART_KEY = 'brownVanityCart';
let products = [];
let cart = JSON.parse(sessionStorage.getItem(CART_KEY)) || [];

function saveCart() {
  sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);
  document.querySelectorAll('.cart-count').forEach(function (element) {
    element.textContent = count;
  });
}

function formatPrice(price) {
  return 'Rs. ' + Number(price).toLocaleString('en-PK');
}

async function loadProducts() {
  try {
    const response = await fetch('products.json');
    if (!response.ok) {
      throw new Error('Products could not be loaded. HTTP status: ' + response.status);
    }
    products = await response.json();
    renderProductGrid(products);
    showProductDetail();
  } catch (error) {
    console.error('Error loading products:', error);
    const loadingMessage = document.getElementById('loading-message');
    if (loadingMessage) loadingMessage.textContent = 'Sorry, the collection could not be loaded. Please refresh the page.';
    const productLoading = document.getElementById('product-loading');
    if (productLoading) productLoading.textContent = 'Sorry, this product could not be loaded.';
  }
}

function renderProductGrid(list) {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const loadingMessage = document.getElementById('loading-message');
  if (loadingMessage) loadingMessage.hidden = true;
  grid.textContent = '';
  list.forEach(function (product) {
    const column = document.createElement('div');
    column.className = 'col-12 col-sm-6 col-lg-3 product-col';
    column.dataset.category = product.category;

    const article = document.createElement('article');
    article.className = 'product-card';
    const imageLink = document.createElement('a');
    imageLink.className = 'product-image-link';
    imageLink.href = 'product.html?id=' + product.id;
    const image = document.createElement('img');
    image.className = 'product-image';
    image.src = product.image;
    image.alt = product.name;
    imageLink.appendChild(image);

    const info = document.createElement('div');
    info.className = 'product-info';
    const name = document.createElement('h2');
    const nameLink = document.createElement('a');
    nameLink.href = 'product.html?id=' + product.id;
    nameLink.textContent = product.name;
    name.appendChild(nameLink);
    const category = document.createElement('p');
    category.className = 'product-category';
    category.textContent = product.category;
    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = formatPrice(product.price);
    const addButton = document.createElement('button');
    addButton.className = 'btn btn-brown';
    addButton.type = 'button';
    addButton.textContent = 'Add to Cart';
    addButton.addEventListener('click', function () {
      addToCart(product.id, 1);
      addButton.textContent = 'Added to Bag ✓';
      window.setTimeout(function () { addButton.textContent = 'Add to Cart'; }, 1100);
    });

    info.appendChild(name);
    info.appendChild(category);
    info.appendChild(price);
    info.appendChild(addButton);
    article.appendChild(imageLink);
    article.appendChild(info);
    column.appendChild(article);
    grid.appendChild(column);
  });
  const count = document.getElementById('product-count');
  if (count) count.textContent = String(list.length).padStart(2, '0');
  applyProductFilters();
}

function addToCart(productId, quantity) {
  const product = products.find(function (item) { return item.id === productId; });
  if (!product) return;
  const existingItem = cart.find(function (item) { return item.id === productId; });
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: quantity });
  }
  saveCart();
}

function applyProductFilters() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const searchBox = document.getElementById('search-box');
  const query = searchBox ? searchBox.value.trim().toLowerCase() : '';
  const activeFilter = document.querySelector('.filter-label.active');
  const category = activeFilter ? activeFilter.dataset.category : 'All';
  let visibleCount = 0;
  grid.querySelectorAll('.product-col').forEach(function (card) {
    const name = card.querySelector('h2').textContent.toLowerCase();
    const matchesName = name.includes(query);
    const matchesCategory = category === 'All' || card.dataset.category === category;
    card.hidden = !(matchesName && matchesCategory);
    if (matchesName && matchesCategory) visibleCount++;
  });
  const noResults = document.getElementById('no-results');
  if (noResults) noResults.hidden = visibleCount !== 0;
}

function setupProductControls() {
  const searchBox = document.getElementById('search-box');
  if (searchBox) searchBox.addEventListener('input', applyProductFilters);
  document.querySelectorAll('.filter-label').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('.filter-label').forEach(function (item) { item.classList.remove('active'); });
      button.classList.add('active');
      applyProductFilters();
    });
  });
  const sortButton = document.getElementById('sort-btn');
  if (sortButton) {
    let ascending = true;
    sortButton.addEventListener('click', function () {
      const sortedProducts = products.slice().sort(function (a, b) {
        return ascending ? a.price - b.price : b.price - a.price;
      });
      sortButton.textContent = ascending ? 'Sort by price: low to high ↑' : 'Sort by price: high to low ↓';
      ascending = !ascending;
      renderProductGrid(sortedProducts);
    });
  }
}

function showProductDetail() {
  const detailSection = document.getElementById('product-detail');
  if (!detailSection) return;
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get('id')) || 1;
  const product = products.find(function (item) { return item.id === productId; });
  const loading = document.getElementById('product-loading');
  if (!product) {
    if (loading) loading.textContent = 'This product could not be found. Please return to the collection.';
    return;
  }
  if (loading) loading.hidden = true;
  detailSection.hidden = false;
  document.title = product.name + ' | The Brown Vanity';
  document.getElementById('breadcrumb-name').textContent = product.name;
  document.getElementById('detail-image').src = product.image;
  document.getElementById('detail-image').alt = product.name;
  document.getElementById('detail-name').textContent = product.name;
  document.getElementById('detail-price').textContent = formatPrice(product.price);
  document.getElementById('detail-description').textContent = product.description;
  document.getElementById('long-description').textContent = 'Category: ' + product.category + '. ' + product.description;
  document.getElementById('detail-add').addEventListener('click', function () {
    const quantity = Number(document.getElementById('detail-quantity').value);
    addToCart(product.id, quantity);
    document.getElementById('detail-feedback').textContent = quantity + ' item(s) added to your bag.';
  });
}

function renderCartPage() {
  const cartItems = document.getElementById('cart-items');
  if (!cartItems) return;
  cartItems.textContent = '';
  const emptyMessage = document.getElementById('empty-cart');
  const summary = document.getElementById('cart-summary');
  emptyMessage.hidden = cart.length !== 0;
  summary.hidden = cart.length === 0;

  cart.map(function (item) {
    const row = document.createElement('article');
    row.className = 'cart-row';
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = item.name;
    const details = document.createElement('div');
    details.className = 'cart-item-details';
    const name = document.createElement('h2');
    name.textContent = item.name;
    const price = document.createElement('p');
    price.textContent = formatPrice(item.price);
    details.appendChild(name);
    details.appendChild(price);
    const quantityLabel = document.createElement('label');
    quantityLabel.textContent = 'Quantity ';
    const quantityInput = document.createElement('input');
    quantityInput.type = 'number';
    quantityInput.min = '1';
    quantityInput.max = '99';
    quantityInput.value = item.quantity;
    quantityInput.className = 'cart-quantity';
    quantityInput.setAttribute('aria-label', 'Quantity for ' + item.name);
    quantityInput.addEventListener('change', function () {
      const newQuantity = Math.max(1, Math.min(99, Number(quantityInput.value) || 1));
      item.quantity = newQuantity;
      saveCart();
      renderCartPage();
    });
    quantityLabel.appendChild(quantityInput);
    const lineTotal = document.createElement('strong');
    lineTotal.className = 'cart-line-total';
    lineTotal.textContent = formatPrice(item.price * item.quantity);
    const removeButton = document.createElement('button');
    removeButton.type = 'button';
    removeButton.className = 'remove-button';
    removeButton.textContent = 'Remove';
    removeButton.addEventListener('click', function () {
      cart = cart.filter(function (cartItem) { return cartItem.id !== item.id; });
      saveCart();
      renderCartPage();
      renderCheckoutSummary();
    });
    row.appendChild(image);
    row.appendChild(details);
    row.appendChild(quantityLabel);
    row.appendChild(lineTotal);
    row.appendChild(removeButton);
    cartItems.appendChild(row);
  });
  const total = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
  document.getElementById('cart-total').textContent = formatPrice(total);
}

function renderCheckoutSummary() {
  const summary = document.getElementById('checkout-summary');
  if (!summary) return;
  summary.textContent = '';
  cart.forEach(function (item) {
    const line = document.createElement('p');
    line.className = 'checkout-summary-line';
    line.textContent = item.name + ' × ' + item.quantity + ' — ' + formatPrice(item.price * item.quantity);
    summary.appendChild(line);
  });
  const total = cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
  document.getElementById('checkout-total').textContent = formatPrice(total);
}

function setupCheckoutValidation() {
  const form = document.getElementById('checkout-form');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('customer-name').value.trim();
    const email = document.getElementById('customer-email').value.trim();
    const phone = document.getElementById('customer-phone').value.trim();
    const address = document.getElementById('customer-address').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phonePattern = /^(\+92|0)3\d{9}$/;
    const errors = {
      name: name.length >= 2 ? '' : 'Please enter your full name (at least 2 characters).',
      email: emailPattern.test(email) ? '' : 'Please enter a valid email address, for example name@example.com.',
      phone: phonePattern.test(phone) ? '' : 'Enter a valid Pakistani mobile number, e.g. 03XXXXXXXXX or +923XXXXXXXXX.',
      address: address.length >= 8 ? '' : 'Please enter a complete delivery address (at least 8 characters).'
    };
    Object.keys(errors).forEach(function (field) {
      document.getElementById(field + '-error').textContent = errors[field];
      document.getElementById('customer-' + field).classList.toggle('input-invalid', errors[field] !== '');
    });
    const hasErrors = Object.values(errors).some(function (message) { return message !== ''; });
    const feedback = document.getElementById('checkout-feedback');
    if (hasErrors) {
      feedback.textContent = 'Please correct the highlighted fields before submitting.';
      feedback.classList.add('error-text');
      return;
    }
    if (cart.length === 0) {
      feedback.textContent = 'Your bag is empty. Add a product before checkout.';
      feedback.classList.add('error-text');
      return;
    }
    feedback.classList.remove('error-text');
    feedback.textContent = 'Thank you, ' + name + '! Your demo order has been validated successfully. No real payment or order has been placed.';
    cart = [];
    saveCart();
    renderCheckoutSummary();
  });
}

document.addEventListener('DOMContentLoaded', function () {
  updateCartCount();
  setupProductControls();
  setupCheckoutValidation();
  renderCartPage();
  renderCheckoutSummary();
  loadProducts();
});
