// Shared product data
const PRODUCTS = [
  // Laptops
  {
    id: 1,
    name: 'Lenovo IdeaPad Slim 3',
    category: 'laptop',
    price: 45000,
    rating: 4.3,
    img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 2,
    name: 'HP Pavilion 15',
    category: 'laptop',
    price: 62000,
    rating: 4.6,
    img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 3,
    name: 'Dell Inspiron 14',
    category: 'laptop',
    price: 58000,
    rating: 4.4,
    img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 4,
    name: 'ASUS ROG Gaming Laptop',
    category: 'laptop',
    price: 95000,
    rating: 4.8,
    img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  // Phones
  {
    id: 5,
    name: 'Samsung Galaxy S23',
    category: 'phone',
    price: 78000,
    rating: 4.7,
    img: 'https://images.pexels.com/photos/6078121/pexels-photo-6078121.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 6,
    name: 'Apple iPhone 14',
    category: 'phone',
    price: 90000,
    rating: 4.9,
    img: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 7,
    name: 'OnePlus 12',
    category: 'phone',
    price: 55000,
    rating: 4.5,
    img: 'https://images.pexels.com/photos/6078121/pexels-photo-6078121.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 8,
    name: 'Redmi Note 13 Pro',
    category: 'phone',
    price: 28000,
    rating: 4.2,
    img: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  // Accessories
  {
    id: 9,
    name: 'Wireless Mouse',
    category: 'accessory',
    price: 1200,
    rating: 4.0,
    img: 'https://images.pexels.com/photos/5077043/pexels-photo-5077043.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 10,
    name: 'Mechanical Keyboard',
    category: 'accessory',
    price: 3500,
    rating: 4.5,
    img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 11,
    name: 'Bluetooth Earbuds',
    category: 'accessory',
    price: 2500,
    rating: 4.2,
    img: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 12,
    name: 'USB-C Hub 6-in-1',
    category: 'accessory',
    price: 2000,
    rating: 4.1,
    img: 'https://images.pexels.com/photos/5077043/pexels-photo-5077043.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  // Tablets
  {
    id: 13,
    name: 'Apple iPad Air',
    category: 'tablet',
    price: 65000,
    rating: 4.7,
    img: 'https://images.pexels.com/photos/196646/pexels-photo-196646.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 14,
    name: 'Samsung Galaxy Tab S9',
    category: 'tablet',
    price: 52000,
    rating: 4.5,
    img: 'https://images.pexels.com/photos/5081380/pexels-photo-5081380.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  // Monitors
  {
    id: 15,
    name: 'LG 27" IPS Monitor',
    category: 'monitor',
    price: 23000,
    rating: 4.4,
    img: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 16,
    name: 'Acer 24" Gaming Monitor',
    category: 'monitor',
    price: 19000,
    rating: 4.3,
    img: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  // Watches
  {
    id: 17,
    name: 'Apple Watch Series 9',
    category: 'watch',
    price: 45000,
    rating: 4.8,
    img: 'https://images.pexels.com/photos/267394/pexels-photo-267394.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 18,
    name: 'Noise Smartwatch',
    category: 'watch',
    price: 4000,
    rating: 4.1,
    img: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  updateCartCountBadge();

  if (page === 'home') {
    renderFeaturedProducts();
    initContactForm();
  } else if (page === 'products') {
    initProductsPage();
  } else if (page === 'cart') {
    renderCartPage();
  }
});

/* ================== CONTACT FORM (HOME PAGE) ================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const msgInput = document.getElementById('contactMsg');
  const status = document.getElementById('contactStatus');
  const contactList = document.getElementById('contactList');

  let messages = loadMessages();
  renderMessages(messages, contactList);

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const msg = msgInput.value.trim();

    if (!name || !email || !msg) {
      status.textContent = 'Please fill in all fields before sending.';
      status.style.color = '#e53935';
      return;
    }

    if (!validateEmail(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#e53935';
      return;
    }

    const newMessage = {
      id: Date.now(),
      name,
      email,
      msg,
      date: new Date().toLocaleString()
    };

    messages.push(newMessage);
    saveMessages(messages);
    renderMessages(messages, contactList);

    status.textContent = 'Thank you! Your (demo) message has been recorded.';
    status.style.color = '#2e7d32';
    form.reset();
  });
}

function validateEmail(email) {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email);
}

function loadMessages() {
  const data = localStorage.getItem('week5ContactMessages');
  return data ? JSON.parse(data) : [];
}

function saveMessages(messages) {
  localStorage.setItem('week5ContactMessages', JSON.stringify(messages));
}

function renderMessages(messages, container) {
  container.innerHTML = '';

  if (messages.length === 0) {
    const p = document.createElement('p');
    p.className = 'small-note';
    p.textContent = 'No messages submitted yet. Try sending one above!';
    container.appendChild(p);
    return;
  }

  const heading = document.createElement('h3');
  heading.textContent = 'Submitted Messages (Demo)';
  container.appendChild(heading);

  messages.slice().reverse().forEach(msg => {
    const box = document.createElement('div');
    box.className = 'contact-message';

    const title = document.createElement('p');
    title.innerHTML = `<strong>${msg.name}</strong> (${msg.email})`;

    const body = document.createElement('p');
    body.textContent = msg.msg;

    const date = document.createElement('p');
    date.className = 'contact-date';
    date.textContent = msg.date;

    box.appendChild(title);
    box.appendChild(body);
    box.appendChild(date);

    container.appendChild(box);
  });
}

/* ================== CART HELPERS ================== */
function loadCart() {
  const data = localStorage.getItem('week5Cart');
  return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
  localStorage.setItem('week5Cart', JSON.stringify(cart));
  updateCartCountBadge();
}

function updateCartCountBadge() {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  const cart = loadCart();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  let cart = loadCart();
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: product.id, quantity: 1 });
  }
  saveCart(cart);
  alert(product.name + ' added to cart.');
}

/* ================== HOME: FEATURED PRODUCTS ================== */
function renderFeaturedProducts() {
  const container = document.getElementById('featuredGrid');
  if (!container) return;

  const featured = PRODUCTS.slice(0, 4);
  container.innerHTML = '';
  featured.forEach(product => {
    const card = createProductCard(product);
    container.appendChild(card);
  });
}

/* ================== PRODUCTS PAGE ================== */
function initProductsPage() {
  const categoryFilter = document.getElementById('categoryFilter');
  const priceFilter = document.getElementById('priceFilter');
  const sortBySelect = document.getElementById('sortBy');
  const productGrid = document.getElementById('productGrid');

  function applyFiltersAndRender() {
    const categoryValue = categoryFilter.value;
    const priceValue = Number(priceFilter.value);
    const sortValue = sortBySelect.value;

    let filtered = [...PRODUCTS];

    if (categoryValue !== 'all') {
      filtered = filtered.filter(p => p.category === categoryValue);
    }

    if (priceValue > 0) {
      filtered = filtered.filter(p => p.price <= priceValue);
    }

    if (sortValue === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortValue === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortValue === 'rating-desc') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    renderProducts(filtered, productGrid);
  }

  categoryFilter.addEventListener('change', applyFiltersAndRender);
  priceFilter.addEventListener('change', applyFiltersAndRender);
  sortBySelect.addEventListener('change', applyFiltersAndRender);

  renderProducts(PRODUCTS, productGrid);
}

function renderProducts(products, container) {
  container.innerHTML = '';

  if (products.length === 0) {
    const msg = document.createElement('p');
    msg.textContent = 'No products found for the selected filters.';
    container.appendChild(msg);
    return;
  }

  products.forEach(product => {
    const card = createProductCard(product);
    container.appendChild(card);
  });
}

function createProductCard(product) {
  const div = document.createElement('div');
  div.className = 'product-card';

  const img = document.createElement('img');
  img.loading = 'lazy';
  img.src = product.img;
  img.alt = product.name;

  const title = document.createElement('h3');
  title.textContent = product.name;

  const details = document.createElement('p');
  details.textContent = `Category: ${capitalize(product.category)}`;

  const meta = document.createElement('p');
  meta.className = 'product-meta';
  meta.textContent = `Price: ₹${product.price} • Rating: ⭐ ${product.rating}`;

  const actions = document.createElement('div');
  actions.className = 'product-actions';

  const addBtn = document.createElement('button');
  addBtn.className = 'btn';
  addBtn.textContent = 'Add to Cart';
  addBtn.addEventListener('click', () => addToCart(product.id));

  actions.appendChild(addBtn);

  div.appendChild(img);
  div.appendChild(title);
  div.appendChild(details);
  div.appendChild(meta);
  div.appendChild(actions);

  return div;
}

/* ================== CART PAGE ================== */
function renderCartPage() {
  const container = document.getElementById('cartContainer');
  const summary = document.getElementById('cartSummary');
  if (!container || !summary) return;

  const cart = loadCart();

  container.innerHTML = '';
  summary.innerHTML = '';

  if (cart.length === 0) {
    container.innerHTML = '<p>Your cart is empty. Go to the Products page to add items.</p>';
    return;
  }

  let total = 0;

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if (!product) return;

    const row = document.createElement('div');
    row.className = 'cart-item';

    const title = document.createElement('div');
    title.className = 'cart-item-title';
    title.textContent = product.name;

    const priceEl = document.createElement('div');
    priceEl.textContent = '₹' + product.price;

    const qtyContainer = document.createElement('div');
    const qtyInput = document.createElement('input');
    qtyInput.type = 'number';
    qtyInput.min = '1';
    qtyInput.value = item.quantity;
    qtyInput.style.width = '60px';

    qtyInput.addEventListener('change', () => {
      let newQty = parseInt(qtyInput.value, 10);
      if (isNaN(newQty) || newQty <= 0) {
        newQty = 1;
        qtyInput.value = '1';
      }
      updateCartItemQuantity(product.id, newQty);
      renderCartPage();
    });

    qtyContainer.appendChild(qtyInput);

    const subtotalEl = document.createElement('div');
    const subtotal = product.price * item.quantity;
    subtotalEl.textContent = '₹' + subtotal;
    total += subtotal;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn secondary-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      removeCartItem(product.id);
      renderCartPage();
    });

    row.appendChild(title);
    row.appendChild(priceEl);
    row.appendChild(qtyContainer);
    row.appendChild(subtotalEl);
    row.appendChild(removeBtn);

    container.appendChild(row);
  });

  const totalP = document.createElement('p');
  totalP.innerHTML = '<strong>Total: ₹' + total + '</strong>';

  const info = document.createElement('p');
  info.textContent = 'This is a demo cart. No real payment is processed.';

  const clearBtn = document.createElement('button');
  clearBtn.className = 'btn secondary-btn';
  clearBtn.textContent = 'Clear Cart';
  clearBtn.addEventListener('click', () => {
    if (confirm('Clear all items from cart?')) {
      saveCart([]);
      renderCartPage();
    }
  });

  summary.appendChild(totalP);
  summary.appendChild(info);
  summary.appendChild(clearBtn);
}

function updateCartItemQuantity(productId, quantity) {
  let cart = loadCart();
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity = quantity;
  }
  saveCart(cart);
}

function removeCartItem(productId) {
  let cart = loadCart();
  cart = cart.filter(i => i.id !== productId);
  saveCart(cart);
}

/* ================== UTILS ================== */
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
