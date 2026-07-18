// ---------- Datos de productos (demo) ----------
// Reemplaza esto con tus productos reales, o cárgalo desde tu backend/CMS.
// Precios en MXN.
const PRODUCTS = [
  { id: 'p1', name: 'AirPods Pro 2 (USB-C)', cat: 'audio', price: 4299, emoji: '🎧', img: 'https://images.unsplash.com/photo-1572569979132-b4f10c9ec185?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 5, reviews: 128, desc: 'Cancelación de ruido activa, audio espacial y estuche con carga USB-C.' },
  { id: 'p2', name: 'Logitech G Pro X Superlight 2', cat: 'computo', price: 2599, emoji: '🖱️', img: 'https://images.unsplash.com/photo-1616296425622-4560a2ad83de?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 5, reviews: 96, desc: 'Mouse gamer ultraligero, sensor de alta precisión y batería de larga duración.' },
  { id: 'p3', name: 'Apple Watch Series 9', cat: 'wearables', price: 8999, emoji: '⌚', img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 5, reviews: 64, desc: 'Monitoreo de salud avanzado, pantalla siempre activa y GPS integrado.' },
  { id: 'p4', name: 'Anker PowerCore 20,000mAh', cat: 'accesorios', price: 899, emoji: '🔋', img: 'https://images.unsplash.com/photo-1564286027179-588f75ac4ef2?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 4, reviews: 37, desc: 'Batería portátil de carga rápida para todos tus dispositivos.' },
  { id: 'p5', name: 'Sony WH-1000XM5 Noise Cancelling', cat: 'audio', price: 6499, emoji: '🎧', img: 'https://images.unsplash.com/photo-1713801129175-8e60c67e0412?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 5, reviews: 52, desc: 'La mejor cancelación de ruido del mercado, 30h de batería.' },
  { id: 'p6', name: 'Teclado Mecánico HyperX Alloy FPS', cat: 'gaming', price: 1699, emoji: '⌨️', img: 'https://images.unsplash.com/photo-1597638566411-4e4dc7854728?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 5, reviews: 41, desc: 'Switches mecánicos, retroiluminación RGB y estructura de acero.' },
  { id: 'p7', name: 'Foco inteligente ZyGlow', cat: 'hogar', price: 349, emoji: '💡', img: 'https://images.unsplash.com/photo-1675450696177-597653a995cc?fm=jpg&q=70&w=500&auto=format&fit=crop', rating: 4, reviews: 22, desc: '16 millones de colores, control por voz y app.' },
  { id: 'p8', name: 'Enchufe inteligente ZySwitch', cat: 'hogar', price: 299, emoji: '🔌', rating: 4, reviews: 18, desc: 'Enchufe WiFi con monitoreo de consumo eléctrico en tiempo real.' },
];

const CATEGORIES = [
  { cat: 'audio', name: 'Audífonos', sub: 'Sonido premium', icon: 'headphones' },
  { cat: 'computo', name: 'Mouse', sub: 'Precisión total', icon: 'mouse' },
  { cat: 'wearables', name: 'Smartwatches', sub: 'Tu día, conectado', icon: 'watch' },
  { cat: 'accesorios', name: 'Accesorios', sub: 'Potencia tu setup', icon: 'battery' },
  { cat: 'hogar', name: 'Hogar inteligente', sub: 'Vive cada detalle', icon: 'bulb' },
  { cat: 'gaming', name: 'Gaming', sub: 'Rendimiento extremo', icon: 'gamepad' },
];

// Íconos de línea (estilo Feather) para las tarjetas de categoría.
const CATEGORY_ICONS = {
  headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="5" height="7" rx="1.6"/><rect x="17" y="14" width="5" height="7" rx="1.6"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><line x1="12" y1="3" x2="12" y2="9"/>',
  watch: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 7V4h6v3M9 17v3h6v-3"/>',
  battery: '<rect x="3" y="8" width="16" height="8" rx="1.5"/><line x1="21" y1="10.5" x2="21" y2="13.5"/><path d="M7 12h2l1-2 2 4 1-2h2"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.45 1.1 1.2 1.1 2.2h5c0-1 .5-1.75 1.1-2.2A6 6 0 0 0 12 3z"/>',
  gamepad: '<path d="M6 11h4M8 9v4"/><circle cx="16.5" cy="10.5" r="0.9" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12.5" r="0.9" fill="currentColor" stroke="none"/><rect x="2" y="7" width="20" height="11" rx="5.5"/>',
};

const TESTIMONIOS = [
  { text: 'Excelente calidad y envío súper rápido. ZyVora ya es mi tienda favorita.', author: 'Andrés T.' },
  { text: '100% confiables, el producto llegó perfecto y bien empacado.', author: 'Mariana L.' },
  { text: 'Los mejores precios y atención increíble por WhatsApp.', author: 'Carlos R.' },
];

// ---------- Estado del carrito (en memoria) ----------
let cart = []; // [{id, qty}]

// ---------- Utilidades ----------
const fmt = (n) => `$${n.toLocaleString('es-MX')} MXN`;
const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
const findProduct = (id) => PRODUCTS.find(p => p.id === id);

function cartTotal() {
  return cart.reduce((sum, item) => {
    const p = findProduct(item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function cartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ---------- Render: catálogo ----------
function renderProducts(filter = 'todos') {
  const grid = document.getElementById('productGrid');
  const list = filter === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  grid.innerHTML = list.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-thumb" data-open="${p.id}">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : p.emoji}</div>
      <span class="product-cat">${p.cat}</span>
      <h3 class="product-name" data-open="${p.id}">${p.name}</h3>
      <div class="product-rating"><span class="stars">${stars(p.rating)}</span><span>(${p.reviews})</span></div>
      <div class="product-price-row">
        <span>
          ${p.oldPrice ? `<span class="product-price-old mono">${fmt(p.oldPrice)}</span>` : ''}
          <span class="product-price mono">${fmt(p.price)}</span>
        </span>
        <button class="add-btn" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button>
      </div>
    </article>
  `).join('');
}

// ---------- Render: categorías ----------
function renderCategories() {
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" data-cat="${c.cat}">
      <span class="category-icon"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${CATEGORY_ICONS[c.icon]}</svg></span>
      <div class="category-name">${c.name}</div>
      <div class="category-sub">${c.sub}</div>
    </div>
  `).join('');
}

// ---------- Render: testimonios ----------
function renderTestimonios() {
  const grid = document.getElementById('testimoniosGrid');
  grid.innerHTML = TESTIMONIOS.map(t => `
    <div class="testimonio-card">
      <div class="testimonio-stars">${stars(5)}</div>
      <p class="testimonio-text">"${t.text}"</p>
      <p class="testimonio-author">— ${t.author}</p>
    </div>
  `).join('');
}

// ---------- Render: carrito ----------
function renderCart() {
  const wrap = document.getElementById('cartItems');
  document.getElementById('cartCount').textContent = cartCount();
  document.getElementById('cartTotal').textContent = fmt(cartTotal());

  if (cart.length === 0) {
    wrap.innerHTML = `<p class="cart-empty">Tu carrito está vacío.</p>`;
    return;
  }

  wrap.innerHTML = cart.map(item => {
    const p = findProduct(item.id);
    if (!p) return '';
    return `
      <div class="cart-item" data-id="${p.id}">
        <div class="cart-item-thumb">${p.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price mono">${fmt(p.price * item.qty)}</div>
          <div class="cart-qty">
            <button class="qty-btn" data-qty="dec" data-id="${p.id}">−</button>
            <span class="mono">${item.qty}</span>
            <button class="qty-btn" data-qty="inc" data-id="${p.id}">+</button>
          </div>
          <button class="remove-btn" data-remove="${p.id}">Eliminar</button>
        </div>
      </div>
    `;
  }).join('');
}

// ---------- Acciones del carrito ----------
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  renderCart();
}

// ---------- Drawer del carrito ----------
const cartDrawer = document.getElementById('cartDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');

function openCart() {
  cartDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
}
function closeCart() {
  cartDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

// ---------- Modal de producto ----------
const productModal = document.getElementById('productModal');
const productModalContent = document.getElementById('productModalContent');

function openProductModal(id) {
  const p = findProduct(id);
  if (!p) return;
  productModalContent.innerHTML = `
    <button class="icon-btn modal-close" id="productModalClose" aria-label="Cerrar">✕</button>
    <div class="product-thumb">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : p.emoji}</div>
    <span class="product-cat">${p.cat}</span>
    <h3>${p.name}</h3>
    <p class="product-price mono">${fmt(p.price)}</p>
    <p class="product-modal-desc">${p.desc}</p>
    <button class="btn btn-primary btn-block" data-add="${p.id}">Agregar al carrito</button>
  `;
  productModal.classList.add('open');
  document.getElementById('productModalClose').addEventListener('click', closeProductModal);
}

function closeProductModal() {
  productModal.classList.remove('open');
}

// ---------- Checkout ----------
const checkoutModal = document.getElementById('checkoutModal');

function openCheckout() {
  if (cart.length === 0) return;
  document.getElementById('checkoutSummary').textContent =
    `${cartCount()} producto(s) · Total ${fmt(cartTotal())}`;
  checkoutModal.classList.add('open');
}

function closeCheckout() {
  checkoutModal.classList.remove('open');
}

// Estas dos funciones son el punto de conexión con pagos reales.
// Sustituye el contenido por la llamada a tu backend (crear Checkout Session
// de Stripe, o generar la orden de PayPal) — ver README para la guía.
function payWithStripe() {
  alert('Aquí se redirige a Stripe Checkout. Necesitas un backend que cree la sesión de pago (ver README.md).');
}
function payWithPaypal() {
  alert('Aquí se abre el botón/flujo de PayPal. Necesitas configurar tu cuenta de negocio de PayPal (ver README.md).');
}

// ---------- Countdown de ofertas ----------
// Cuenta regresiva de demo: reinicia a 8h cada vez que llega a cero.
// Sustituye por una fecha real de fin de oferta cuando la tengas.
let countdownSeconds = 8 * 3600 + 13 * 60 + 27;
function renderCountdown() {
  const h = Math.floor(countdownSeconds / 3600);
  const m = Math.floor((countdownSeconds % 3600) / 60);
  const s = countdownSeconds % 60;
  document.getElementById('cdHours').textContent = String(h).padStart(2, '0');
  document.getElementById('cdMinutes').textContent = String(m).padStart(2, '0');
  document.getElementById('cdSeconds').textContent = String(s).padStart(2, '0');
}
function tickCountdown() {
  countdownSeconds = countdownSeconds > 0 ? countdownSeconds - 1 : 8 * 3600;
  renderCountdown();
}

// ---------- Cuenta: login / registro / rastreo ----------
// Estas tres funciones son el punto de conexión con tu backend de cuentas
// (por ejemplo Supabase Auth) y con el envío real de correos de seguimiento.
const accountModal = document.getElementById('accountModal');
function openAccountModal() { accountModal.classList.add('open'); }
function closeAccountModal() { accountModal.classList.remove('open'); }

function switchAccountTab(tab) {
  document.querySelectorAll('.account-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.account-form').forEach(f => f.classList.remove('active'));
  document.getElementById(tab + 'Form').classList.add('active');
}

function handleLogin(e) {
  e.preventDefault();
  alert('Aquí se conecta tu backend de autenticación (ver README.md) para iniciar sesión de verdad.');
}
function handleRegister(e) {
  e.preventDefault();
  alert('Aquí se conecta tu backend de autenticación para crear la cuenta y guardar al cliente.');
}
function handleTrack(e) {
  e.preventDefault();
  alert('Aquí se consulta tu base de datos de pedidos para mostrar el estado real del envío.');
}

// ---------- Animación del medidor de carga (hero) ----------
function animateCharge() {
  const fill = document.getElementById('chargeFill');
  const value = document.getElementById('chargeValue');
  let pct = 0;
  const target = 92;
  const step = () => {
    pct += 2;
    if (pct > target) pct = target;
    fill.style.width = pct + '%';
    value.textContent = pct + '%';
    if (pct < target) requestAnimationFrame(() => setTimeout(step, 20));
  };
  step();
}

// ---------- Event listeners ----------
document.addEventListener('click', (e) => {
  const addId = e.target.closest('[data-add]')?.dataset.add;
  const openId = e.target.closest('[data-open]')?.dataset.open;
  const qtyBtn = e.target.closest('[data-qty]');
  const removeId = e.target.closest('[data-remove]')?.dataset.remove;

  if (addId) addToCart(addId);
  if (openId) openProductModal(openId);
  if (qtyBtn) changeQty(qtyBtn.dataset.id, qtyBtn.dataset.qty === 'inc' ? 1 : -1);
  if (removeId) removeFromCart(removeId);
});

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('drawerBackdrop').addEventListener('click', closeCart);
document.getElementById('checkoutBtn').addEventListener('click', () => { closeCart(); openCheckout(); });
document.getElementById('checkoutClose').addEventListener('click', closeCheckout);
document.getElementById('payStripe').addEventListener('click', payWithStripe);
document.getElementById('payPaypal').addEventListener('click', payWithPaypal);
productModal.addEventListener('click', (e) => { if (e.target === productModal) closeProductModal(); });
checkoutModal.addEventListener('click', (e) => { if (e.target === checkoutModal) closeCheckout(); });

document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});

document.getElementById('accountToggle').addEventListener('click', openAccountModal);
document.getElementById('accountClose').addEventListener('click', closeAccountModal);
accountModal.addEventListener('click', (e) => { if (e.target === accountModal) closeAccountModal(); });
document.querySelectorAll('.account-tab').forEach(btn => {
  btn.addEventListener('click', () => switchAccountTab(btn.dataset.tab));
});
document.getElementById('loginForm').addEventListener('submit', handleLogin);
document.getElementById('registerForm').addEventListener('submit', handleRegister);
document.getElementById('trackForm').addEventListener('submit', handleTrack);

document.getElementById('categoryGrid').addEventListener('click', (e) => {
  const card = e.target.closest('.category-card');
  if (!card) return;
  const cat = card.dataset.cat;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderProducts(cat);
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('searchBar').addEventListener('submit', (e) => {
  e.preventDefault();
  runSearch();
});
document.getElementById('searchInput').addEventListener('input', runSearch);

function runSearch() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const grid = document.getElementById('productGrid');
  if (!q) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === 'todos'));
    renderProducts('todos');
    return;
  }
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
  if (matches.length === 0) {
    grid.innerHTML = `<p class="cart-empty">No encontramos productos para "${q}".</p>`;
  } else {
    grid.innerHTML = matches.map(p => `
      <article class="product-card" data-id="${p.id}">
        <div class="product-thumb" data-open="${p.id}">${p.img ? `<img src="${p.img}" alt="${p.name}" loading="lazy">` : p.emoji}</div>
        <span class="product-cat">${p.cat}</span>
        <h3 class="product-name" data-open="${p.id}">${p.name}</h3>
        <div class="product-rating"><span class="stars">${stars(p.rating)}</span><span>(${p.reviews})</span></div>
        <div class="product-price-row">
          <span><span class="product-price mono">${fmt(p.price)}</span></span>
          <button class="add-btn" data-add="${p.id}" aria-label="Agregar ${p.name}">+</button>
        </div>
      </article>
    `).join('');
  }
  document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(btn.dataset.cat);
});

// ---------- Inicialización ----------
renderProducts();
renderCategories();
renderTestimonios();
renderCart();
animateCharge();
renderCountdown();
setInterval(tickCountdown, 1000);
