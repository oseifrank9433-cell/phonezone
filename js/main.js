// ===== PHONEZONE - Main JS =====

// ===== PRODUCT DATA =====
const products = [
  // Smartphones
  { id: 1,  name: "iPhone 15 Pro Max",        brand: "Apple",    category: "smartphones",   price: 1199, oldPrice: 1299, emoji: "📱", badge: "hot",  img: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-pro-max-1.jpg", specs: "A17 Pro · 48MP · 256GB · Titanium",             desc: "The most powerful iPhone ever. Built with titanium, featuring the A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system.", ram: "8GB",  storage: "256GB", camera: "48MP Triple",        battery: "4422 mAh", display: "6.7\" Super Retina XDR" },
  { id: 2,  name: "Samsung Galaxy S25 Ultra",  brand: "Samsung",  category: "smartphones",   price: 1099, oldPrice: 1199, emoji: "📲", badge: "new",  img: "sg1.jpg", specs: "Snapdragon 8 Gen 3 · 200MP · 512GB",              desc: "The Galaxy S25 Ultra pushes boundaries with a built-in S Pen, 200MP camera, and the latest AI features for work and creativity.", ram: "12GB", storage: "512GB", camera: "200MP Quad",        battery: "5000 mAh", display: "6.8\" Dynamic AMOLED 2X" },
  { id: 3,  name: "Google Pixel 9 Pro",        brand: "Google",   category: "smartphones",   price: 899,  oldPrice: 999,  emoji: "🔮", badge: "sale", img: "https://fdn2.gsmarena.com/vv/pics/google/google-pixel-9-pro-1.jpg",    specs: "Tensor G4 · 50MP · 128GB · AI Camera",          desc: "Pure Android experience powered by Google's Tensor G4 chip with breakthrough AI camera capabilities.", ram: "16GB", storage: "128GB", camera: "50MP Triple",         battery: "4700 mAh", display: "6.3\" LTPO OLED" },
  { id: 4,  name: "OnePlus 13",                brand: "OnePlus",  category: "smartphones",   price: 699,  oldPrice: 799,  emoji: "⚡", badge: null,   img: "https://fdn2.gsmarena.com/vv/pics/oneplus/oneplus-13-1.jpg",           specs: "Snapdragon 8 Gen 3 · 50MP · 256GB",              desc: "Flagship performance meets elegant design. Featuring 100W SUPERVOOC charging that powers from 0-100% in just 20 minutes.", ram: "16GB", storage: "256GB", camera: "50MP Triple",        battery: "6000 mAh", display: "6.82\" LTPO4 AMOLED" },
  { id: 5,  name: "Xiaomi 15 Ultra",           brand: "Xiaomi",   category: "smartphones",   price: 899,  oldPrice: 999,  emoji: "🌟", badge: "new",  img: "x1.jpg",      specs: "Snapdragon 8 Gen 3 · 200MP Leica · 512GB",      desc: "Co-engineered with Leica, the Xiaomi 15 Ultra redefines mobile photography with its 200MP main sensor.", ram: "16GB", storage: "512GB", camera: "200MP Leica Quad",   battery: "5500 mAh", display: "6.73\" AMOLED" },
  { id: 6,  name: "iPhone 15",                 brand: "Apple",    category: "smartphones",   price: 799,  oldPrice: 829,  emoji: "📱", badge: null,   img: "https://fdn2.gsmarena.com/vv/pics/apple/apple-iphone-15-1.jpg",       specs: "A16 Bionic · 48MP · 128GB",                      desc: "All-new 48MP main camera. USB-C connectivity. A16 Bionic chip. Beautiful and durable Ceramic Shield front.", ram: "6GB",  storage: "128GB", camera: "48MP Dual",          battery: "3877 mAh", display: "6.1\" Super Retina XDR" },

  // Earbuds
  { id: 7,  name: "AirPods Pro 2",             brand: "Apple",    category: "earbuds",       price: 249,  oldPrice: 279,  emoji: "🎧", badge: "hot",  img: "e1.jpg", specs: "Active Noise Cancellation · USB-C · H2 Chip",  desc: "AirPods Pro with USB-C features industry-leading Active Noise Cancellation and Adaptive Audio that continuously tailors the sound." },
  { id: 8,  name: "Galaxy Buds3 Pro",          brand: "Samsung",  category: "earbuds",       price: 199,  oldPrice: 229,  emoji: "🎵", badge: null,   img: "e2.jpg", specs: "ANC · Hi-Fi Audio · 30hr Battery",            desc: "Intelligent Active Noise Cancellation with 360 Audio for an immersive listening experience in any environment." },
  { id: 19, name: "Anker Soundcore Liberty 4", brand: "Anker",    category: "earbuds",       price: 99,   oldPrice: 129,  emoji: "🎼", badge: "sale", img: "e3.jpg", specs: "ANC · Heart-Rate Sensor · 28hr Battery",      desc: "Real-time heart rate monitoring paired with adaptive Active Noise Cancellation and rich, spatial sound." },

  // Headphones
  { id: 20, name: "Sony WH-1000XM5",           brand: "Sony",     category: "headphones",    price: 349,  oldPrice: 399,  emoji: "🎧", badge: "hot",  img: "sony.png", specs: "Industry-Leading ANC · 30hr Battery · Hi-Res",  desc: "Two processors and eight microphones deliver unprecedented noise cancellation, alongside exceptional sound quality." },
  { id: 21, name: "JBL Tune 760NC",            brand: "JBL",      category: "headphones",    price: 79,   oldPrice: 99,   emoji: "🎶", badge: "sale", img: "1.jpg", specs: "Active NC · 35hr Playtime · Foldable",         desc: "Pure JBL signature sound with active noise cancelling, so you can enjoy your music without any distractions." },
  { id: 22, name: "Beats Studio Pro",          brand: "Beats",    category: "headphones",    price: 269,  oldPrice: 299,  emoji: "🎤", badge: "new",  img: "2.jpg", specs: "Adaptive ANC · Spatial Audio · USB-C",         desc: "Personalized Spatial Audio and Adaptive Noise Cancelling for an immersive, studio-quality listening experience." },

  // Phone Cases
  { id: 12, name: "Spigen Ultra Hybrid Case",   brand: "Spigen",   category: "phonecases",    price: 19,   oldPrice: 24,   emoji: "🛡️", badge: "hot", img: "pc1.jpg",     specs: "Military Grade · Clear Back · iPhone 15",        desc: "Military grade MIL-STD-810G certified protection in a slim, transparent design that shows off your phone." },
  { id: 23, name: "OtterBox Defender Series",   brand: "OtterBox", category: "phonecases",    price: 44,   oldPrice: 54,   emoji: "🧱", badge: "sale", img: "pc2.jpg", specs: "3-Layer Protection · Belt-Clip Holster",       desc: "Multi-layer, rugged protection against drops, dust and bumps, with a built-in holster for on-the-go carrying." },
  { id: 24, name: "Apple Clear Case (MagSafe)", brand: "Apple",    category: "phonecases",    price: 49,   oldPrice: null, emoji: "💎", badge: null,   img: "pc3.jpg", specs: "MagSafe Compatible · Scratch-Resistant",       desc: "Slim, transparent case that shows off your iPhone's design while offering reliable, everyday protection." },

  // Chargers
  { id: 9,  name: "MagSafe Charger 15W",       brand: "Apple",    category: "chargers",      price: 39,   oldPrice: null, emoji: "🔋", badge: null,   img: "cc3.jpg", specs: "15W Wireless · Magnetic Align · USB-C",       desc: "Perfectly aligned magnets attach to your iPhone for fast, efficient wireless charging up to 15W." },
  { id: 10, name: "Samsung 45W Charger",        brand: "Samsung",  category: "chargers",      price: 49,   oldPrice: 59,   emoji: "⚡", badge: "sale", img: "cc1.png", specs: "45W Super Fast · USB-C · Travel Pack",        desc: "Super Fast Charging 2.0 technology brings your Galaxy device from 0 to full in record time." },
  { id: 25, name: "Anker 20W USB-C Charger",    brand: "Anker",    category: "chargers",      price: 17,   oldPrice: 22,   emoji: "🔌", badge: "hot",  img: "cc2.jpg", specs: "20W PD · Compact · Fast Charge",               desc: "Super compact fast charger delivers a full charge to your phone in a fraction of the time of standard chargers." },

  // Power Banks
  { id: 11, name: "Anker PowerCore 26800",      brand: "Anker",    category: "powerbanks",    price: 79,   oldPrice: 89,   emoji: "🔋", badge: null,   img: "p1.jpg",     specs: "26800mAh · 65W PD · 3-Port",                    desc: "Massive 26800mAh capacity with 65W Power Delivery for fast charging laptops, phones, and tablets on the go." },
  { id: 26, name: "Xiaomi Mi Power Bank 3",     brand: "Xiaomi",   category: "powerbanks",    price: 35,   oldPrice: 45,   emoji: "🪫", badge: "sale", img: "p2.jpg", specs: "20000mAh · 18W Fast Charge · Dual USB",        desc: "High capacity power bank with two-way fast charging, keeping your devices powered through the busiest days." },
  { id: 27, name: "Baseus Bipow 10000mAh",      brand: "Baseus",   category: "powerbanks",    price: 25,   oldPrice: 32,   emoji: "🔋", badge: "new",  img: "p3.jpg", specs: "10000mAh · 20W PD · Digital Display",          desc: "Compact power bank with a real-time digital display showing remaining battery and charging status." },

  // USB Cables
  { id: 28, name: "Anker PowerLine III USB-C",  brand: "Anker",    category: "usbcables",     price: 13,   oldPrice: 16,   emoji: "🔗", badge: "hot",  img: "c3.jpg", specs: "USB-C to USB-C · 6ft · 100W",                  desc: "Laser-welded connectors and a durable braided design rated for over 25,000 bends for lasting reliability." },
  { id: 29, name: "Baseus Lightning Cable 2m",  brand: "Baseus",   category: "usbcables",     price: 9,    oldPrice: 13,   emoji: "🧵", badge: "sale", img: "c2.png", specs: "USB-A to Lightning · 2m · Fast Charge",        desc: "Extra-long braided cable that supports fast charging and high-speed data sync for Apple devices." },
  { id: 30, name: "UGREEN USB-C to Lightning",  brand: "UGREEN",   category: "usbcables",     price: 15,   oldPrice: 19,   emoji: "🪢", badge: null,   img: "c1.jpg", specs: "MFi Certified · PD Fast Charge · 1m",          desc: "MFi-certified cable delivering fast, safe charging and reliable data transfer between USB-C and Lightning devices." },

  // Screen Protectors
  { id: 31, name: "ZAGG InvisibleShield Glass", brand: "ZAGG",     category: "screenprotectors", price: 29, oldPrice: 39,  emoji: "🧿", badge: "hot",  img: "c1.jpg", specs: "Tempered Glass · Impact Protection",           desc: "Premium tempered glass screen protector engineered to absorb shock and prevent shattering on impact." },
  { id: 32, name: "Spigen Glass.tR EZ Fit",     brand: "Spigen",   category: "screenprotectors", price: 19, oldPrice: 25,  emoji: "🔷", badge: "sale", img: "c2.png", specs: "Easy-Install Tray · 9H Hardness",              desc: "Case-friendly tempered glass with a guided installation tray for perfect, bubble-free application every time." },
  { id: 33, name: "ESR Tempered Glass 3-Pack",  brand: "ESR",      category: "screenprotectors", price: 12, oldPrice: 16,  emoji: "🪟", badge: "new",  img: "c3.jpg", specs: "3-Pack · Anti-Scratch · Case-Friendly",        desc: "Pack of three ultra-clear tempered glass protectors offering reliable scratch and crack resistance." },

  // Bluetooth Speakers
  { id: 34, name: "JBL Flip 6",                 brand: "JBL",      category: "bluetoothspeakers", price: 99, oldPrice: 129, emoji: "🔊", badge: "hot",  img: "s1.jpg", specs: "IP67 Waterproof · 12hr Playtime · Bold Sound",  desc: "Bold JBL Original Pro Sound in a waterproof, dustproof portable speaker built to handle any adventure." },
  { id: 35, name: "Sony SRS-XB13",              brand: "Sony",     category: "bluetoothspeakers", price: 49, oldPrice: 59,  emoji: "📢", badge: "sale", img: "s2.jpg", specs: "Extra Bass · IP67 · 16hr Battery",              desc: "Compact and rugged speaker with punchy Extra Bass sound, built to withstand water, dust and drops." },
  { id: 36, name: "Anker Soundcore Motion+",    brand: "Anker",    category: "bluetoothspeakers", price: 89, oldPrice: 109, emoji: "🎚️", badge: "new",  img: "s3.jpg", specs: "Hi-Res Audio · 30W · 12hr Playtime",            desc: "Hi-Res certified audio with customizable EQ via the Soundcore app, delivering rich, room-filling sound." },

  // Memory Cards
  { id: 37, name: "SanDisk Extreme 128GB microSD", brand: "SanDisk", category: "memorycards", price: 22,  oldPrice: 29,   emoji: "💾", badge: "hot",  img: "m3.jpg", specs: "A2 · U3 · V30 · 190MB/s Read",                 desc: "Rugged, high-performance microSD card built for 4K video, action cameras and mobile devices." },
  { id: 38, name: "Samsung EVO Plus 256GB",     brand: "Samsung",  category: "memorycards",   price: 27,  oldPrice: 35,   emoji: "🗂️", badge: "sale", img: "m2.jpg", specs: "microSDXC · U3 · 130MB/s Read",                desc: "Reliable, high-capacity storage for photos, videos and apps with waterproof and temperature-proof durability." },
  { id: 39, name: "Lexar Professional 64GB",    brand: "Lexar",    category: "memorycards",   price: 14,  oldPrice: 18,   emoji: "📀", badge: null,   img: "m1.jpg", specs: "SDXC UHS-I · 150MB/s Read · V30",              desc: "Fast, dependable SDXC card ideal for capturing high-resolution photos and Full HD/4K video." },

  // Tablets
  { id: 13, name: "iPad Pro 13\" M4",         brand: "Apple",    category: "tablets",       price: 1299, oldPrice: 1399, emoji: "📋", badge: "new",  img: "t2.jpg", specs: "M4 Chip · OLED · 256GB · Wi-Fi + 5G",        desc: "The most advanced iPad ever, featuring the Apple M4 chip, stunning Ultra Retina XDR OLED display, and Apple Pencil Pro support." },
  { id: 14, name: "Samsung Galaxy Tab S10+",    brand: "Samsung",  category: "tablets",       price: 999,  oldPrice: 1099, emoji: "📊", badge: null,   img: "t2.jpg", specs: "Snapdragon 8 Gen 2 · 12.4\" AMOLED · 256GB", desc: "Experience productivity and entertainment at their best with the Galaxy Tab S10+ and its expansive 12.4\" display." },
  { id: 15, name: "Lenovo Tab P12 Pro",         brand: "Lenovo",   category: "tablets",       price: 649,  oldPrice: 749,  emoji: "💼", badge: "sale", img: "t3.jpg",   specs: "Dimensity 9000 · 12.6\" 3K OLED · 256GB",    desc: "The productivity powerhouse with a stunning 3K OLED display and all-day battery life for professionals." },

  // Smartwatches
  { id: 16, name: "Apple Watch Ultra 2",        brand: "Apple",    category: "smartwatches",  price: 799,  oldPrice: 849,  emoji: "⌚", badge: "hot",  img: "w1.jpg", specs: "Titanium · Alpine Loop · Action Button · GPS", desc: "The most rugged and capable Apple Watch with a large Retina display and up to 60 hours of battery life." },
  { id: 17, name: "Samsung Galaxy Watch 7",     brand: "Samsung",  category: "smartwatches",  price: 299,  oldPrice: 349,  emoji: "🕐", badge: "new",  img: "w2.jpg", specs: "Exynos W1000 · BioActive Sensor · 44mm",      desc: "The fastest Galaxy Watch ever, featuring our most advanced health sensors and Galaxy AI for personalized insights." },
  { id: 18, name: "Garmin Fenix 8",             brand: "Garmin",   category: "smartwatches",  price: 699,  oldPrice: 799,  emoji: "🏃", badge: null,   img: "w3.png",          specs: "Solar Titanium · AMOLED · Built-in Speaker",    desc: "Premium multisport GPS smartwatch with solar charging, touchscreen display, and advanced training features." },
];

// ===== CATEGORIES =====
const CATEGORIES = [
  { id: 'smartphones',       name: 'Smartphones',        icon: '📱' },
  { id: 'tablets',           name: 'Tablets',             icon: '📋' },
  { id: 'smartwatches',      name: 'Smartwatches',        icon: '⌚' },
  { id: 'earbuds',           name: 'Earbuds',             icon: '🎧' },
  { id: 'headphones',        name: 'Headphones',          icon: '🎶' },
  { id: 'phonecases',        name: 'Phone Cases',         icon: '🛡️' },
  { id: 'chargers',          name: 'Chargers',            icon: '⚡' },
  { id: 'powerbanks',        name: 'Power Banks',         icon: '🔋' },
  { id: 'usbcables',         name: 'USB Cables',          icon: '🔌' },
  { id: 'screenprotectors',  name: 'Screen Protectors',   icon: '🧿' },
  { id: 'bluetoothspeakers', name: 'Bluetooth Speakers',  icon: '🔊' },
  { id: 'memorycards',       name: 'Memory Cards',        icon: '💾' },
];

const defaultReviews = [
  { id: 1, name: 'Nana Akua', rating: 5, comment: 'Fast delivery and excellent packaging. The phone quality was exactly what I expected.', date: 'Jul 12, 2026' },
  { id: 2, name: 'Kwame Boateng', rating: 5, comment: 'The team helped me choose the right smartwatch and the checkout was smooth.', date: 'Jul 08, 2026' },
  { id: 3, name: 'Amina Yusuf', rating: 4, comment: 'Great prices and friendly support. I would definitely shop here again.', date: 'Jul 03, 2026' }
];

let reviews = JSON.parse(localStorage.getItem('pz_reviews') || 'null');
if (!Array.isArray(reviews) || reviews.length === 0) {
  reviews = defaultReviews;
}

let productReviews = JSON.parse(localStorage.getItem('pz_product_reviews') || '{}');
if (!productReviews || typeof productReviews !== 'object') {
  productReviews = {};
}

function categoryName(id) {
  const c = CATEGORIES.find(x => x.id === id);
  return c ? c.name : (id.charAt(0).toUpperCase() + id.slice(1));
}

// ===== CURRENCY =====
const GHS_RATE = 15.5; // 1 USD = 15.5 GHS approx
function ghs(usd) { return 'GHS ' + (usd * GHS_RATE).toLocaleString('en-GH', {minimumFractionDigits:2, maximumFractionDigits:2}); }

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('pz_cart') || '[]');
let currentProduct = null;
let currentQty = 1;
let currentCategory = 'all';
let currentSort = 'default';
let searchQuery = '';

// ===== SAVE CART =====
function saveCart() {
  localStorage.setItem('pz_cart', JSON.stringify(cart));
  updateCartCount();
}

// ===== CART COUNT =====
function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(el => el.textContent = count);
}

// ===== ADD TO CART =====
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty });
  }
  saveCart();
  showToast(`${product.emoji} ${product.name} added to cart!`);
}

// ===== REMOVE FROM CART =====
function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.querySelector('.toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== PAGE NAVIGATION =====
// Pages that don't require login
const PUBLIC_PAGES = ['login', 'signup', 'admin-login', 'admin', 'track'];

function showPage(pageId) {
  // Auth gate: if not logged in and not going to a public page, redirect to login
  if (!currentUser && !PUBLIC_PAGES.includes(pageId)) {
    // Store intended destination
    sessionStorage.setItem('pz_redirect', pageId);
    pageId = 'login';
    showToast('🔐 Please login to continue.');
  }

  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + pageId);
  if (target) { target.classList.add('active'); window.scrollTo(0, 0); }

  if (pageId === 'products') renderProducts();
  if (pageId === 'cart') renderCart();
  if (pageId === 'checkout') renderCheckoutSummary();
  if (pageId === 'home') renderReviews();
  if (pageId === 'myorders') renderMyOrders();
  if (pageId === 'profile') loadProfile();
  if (pageId === 'track') resetTrackPage();

  // Close mobile nav if open
  document.getElementById('mobile-nav').classList.remove('open');
  closeUserMenu();
}

// ===== RENDER PRODUCT CARD =====
function productCardHTML(p) {
  const badge = p.badge ? `<div class="product-badge ${p.badge}">${p.badge.toUpperCase()}</div>` : '';
  const oldPrice = p.oldPrice ? `<span class="product-old-price">$${p.oldPrice}</span>` : '';
  const imgHTML = p.img
    ? `<img src="${p.img}" alt="${p.name}" class="product-img-real" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="product-img" style="display:none">${p.emoji}</div>`
    : `<div class="product-img">${p.emoji}</div>`;
  return `
    <div class="product-card" onclick="openProduct(${p.id})">
      ${badge}
      <div class="product-img-wrap">
        ${imgHTML}
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-specs">${p.specs}</div>
        <div class="product-footer">
          <div>
            ${oldPrice}
            <div class="product-price">${ghs(p.price)}</div>
          </div>
          <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER CATEGORY CARDS =====
function renderCategoryCards() {
  const wrap = document.getElementById('category-cards');
  if (!wrap) return;
  const allCard = `<a href="#" class="category-card${currentCategory==='all'?' active':''}" data-cat="all" onclick="event.preventDefault(); currentCategory='all'; renderProducts();">
      <div class="cat-icon">🛍️</div><div class="cat-name">All</div>
    </a>`;
  const catCards = CATEGORIES.map(c => `
    <a href="#" class="category-card${currentCategory===c.id?' active':''}" data-cat="${c.id}" onclick="event.preventDefault(); currentCategory='${c.id}'; renderProducts();">
      <div class="cat-icon">${c.icon}</div><div class="cat-name">${c.name}</div>
    </a>`).join('');
  wrap.innerHTML = allCard + catCards;
}

// ===== SEARCH =====
function onProductsSearchInput(val) {
  searchQuery = val;
  renderProducts();
}
function searchFromNav(val) {
  const query = val !== undefined ? val : (document.getElementById('nav-search-input') ? document.getElementById('nav-search-input').value : '');
  searchQuery = query;
  currentCategory = 'all';
  showPage('products');
  setTimeout(() => {
    const el = document.getElementById('products-search-input');
    if (el) el.value = query;
    const navEl = document.getElementById('nav-search-input');
    if (navEl) navEl.value = query;
  }, 0);
}

// ===== RENDER PRODUCTS PAGE =====
function renderProducts() {
  let filtered = currentCategory === 'all' ? [...products] : products.filter(p => p.category === currentCategory);

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.trim().toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      categoryName(p.category).toLowerCase().includes(q) ||
      (p.specs || '').toLowerCase().includes(q)
    );
  }

  if (currentSort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (currentSort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (currentSort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  renderCategoryCards();

  const grid = document.getElementById('products-grid');
  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;color:var(--gray);">
      <div style="font-size:3rem;margin-bottom:1rem;opacity:0.4;">🔍</div>
      <h3 style="color:var(--light);margin-bottom:0.5rem;">No products found</h3>
      <p>Try a different search term or category.</p>
    </div>`;
  } else {
    grid.innerHTML = filtered.map(productCardHTML).join('');
  }
  document.getElementById('results-count').textContent = `${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

  document.querySelectorAll('.category-card').forEach(card => {
    card.classList.toggle('active', card.dataset.cat === currentCategory);
  });
}

// ===== RENDER FEATURED PRODUCTS (Home) =====
function renderFeatured() {
  const featured = products.filter(p => p.badge === 'hot' || p.badge === 'new').slice(0, 4);
  document.getElementById('featured-grid').innerHTML = featured.map(productCardHTML).join('');
}

// ===== CUSTOMER REVIEWS =====
function renderReviews() {
  const list = document.getElementById('review-list');
  const avgEl = document.getElementById('review-average');
  const countEl = document.getElementById('review-count');
  if (!list || !avgEl || !countEl) return;

  const total = reviews.length;
  const avg = total ? (reviews.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(1) : '0.0';
  avgEl.textContent = avg;
  countEl.textContent = `Based on ${total} ${total === 1 ? 'review' : 'reviews'}`;

  list.innerHTML = reviews.map(item => `
    <div class="review-card">
      <div class="review-card-top">
        <div>
          <div class="review-card-name">${item.name}</div>
          <div class="review-card-date">${item.date}</div>
        </div>
        <div class="review-stars">${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</div>
      </div>
      <p class="review-comment">${item.comment}</p>
    </div>
  `).join('');
}

function submitReview() {
  const nameEl = document.getElementById('review-name');
  const ratingEl = document.getElementById('review-rating');
  const commentEl = document.getElementById('review-comment');

  if (!nameEl || !ratingEl || !commentEl) return;

  const name = nameEl.value.trim();
  const rating = Number(ratingEl.value);
  const comment = commentEl.value.trim();

  if (!name || !comment) {
    showToast('⚠️ Please enter your name and review.');
    return;
  }

  reviews.unshift({
    id: Date.now(),
    name,
    rating,
    comment,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  });

  localStorage.setItem('pz_reviews', JSON.stringify(reviews));
  renderReviews();
  nameEl.value = '';
  ratingEl.value = '5';
  commentEl.value = '';
  showToast('✅ Thanks for your review!');
}

// ===== PRODUCT REVIEWS =====
function getProductReviews(productId) {
  if (!productReviews[productId]) {
    productReviews[productId] = [];
  }
  return productReviews[productId];
}

function renderProductReviews() {
  const list = document.getElementById('detail-review-list');
  const avgEl = document.getElementById('detail-review-average');
  const countEl = document.getElementById('detail-review-count');
  if (!list || !avgEl || !countEl || !currentProduct) return;

  const items = getProductReviews(currentProduct.id);
  const total = items.length;
  const avg = total ? (items.reduce((sum, item) => sum + item.rating, 0) / total).toFixed(1) : '0.0';
  avgEl.textContent = avg;
  countEl.textContent = total ? `Based on ${total} ${total === 1 ? 'review' : 'reviews'}` : 'Be the first to review this product';

  if (!total) {
    list.innerHTML = '<div class="review-card"><p class="review-comment">No reviews yet. Share your experience with this product.</p></div>';
    return;
  }

  list.innerHTML = items.map(item => `
    <div class="review-card">
      <div class="review-card-top">
        <div>
          <div class="review-card-name">${item.name}</div>
          <div class="review-card-date">${item.date}</div>
        </div>
        <div class="review-stars">${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}</div>
      </div>
      <p class="review-comment">${item.comment}</p>
    </div>
  `).join('');
}

function submitProductReview() {
  if (!currentProduct) return;

  const nameEl = document.getElementById('detail-review-name');
  const ratingEl = document.getElementById('detail-review-rating');
  const commentEl = document.getElementById('detail-review-comment');

  if (!nameEl || !ratingEl || !commentEl) return;

  const name = nameEl.value.trim();
  const comment = commentEl.value.trim();
  const rating = Number(ratingEl.value) || 5;

  if (!name || !comment) {
    showToast('⚠️ Please enter your name and review.');
    return;
  }

  const items = getProductReviews(currentProduct.id);
  items.unshift({
    id: Date.now(),
    name,
    rating,
    comment,
    date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  });

  localStorage.setItem('pz_product_reviews', JSON.stringify(productReviews));
  renderProductReviews();
  nameEl.value = '';
  ratingEl.value = '5';
  commentEl.value = '';
  showToast('✅ Review added for this product.');
}

// ===== OPEN PRODUCT DETAIL =====
function openProduct(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;

  const detailImgEl = document.getElementById('detail-emoji');
  if (p.img) {
    detailImgEl.innerHTML = `<img src="${p.img}" alt="${p.name}" style="max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;" onerror="this.parentElement.innerHTML='${p.emoji}'" />`;
  } else {
    detailImgEl.textContent = p.emoji;
  }
  document.getElementById('detail-brand').textContent = p.brand;
  document.getElementById('detail-name').textContent = p.name;
  document.getElementById('detail-price').textContent = ghs(p.price);
  document.getElementById('detail-desc').textContent = p.desc;
  document.getElementById('detail-qty').textContent = currentQty;

  const specs = document.getElementById('detail-specs');
  const specItems = [
    p.display ? ['Display', p.display] : null,
    p.camera ? ['Camera', p.camera] : null,
    p.ram ? ['RAM', p.ram] : null,
    p.storage ? ['Storage', p.storage] : null,
    p.battery ? ['Battery', p.battery] : null,
    ['Brand', p.brand],
    ['Category', categoryName(p.category)],
  ].filter(Boolean);

  specs.innerHTML = specItems.map(([label, val]) =>
    `<div class="spec-item"><span class="spec-label">${label}</span><span class="spec-value">${val}</span></div>`
  ).join('');

  renderProductReviews();
  showPage('detail');
  document.getElementById('detail-breadcrumb-name').textContent = p.name;
}

// ===== QTY CONTROLS =====
function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('detail-qty').textContent = currentQty;
}

// ===== RENDER CART =====
function renderCart() {
  const container = document.getElementById('cart-items');
  const empty = document.getElementById('cart-empty');
  const filled = document.getElementById('cart-filled');

  if (cart.length === 0) {
    empty.style.display = 'block';
    filled.style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  filled.style.display = 'grid';

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 500 ? 0 : 19.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div style="display:flex;align-items:center;gap:0.8rem;margin-top:0.5rem;">
          <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)" style="width:28px;height:28px;">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)" style="width:28px;height:28px;">+</button>
        </div>
      </div>
      <div class="cart-item-price">${ghs(item.price * item.qty)}</div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');

  document.getElementById('cart-subtotal').textContent = ghs(subtotal);
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'FREE' : ghs(shipping);
  document.getElementById('cart-tax').textContent = ghs(tax);
  document.getElementById('cart-total').textContent = ghs(total);
}

function updateCartQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  renderCart();
}

// ===== CHECKOUT SUMMARY =====
function renderCheckoutSummary() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 500 ? 0 : 19.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  document.getElementById('checkout-items').innerHTML = cart.map(item => `
    <div class="summary-row">
      <span>${item.emoji} ${item.name} ×${item.qty}</span>
      <span>${ghs(item.price * item.qty)}</span>
    </div>
  `).join('');
  document.getElementById('checkout-subtotal').textContent = ghs(subtotal);
  document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'FREE' : ghs(shipping);
  document.getElementById('checkout-tax').textContent = ghs(tax);
  document.getElementById('checkout-total').textContent = ghs(total);
}

// ===== PAYMENT TAB SWITCHING =====
let activePayMethod = 'momo';

function switchPayTab(method, btn) {
  activePayMethod = method;
  document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.pay-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('pay-' + method).classList.add('active');
  const labels = { momo: '📱 Paying via MTN Mobile Money', card: '💳 Paying via Debit/Credit Card', cash: '💵 Cash on Delivery' };
  const el = document.getElementById('active-pay-method');
  if (el) el.textContent = labels[method];
}

// ===== CARD FORMATTING =====
function formatCardNumber(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = val.replace(/(.{4})/g, '$1 ').trim();
  const icon = document.getElementById('card-type-icon');
  if (icon) {
    if (val.startsWith('4')) icon.textContent = '💳';
    else if (val.startsWith('5')) icon.textContent = '🟠';
    else if (val.startsWith('3')) icon.textContent = '🔵';
    else icon.textContent = '💳';
  }
}

function formatExpiry(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 2) val = val.substring(0, 2) + ' / ' + val.substring(2);
  input.value = val;
}

// =====================================================
// ===== PAYSTACK CONFIGURATION =====================
// =====================================================

const PAYSTACK_PUBLIC_KEY  = 'pk_test_e3a2ec4f4c651fea177bc85ac5c806ab55dede5e';
// ⚠️ PASTE YOUR SECRET KEY BELOW (server-side use only — do NOT expose in production)
const PAYSTACK_SECRET_KEY  = 'sk_test_PASTE_YOUR_SECRET_KEY_HERE';

// =====================================================
// ===== PLACE ORDER (Entry Point) ==================
// =====================================================
function placeOrder() {
  if (cart.length === 0) {
    showToast('🛒 Your cart is empty!');
    return;
  }

  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!fname || !email) {
    showToast('⚠️ Please fill in your name and email to continue.');
    return;
  }
  if (!email.includes('@')) {
    showToast('⚠️ Please enter a valid email address.');
    return;
  }

  const fullName     = fname + (lname ? ' ' + lname : '');
  const totalUSD     = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalGHS     = totalUSD * GHS_RATE;
  const amountKobo   = Math.round(totalGHS * 100); // Paystack accepts amount in pesewas
  const itemsSummary = cart.map(i => i.name + ' x' + i.qty).join(', ');
  const orderRef     = 'PZ-' + Date.now();

  if (activePayMethod === 'momo') {
    const momoNum = document.getElementById('momo-number') ? document.getElementById('momo-number').value.trim() : '';
    if (!momoNum || momoNum.length < 9) {
      showToast('⚠️ Please enter a valid 9-digit MTN MoMo number.');
      return;
    }
    launchPaystack({
      email, fullName, amountKobo, itemsSummary, orderRef,
      method: 'MTN Mobile Money',
      channels: ['mobile_money'],
      momoNum: '+233' + momoNum
    });

  } else if (activePayMethod === 'card') {
    launchPaystack({
      email, fullName, amountKobo, itemsSummary, orderRef,
      method: 'Card',
      channels: ['card'],
      momoNum: 'N/A'
    });

  } else {
    // Cash on Delivery — no Paystack
    recordAndFinishOrder({
      method: 'Cash on Delivery',
      totalUSD,
      itemsSummary,
      status: 'pending',
      ref: orderRef,
      email,
      fullName,
      totalGHS,
      momoNum: 'N/A'
    });
    showToast('✅ Order placed! Pay cash on delivery.');
    setTimeout(() => showPage('home'), 1500);
  }
}

// =====================================================
// ===== PAYSTACK LAUNCH ============================
// =====================================================
function launchPaystack({ email, fullName, amountKobo, itemsSummary, orderRef, method, channels, momoNum }) {

  // Safety check — ensure Paystack SDK is loaded
  if (typeof PaystackPop === 'undefined') {
    showToast('⚠️ Payment gateway is still loading. Please wait a moment and try again.');
    console.error('PaystackPop is not defined — check that the Paystack script loaded correctly.');
    return;
  }

  try {
    const handler = PaystackPop.setup({
      key:      PAYSTACK_PUBLIC_KEY,
      email:    email,
      amount:   amountKobo,
      currency: 'GHS',
      ref:      orderRef,
      channels: channels,
      label:    'PhoneZone Ghana',
      metadata: {
        custom_fields: [
          { display_name: 'Customer Name',    variable_name: 'customer_name',    value: fullName },
          { display_name: 'Items Ordered',    variable_name: 'items_ordered',    value: itemsSummary },
          { display_name: 'Payment Channel',  variable_name: 'payment_channel',  value: method },
          { display_name: 'MoMo Number',      variable_name: 'momo_number',      value: momoNum },
        ]
      },

      // ✅ Called when payment is successful
      callback: function(response) {
        console.log('Paystack success:', response);
        const totalUSD = amountKobo / 100 / GHS_RATE;
        const totalGHS = amountKobo / 100;

        // Record order as approved immediately
        recordAndFinishOrder({
          method, totalUSD, itemsSummary,
          status: 'approved',
          ref: response.reference,
          email, fullName, totalGHS, momoNum
        });

        // Send confirmation email
        sendOrderEmail({ email, fullName, itemsSummary, totalGHS, ref: response.reference, method });

        // Show success modal
        showSuccessModal({ ref: response.reference, method, totalGHS });
      },

      // ❌ Called when user closes the Paystack popup without paying
      onClose: function() {
        showToast('⚠️ Payment was cancelled. Your cart is still saved.');
      }
    });

    handler.openIframe();

  } catch (err) {
    console.error('Paystack error:', err);
    showToast('❌ Payment error: ' + err.message + '. Please try again.');
  }
}

// =====================================================
// ===== RECORD ORDER & CLEAR CART ==================
// =====================================================
function recordAndFinishOrder({ method, totalUSD, itemsSummary, status, ref, email, fullName, totalGHS, momoNum }) {
  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  orders.push({
    id:       ref || ('ORD-' + String(orders.length + 1).padStart(4, '0')),
    customer: fullName,
    email:    email,
    method:   method,
    phone:    momoNum || 'N/A',
    amount:   totalUSD,
    amountGHS: totalGHS,
    items:    itemsSummary,
    status:   status,
    date:     new Date().toISOString()
  });
  localStorage.setItem('pz_orders', JSON.stringify(orders));
  cart = [];
  saveCart();
}

// =====================================================
// ===== SUCCESS MODAL ==============================
// =====================================================
function showSuccessModal({ ref, method, totalGHS }) {
  const modal = document.getElementById('momo-modal');
  if (!modal) return;
  modal.style.display = 'flex';
  document.getElementById('momo-modal-spinner').style.display = 'none';
  const icon = document.getElementById('momo-modal-icon');
  icon.style.display = 'block';
  icon.textContent = '✅';
  document.getElementById('momo-modal-title').textContent = 'Payment Successful! 🎉';
  document.getElementById('momo-modal-msg').innerHTML =
    '<div style="text-align:left;line-height:2;">' +
    '<strong>Method:</strong> ' + method + '<br/>' +
    '<strong>Amount:</strong> GHS ' + totalGHS.toFixed(2) + '<br/>' +
    '<strong>Reference:</strong> <span style="color:var(--gold);font-size:0.8rem;word-break:break-all;">' + ref + '</span><br/><br/>' +
    '<span style="color:#27ae60;">✅ Your payment has been confirmed and your order is being processed.</span><br/>' +
    '<span style="color:var(--gray);font-size:0.85rem;">📧 A confirmation email has been sent to you.</span>' +
    '</div>';
  document.getElementById('momo-modal-btn').style.display = 'block';
}

function closeMomoModal() {
  const modal = document.getElementById('momo-modal');
  if (modal) modal.style.display = 'none';
  showPage('home');
}

// =====================================================
// ===== ORDER CONFIRMATION EMAIL (EmailJS) =========
// =====================================================
function sendOrderEmail({ email, fullName, itemsSummary, totalGHS, ref, method }) {
  // ─────────────────────────────────────────────────────
  // To activate emails:
  // 1. Go to https://www.emailjs.com and create a free account
  // 2. Add an Email Service (Gmail, Outlook, etc.)
  // 3. Create an Email Template with these variables:
  //      {{to_name}}, {{to_email}}, {{order_ref}},
  //      {{items}}, {{amount}}, {{method}}, {{store_name}}
  // 4. Paste your IDs below:
  // ─────────────────────────────────────────────────────
  const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // ← paste here
  const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // ← paste here
  const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // ← paste here

  if (typeof emailjs === 'undefined') {
    console.warn('EmailJS not loaded — email not sent.');
    return;
  }
  if (EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID') {
    console.info('EmailJS not configured yet — skipping email send.');
    return;
  }

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_name:    fullName,
    to_email:   email,
    order_ref:  ref,
    items:      itemsSummary,
    amount:     'GHS ' + totalGHS.toFixed(2),
    method:     method,
    store_name: 'PhoneZone Ghana',
    reply_to:   'support@phonezone.com',
  }, EMAILJS_PUBLIC_KEY)
  .then(() => console.log('✅ Order confirmation email sent to ' + email))
  .catch(err => console.warn('⚠️ Email send failed:', err));
}

// ===== CONTACT FORM =====
function sendMessage() {
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-msg').value.trim();
  if (!name || !email || !msg) { showToast('⚠️ Please fill in all fields'); return; }
  showToast('✅ Message sent! We\'ll reply within 24 hours.');
  document.getElementById('c-name').value = '';
  document.getElementById('c-email').value = '';
  document.getElementById('c-msg').value = '';
}

// ===== MOBILE NAV =====
function toggleMobileNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}

// ===== POPULATE ADMIN CATEGORY SELECT =====
function populateCategorySelect() {
  const sel = document.getElementById('pf-cat');
  if (!sel) return;
  sel.innerHTML = CATEGORIES.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  populateCategorySelect();
  renderReviews();
  // Start on login page if not logged in, otherwise go home
  if (currentUser) {
    showPage('home');
  } else {
    // Show login page directly without triggering auth gate toast
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const loginPage = document.getElementById('page-login');
    if (loginPage) loginPage.classList.add('active');
  }
});

// ===== AUTH STATE =====
let currentUser = JSON.parse(localStorage.getItem('pz_user') || 'null');

function updateAuthUI() {
  const guest = document.getElementById('nav-guest');
  const userEl = document.getElementById('nav-user');
  const nameEl = document.getElementById('nav-username-text');
  const mobileLogin = document.getElementById('mobile-login-link');
  const mobileSignup = document.getElementById('mobile-signup-link');
  const mobileLogout = document.getElementById('mobile-logout-link');
  const mobileOrders = document.getElementById('mobile-orders-link');
  const mobileProfile = document.getElementById('mobile-profile-link');

  if (currentUser) {
    if (guest) guest.style.display = 'none';
    if (userEl) { userEl.style.display = 'flex'; }
    if (nameEl) nameEl.textContent = '👤 ' + currentUser.fname;
    if (mobileLogin) mobileLogin.style.display = 'none';
    if (mobileSignup) mobileSignup.style.display = 'none';
    if (mobileLogout) mobileLogout.style.display = 'block';
    if (mobileOrders) mobileOrders.style.display = 'block';
    if (mobileProfile) mobileProfile.style.display = 'block';
  } else {
    if (guest) guest.style.display = 'flex';
    if (userEl) userEl.style.display = 'none';
    if (mobileLogin) mobileLogin.style.display = 'block';
    if (mobileSignup) mobileSignup.style.display = 'block';
    if (mobileLogout) mobileLogout.style.display = 'none';
    if (mobileOrders) mobileOrders.style.display = 'none';
    if (mobileProfile) mobileProfile.style.display = 'none';
  }
}

// ===== LOGIN (Unified - users + admin) =====
function loginUser() {
  const email = document.getElementById('login-email').value.trim();
  const pass = document.getElementById('login-pass').value;
  const errEl = document.getElementById('login-error');

  errEl.style.display = 'none';

  if (!email || !pass) {
    errEl.textContent = '⚠️ Please fill in all fields.';
    errEl.style.display = 'block'; return;
  }

  // ---- CHECK ADMIN CREDENTIALS FIRST ----
  if ((email === ADMIN_USER || email === 'admin') && pass === ADMIN_PASS) {
    adminLoggedIn = true;
    document.getElementById('login-email').value = '';
    document.getElementById('login-pass').value = '';
    showToast('🔐 Welcome, Admin!');
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-admin').classList.add('active');
    window.scrollTo(0, 0);
    loadAdminDashboard();
    return;
  }

  // ---- CHECK REGULAR USERS ----
  if (!email.includes('@')) {
    errEl.textContent = '⚠️ Please enter a valid email address.';
    errEl.style.display = 'block'; return;
  }

  const users = JSON.parse(localStorage.getItem('pz_users') || '[]');
  const user = users.find(u => u.email === email && u.password === pass);

  if (!user) {
    errEl.textContent = '❌ Invalid email or password. Please try again.';
    errEl.style.display = 'block'; return;
  }

  currentUser = { fname: user.fname, lname: user.lname, email: user.email };
  localStorage.setItem('pz_user', JSON.stringify(currentUser));
  updateAuthUI();
  showToast('👋 Welcome back, ' + user.fname + '!');
  const redirect = sessionStorage.getItem('pz_redirect') || 'home';
  sessionStorage.removeItem('pz_redirect');
  showPage(redirect);
}

// ===== SIGNUP =====
function signupUser() {
  const fname = document.getElementById('su-fname').value.trim();
  const lname = document.getElementById('su-lname').value.trim();
  const email = document.getElementById('su-email').value.trim();
  const phone = document.getElementById('su-phone').value.trim();
  const pass  = document.getElementById('su-pass').value;
  const pass2 = document.getElementById('su-pass2').value;
  const terms = document.getElementById('su-terms').checked;
  const errEl = document.getElementById('signup-error');
  const sucEl = document.getElementById('signup-success');

  errEl.style.display = 'none';
  sucEl.style.display = 'none';

  if (!fname || !lname || !email || !pass || !pass2) {
    errEl.textContent = '⚠️ Please fill in all required fields.';
    errEl.style.display = 'block'; return;
  }
  if (!email.includes('@')) {
    errEl.textContent = '⚠️ Please enter a valid email address.';
    errEl.style.display = 'block'; return;
  }
  if (pass.length < 6) {
    errEl.textContent = '⚠️ Password must be at least 6 characters.';
    errEl.style.display = 'block'; return;
  }
  if (pass !== pass2) {
    errEl.textContent = '❌ Passwords do not match.';
    errEl.style.display = 'block'; return;
  }
  if (!terms) {
    errEl.textContent = '⚠️ You must agree to the Terms of Service.';
    errEl.style.display = 'block'; return;
  }

  // Check duplicate
  const users = JSON.parse(localStorage.getItem('pz_users') || '[]');
  if (users.find(u => u.email === email)) {
    errEl.textContent = '❌ An account with this email already exists.';
    errEl.style.display = 'block'; return;
  }

  // Save user (no auto-login — redirect to login page)
  users.push({ fname, lname, email, phone, password: pass });
  localStorage.setItem('pz_users', JSON.stringify(users));

  sucEl.textContent = '✅ Account created! Please login with your credentials.';
  sucEl.style.display = 'block';
  showToast('🎉 Account created! Please login, ' + fname + '.');
  // Pre-fill login email for convenience
  setTimeout(() => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-login').classList.add('active');
    window.scrollTo(0, 0);
    const loginEmail = document.getElementById('login-email');
    if (loginEmail) loginEmail.value = email;
  }, 1800);
}

// ===== LOGOUT =====
function logoutUser() {
  currentUser = null;
  localStorage.removeItem('pz_user');
  updateAuthUI();
  showToast('👋 You have been logged out.');
  showPage('home');
}

// =====================================================
// ===== USER MENU DROPDOWN =========================
// =====================================================
function toggleUserMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('user-dropdown');
  if (menu) menu.classList.toggle('open');
}
function closeUserMenu() {
  const menu = document.getElementById('user-dropdown');
  if (menu) menu.classList.remove('open');
}
document.addEventListener('click', (e) => {
  const wrap = document.getElementById('nav-user');
  if (wrap && !wrap.contains(e.target)) closeUserMenu();
});

// =====================================================
// ===== ORDER HISTORY (MY ORDERS) ==================
// =====================================================
function renderMyOrders() {
  const el = document.getElementById('myorders-list');
  if (!el) return;
  if (!currentUser) { el.innerHTML = ''; return; }

  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]')
    .filter(o => o.email === currentUser.email);

  if (!orders.length) {
    el.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">📦</div>
        <h3>No orders yet</h3>
        <p style="margin-bottom:2rem;">Your past orders will show up here once you place one.</p>
        <a href="#" class="btn-primary" onclick="showPage('products')">Start Shopping</a>
      </div>`;
    return;
  }

  el.innerHTML = orders.slice().reverse().map(o => `
    <div class="order-card">
      <div class="order-header">
        <div>
          <div class="order-id">${o.id}</div>
          <div style="font-size:0.78rem;color:var(--gray);margin-top:0.2rem;">${new Date(o.date).toLocaleString()}</div>
        </div>
        <span class="order-status status-${o.status}">${o.status === 'pending' ? '⏳ Pending' : o.status === 'approved' ? '✅ Approved' : '❌ Rejected'}</span>
      </div>
      <div class="order-info">
        <strong>Items:</strong> ${o.items}<br/>
        <strong>Payment:</strong> ${o.method}${o.phone && o.phone !== 'N/A' ? ' · ' + o.phone : ''}<br/>
        <strong>Total:</strong> <span style="color:var(--gold);font-family:'Orbitron',sans-serif;">${ghs(o.amount)}</span>
      </div>
      <div class="order-actions">
        <button class="btn-outline" style="padding:0.4rem 1rem;font-size:0.8rem;" onclick="trackFromHistory('${o.id}')">🔍 Track this order</button>
      </div>
    </div>
  `).join('');
}

function trackFromHistory(id) {
  showPage('track');
  setTimeout(() => {
    const input = document.getElementById('track-order-id');
    if (input) input.value = id;
    trackOrder();
  }, 0);
}

// =====================================================
// ===== TRACK ORDER =================================
// =====================================================
function resetTrackPage() {
  const result = document.getElementById('track-result');
  if (result) result.style.display = 'none';
}

function trackOrder() {
  const idInput = document.getElementById('track-order-id');
  const id = idInput ? idInput.value.trim() : '';
  const resultEl = document.getElementById('track-result');
  if (!resultEl) return;

  if (!id) { showToast('⚠️ Please enter your Order ID.'); return; }

  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  const order = orders.find(o => o.id.toLowerCase() === id.toLowerCase());

  resultEl.style.display = 'block';

  if (!order) {
    resultEl.innerHTML = `
      <div class="empty-cart">
        <div class="empty-cart-icon">🔍</div>
        <h3>Order not found</h3>
        <p>We couldn't find an order with ID "<strong>${id}</strong>". Please check the ID and try again.</p>
      </div>`;
    return;
  }

  // Build a simple visual timeline from the order status
  const steps = [
    { key: 'placed',   label: 'Order Placed',      icon: '🛒' },
    { key: 'confirmed', label: 'Payment Confirmed', icon: '💳' },
    { key: 'shipped',  label: 'Shipped',           icon: '🚚' },
    { key: 'delivered', label: 'Delivered',         icon: '📦' },
  ];

  let activeSteps = 1; // placed is always true
  let cancelled = false;
  if (order.status === 'approved') {
    const hoursSince = (Date.now() - new Date(order.date).getTime()) / 3600000;
    activeSteps = hoursSince > 48 ? 4 : hoursSince > 12 ? 3 : 2;
  } else if (order.status === 'rejected') {
    cancelled = true;
  }

  const timelineHTML = cancelled ? `
    <div style="text-align:center;padding:2rem 1rem;">
      <div style="font-size:2.5rem;margin-bottom:1rem;">❌</div>
      <h3 style="color:var(--danger);margin-bottom:0.5rem;">Order Cancelled / Payment Rejected</h3>
      <p style="color:var(--gray);">Please contact support if you believe this is a mistake.</p>
    </div>
  ` : `
    <div class="track-timeline">
      ${steps.map((s, i) => `
        <div class="track-step ${i < activeSteps ? 'done' : ''}">
          <div class="track-step-icon">${s.icon}</div>
          <div class="track-step-label">${s.label}</div>
        </div>
      `).join('')}
    </div>
  `;

  resultEl.innerHTML = `
    <div class="order-card">
      <div class="order-header">
        <div>
          <div class="order-id">${order.id}</div>
          <div style="font-size:0.78rem;color:var(--gray);margin-top:0.2rem;">Placed ${new Date(order.date).toLocaleString()}</div>
        </div>
        <span class="order-status status-${order.status}">${order.status === 'pending' ? '⏳ Pending' : order.status === 'approved' ? '✅ Approved' : '❌ Rejected'}</span>
      </div>
      <div class="order-info">
        <strong>Customer:</strong> ${order.customer}<br/>
        <strong>Items:</strong> ${order.items}<br/>
        <strong>Payment:</strong> ${order.method}<br/>
        <strong>Total:</strong> <span style="color:var(--gold);font-family:'Orbitron',sans-serif;">${ghs(order.amount)}</span>
      </div>
    </div>
    ${timelineHTML}
  `;
}

// =====================================================
// ===== MANAGE PROFILE ==============================
// =====================================================
function loadProfile() {
  if (!currentUser) return;
  const fEl = document.getElementById('profile-fname');
  const lEl = document.getElementById('profile-lname');
  const eEl = document.getElementById('profile-email');
  const pEl = document.getElementById('profile-phone');
  const npEl = document.getElementById('profile-newpass');
  if (!fEl) return;

  fEl.value = currentUser.fname || '';
  lEl.value = currentUser.lname || '';
  eEl.value = currentUser.email || '';
  if (npEl) npEl.value = '';

  const users = JSON.parse(localStorage.getItem('pz_users') || '[]');
  const u = users.find(x => x.email === currentUser.email);
  pEl.value = u ? (u.phone || '') : '';

  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]').filter(o => o.email === currentUser.email);
  const statEl = document.getElementById('profile-order-count');
  if (statEl) statEl.textContent = orders.length;
}

function saveProfile() {
  if (!currentUser) return;
  const fname = document.getElementById('profile-fname').value.trim();
  const lname = document.getElementById('profile-lname').value.trim();
  const phone = document.getElementById('profile-phone').value.trim();
  const newPass = document.getElementById('profile-newpass').value;
  const errEl = document.getElementById('profile-error');

  if (errEl) errEl.style.display = 'none';

  if (!fname || !lname) {
    if (errEl) { errEl.textContent = '⚠️ First and last name are required.'; errEl.style.display = 'block'; }
    return;
  }
  if (newPass && newPass.length < 6) {
    if (errEl) { errEl.textContent = '⚠️ New password must be at least 6 characters.'; errEl.style.display = 'block'; }
    return;
  }

  const users = JSON.parse(localStorage.getItem('pz_users') || '[]');
  const idx = users.findIndex(u => u.email === currentUser.email);
  if (idx > -1) {
    users[idx].fname = fname;
    users[idx].lname = lname;
    users[idx].phone = phone;
    if (newPass) users[idx].password = newPass;
    localStorage.setItem('pz_users', JSON.stringify(users));
  }

  currentUser.fname = fname;
  currentUser.lname = lname;
  localStorage.setItem('pz_user', JSON.stringify(currentUser));
  updateAuthUI();

  const npEl = document.getElementById('profile-newpass');
  if (npEl) npEl.value = '';
  showToast('✅ Profile updated successfully!');
}

// ===== TOGGLE PASSWORD VISIBILITY =====
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === 'password') { input.type = 'text'; btn.textContent = '🙈'; }
  else { input.type = 'password'; btn.textContent = '👁'; }
}

// ===== PASSWORD STRENGTH =====
function checkPasswordStrength(val) {
  const fill = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!fill || !label) return;

  let score = 0;
  if (val.length >= 6) score++;
  if (val.length >= 10) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: '0%',   color: 'transparent', text: '' },
    { pct: '25%',  color: '#e74c3c',     text: '🔴 Weak' },
    { pct: '50%',  color: '#e67e22',     text: '🟠 Fair' },
    { pct: '75%',  color: '#f1c40f',     text: '🟡 Good' },
    { pct: '100%', color: '#27ae60',     text: '🟢 Strong' },
  ];
  const lvl = levels[Math.min(score, 4)];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
}

// ===== SOCIAL LOGIN (Demo) =====
function socialLogin(provider) {
  currentUser = { fname: provider + ' User', lname: '', email: provider.toLowerCase() + '@demo.com' };
  localStorage.setItem('pz_user', JSON.stringify(currentUser));
  updateAuthUI();
  showToast('✅ Signed in with ' + provider + '!');
  const redirect = sessionStorage.getItem('pz_redirect') || 'home';
  sessionStorage.removeItem('pz_redirect');
  showPage(redirect);
}

// ===== INIT AUTH =====
document.addEventListener('DOMContentLoaded', () => {
  updateAuthUI();
});

// ===================================================
// ===== ADMIN PANEL =================================
// ===================================================

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin123';
let adminLoggedIn = false;
let orderFilter = 'all';

// ===== ADMIN LOGIN =====
function adminLogin() {
  const u = document.getElementById('admin-user').value.trim();
  const p = document.getElementById('admin-pass').value;
  const err = document.getElementById('admin-login-error');
  err.style.display = 'none';
  if (!u || !p) { err.textContent = '⚠️ Please enter credentials.'; err.style.display = 'block'; return; }
  if (u !== ADMIN_USER || p !== ADMIN_PASS) { err.textContent = '❌ Invalid username or password.'; err.style.display = 'block'; return; }
  adminLoggedIn = true;
  showPage('admin');
  loadAdminDashboard();
}

function adminLogout() {
  adminLoggedIn = false;
  // Go to login page directly (bypass auth gate)
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-login').classList.add('active');
  window.scrollTo(0, 0);
  showToast('👋 Admin logged out.');
}

// ===== ADMIN TAB SWITCHING =====
function adminTab(tab, el) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.admin-nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('atab-' + tab).classList.add('active');
  el.classList.add('active');
  if (tab === 'dashboard') loadAdminDashboard();
  if (tab === 'orders')    loadAdminOrders();
  if (tab === 'products')  loadAdminProducts();
  if (tab === 'reviews')   loadAdminReviews();
  if (tab === 'users')     loadAdminUsers();
}


// ===== LOAD DASHBOARD =====
function loadAdminDashboard() {
  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  const users  = JSON.parse(localStorage.getItem('pz_users')  || '[]');
  const revenue = orders.filter(o => o.status === 'approved').reduce((s,o) => s + o.amount, 0);
  const pending = orders.filter(o => o.status === 'pending').length;

  document.getElementById('stat-revenue').textContent = ghs(revenue);
  document.getElementById('stat-orders').textContent  = orders.length;
  document.getElementById('stat-pending').textContent = pending;
  document.getElementById('stat-users').textContent   = users.length;

  const recent = orders.slice(-5).reverse();
  const el = document.getElementById('admin-recent-orders');
  if (!recent.length) { el.innerHTML = '<div style="text-align:center;padding:3rem 1rem;color:var(--gray);"><div style="font-size:3rem;margin-bottom:1rem;opacity:0.3;">📦</div><p>No orders yet. Orders will appear here once customers start placing them.</p></div>'; return; }
  el.innerHTML = recent.map(o => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:0.7rem 0;border-bottom:1px solid var(--dark3);font-size:0.85rem;flex-wrap:wrap;gap:0.5rem;">
      <span style="color:var(--gold);font-family:'Orbitron',sans-serif;font-size:0.78rem;">${o.id}</span>
      <span>${o.customer}</span>
      <span style="color:var(--gray);">${o.method}</span>
      <span style="font-family:'Orbitron',sans-serif;color:var(--gold);">${ghs(o.amount)}</span>
      <span class="order-status status-${o.status}">${o.status}</span>
    </div>
  `).join('');
}

// ===== LOAD ORDERS =====
function loadAdminOrders() {
  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  const filtered = orderFilter === 'all' ? orders : orders.filter(o => o.status === orderFilter);
  const el = document.getElementById('admin-orders-list');
  if (!filtered.length) { el.innerHTML = '<p style="color:var(--gray);padding:2rem 0;">No orders found.</p>'; return; }
  el.innerHTML = filtered.reverse().map(o => `
    <div class="order-card">
      <div class="order-header">
        <div>
          <div class="order-id">${o.id}</div>
          <div style="font-size:0.78rem;color:var(--gray);margin-top:0.2rem;">${new Date(o.date).toLocaleString()}</div>
        </div>
        <span class="order-status status-${o.status}">${o.status === 'pending' ? '⏳ Pending' : o.status === 'approved' ? '✅ Approved' : '❌ Rejected'}</span>
      </div>
      <div class="order-info">
        <strong>Customer:</strong> ${o.customer} &nbsp;|&nbsp; <strong>Email:</strong> ${o.email}<br/>
        <strong>Items:</strong> ${o.items}<br/>
        <strong>Payment:</strong> ${o.method} ${o.phone !== 'N/A' ? '· ' + o.phone : ''} &nbsp;|&nbsp; <strong>Total:</strong> <span style="color:var(--gold);font-family:'Orbitron',sans-serif;">$${o.amount}</span>
      </div>
      ${o.status === 'pending' ? `
      <div class="order-actions">
        <button class="btn-approve" onclick="updateOrderStatus('${o.id}','approved')">✅ Approve Payment</button>
        <button class="btn-reject"  onclick="updateOrderStatus('${o.id}','rejected')">❌ Reject</button>
      </div>` : o.status === 'approved' ? `<div class="order-actions"><button class="btn-reject" onclick="updateOrderStatus('${o.id}','rejected')">❌ Revoke</button></div>`
      : `<div class="order-actions"><button class="btn-approve" onclick="updateOrderStatus('${o.id}','approved')">✅ Re-approve</button></div>`}
    </div>
  `).join('');
}

function filterOrders(status, btn) {
  orderFilter = status;
  document.querySelectorAll('.admin-filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  loadAdminOrders();
}

function updateOrderStatus(id, status) {
  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  const o = orders.find(x => x.id === id);
  if (o) { o.status = status; localStorage.setItem('pz_orders', JSON.stringify(orders)); }
  showToast(status === 'approved' ? '✅ Payment approved!' : '❌ Order rejected.');
  loadAdminOrders();
  loadAdminDashboard();
}

// ===== LOAD PRODUCTS =====
function loadAdminProducts() {
  const el = document.getElementById('admin-products-table');
  el.innerHTML = products.map(p => `
    <div class="admin-product-row">
      <div class="admin-prod-img">
        ${p.img ? `<img src="${p.img}" alt="${p.name}" onerror="this.parentElement.textContent='${p.emoji}'" />` : p.emoji}
      </div>
      <div class="admin-prod-info">
        <div class="admin-prod-name">${p.name}</div>
        <div class="admin-prod-brand">${p.brand} · ${categoryName(p.category)}</div>
      </div>
      <div class="admin-prod-price">${ghs(p.price)}</div>
      <div class="admin-prod-actions">
        <button class="btn-edit" onclick="editProduct(${p.id})">✏️ Edit</button>
        <button class="btn-delete" onclick="deleteProduct(${p.id})">🗑️ Delete</button>
      </div>
    </div>
  `).join('');
}

function openAddProduct() {
  document.getElementById('pf-id').value = '';
  document.getElementById('pf-name').value = '';
  document.getElementById('pf-brand').value = '';
  document.getElementById('pf-price').value = '';
  document.getElementById('pf-oldprice').value = '';
  document.getElementById('pf-img').value = '';
  document.getElementById('pf-specs').value = '';
  document.getElementById('pf-desc').value = '';
  document.getElementById('pf-display').value = '';
  document.getElementById('pf-camera').value = '';
  document.getElementById('pf-ram').value = '';
  document.getElementById('pf-storage').value = '';
  document.getElementById('pf-badge').value = '';
  document.getElementById('pf-cat').value = 'smartphones';
  document.getElementById('product-form-title').textContent = 'ADD NEW PRODUCT';
  document.getElementById('product-form-wrap').style.display = 'block';
  document.getElementById('product-form-wrap').scrollIntoView({ behavior: 'smooth' });
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  document.getElementById('pf-id').value = p.id;
  document.getElementById('pf-name').value = p.name;
  document.getElementById('pf-brand').value = p.brand;
  document.getElementById('pf-cat').value = p.category;
  document.getElementById('pf-badge').value = p.badge || '';
  document.getElementById('pf-price').value = p.price;
  document.getElementById('pf-oldprice').value = p.oldPrice || '';
  document.getElementById('pf-img').value = p.img || '';
  document.getElementById('pf-specs').value = p.specs || '';
  document.getElementById('pf-desc').value = p.desc || '';
  document.getElementById('pf-display').value = p.display || '';
  document.getElementById('pf-camera').value = p.camera || '';
  document.getElementById('pf-ram').value = p.ram || '';
  document.getElementById('pf-storage').value = p.storage || '';
  document.getElementById('product-form-title').textContent = 'EDIT PRODUCT';
  document.getElementById('product-form-wrap').style.display = 'block';
  document.getElementById('product-form-wrap').scrollIntoView({ behavior: 'smooth' });
}

function saveProduct() {
  const name  = document.getElementById('pf-name').value.trim();
  const brand = document.getElementById('pf-brand').value.trim();
  const price = parseFloat(document.getElementById('pf-price').value);
  if (!name || !brand || !price) { showToast('⚠️ Name, Brand and Price are required.'); return; }

  const id = document.getElementById('pf-id').value;
  const newProd = {
    id: id ? parseInt(id) : Date.now(),
    name, brand,
    category: document.getElementById('pf-cat').value,
    badge: document.getElementById('pf-badge').value || null,
    price,
    oldPrice: parseFloat(document.getElementById('pf-oldprice').value) || null,
    img: document.getElementById('pf-img').value.trim() || null,
    emoji: '📱',
    specs: document.getElementById('pf-specs').value.trim(),
    desc:  document.getElementById('pf-desc').value.trim(),
    display:  document.getElementById('pf-display').value.trim(),
    camera:   document.getElementById('pf-camera').value.trim(),
    ram:      document.getElementById('pf-ram').value.trim(),
    storage:  document.getElementById('pf-storage').value.trim(),
    battery: ''
  };

  if (id) {
    const idx = products.findIndex(p => p.id === parseInt(id));
    if (idx > -1) products[idx] = newProd;
    showToast('✅ Product updated!');
  } else {
    products.push(newProd);
    showToast('✅ Product added!');
  }
  cancelProductForm();
  loadAdminProducts();
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  const idx = products.findIndex(p => p.id === id);
  if (idx > -1) products.splice(idx, 1);
  showToast('🗑️ Product deleted.');
  loadAdminProducts();
}

function cancelProductForm() {
  document.getElementById('product-form-wrap').style.display = 'none';
}

// ===== LOAD REVIEWS =====
function loadAdminReviews() {
  const el = document.getElementById('admin-reviews-list');
  const siteReviews = Array.isArray(JSON.parse(localStorage.getItem('pz_reviews') || 'null'))
    ? JSON.parse(localStorage.getItem('pz_reviews'))
    : reviews;
  const productReviewMap = JSON.parse(localStorage.getItem('pz_product_reviews') || '{}');

  const siteMarkup = siteReviews.length
    ? siteReviews.map(r => `
        <div style="background:var(--dark2);border:1px solid var(--dark3);border-radius:10px;padding:1rem;margin-bottom:1rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:0.6rem;">
            <div>
              <div style="font-weight:600;">${r.name}</div>
              <div style="font-size:0.8rem;color:var(--gray);">${r.date}</div>
            </div>
            <div style="color:var(--gold);">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
          </div>
          <div style="color:var(--light);line-height:1.7;">${r.comment}</div>
        </div>
      `).join('')
    : '<p style="color:var(--gray);padding:1rem 0;">No store reviews yet.</p>';

  const productItems = Object.entries(productReviewMap)
    .filter(([, items]) => Array.isArray(items) && items.length)
    .map(([productId, items]) => {
      const product = products.find(p => p.id === Number(productId));
      return { product, items };
    });

  const productMarkup = productItems.length
    ? productItems.map(({ product, items }) => `
        <div style="margin-top:1.5rem;">
          <h3 style="font-family:'Orbitron',sans-serif;font-size:0.9rem;color:var(--gold);margin-bottom:0.8rem;">${product ? product.name : 'Product #' + productId}</h3>
          ${items.map(r => `
            <div style="background:var(--dark2);border:1px solid var(--dark3);border-radius:10px;padding:1rem;margin-bottom:0.8rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;margin-bottom:0.5rem;">
                <div>
                  <div style="font-weight:600;">${r.name}</div>
                  <div style="font-size:0.8rem;color:var(--gray);">${r.date}</div>
                </div>
                <div style="color:var(--gold);">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
              </div>
              <div style="color:var(--light);line-height:1.7;">${r.comment}</div>
            </div>
          `).join('')}
        </div>
      `).join('')
    : '<p style="color:var(--gray);padding:1rem 0;">No product reviews yet.</p>';

  el.innerHTML = `
    <div style="margin-bottom:2rem;">
      <h3 style="font-family:'Orbitron',sans-serif;font-size:0.9rem;color:var(--gold);margin-bottom:0.8rem;">STORE REVIEWS</h3>
      ${siteMarkup}
    </div>
    <div>
      <h3 style="font-family:'Orbitron',sans-serif;font-size:0.9rem;color:var(--gold);margin-bottom:0.8rem;">PRODUCT REVIEWS</h3>
      ${productMarkup}
    </div>
  `;
}

// ===== LOAD USERS =====
function loadAdminUsers() {
  const users = JSON.parse(localStorage.getItem('pz_users') || '[]');
  const el = document.getElementById('admin-users-list');
  if (!users.length) { el.innerHTML = '<p style="color:var(--gray);padding:2rem 0;">No registered users yet.</p>'; return; }
  el.innerHTML = users.map((u, i) => `
    <div class="admin-user-row">
      <div class="admin-user-avatar">👤</div>
      <div class="admin-user-info">
        <div class="admin-user-name">${u.fname} ${u.lname}</div>
        <div class="admin-user-email">${u.email} ${u.phone ? '· ' + u.phone : ''}</div>
      </div>
      <span style="font-size:0.75rem;color:var(--gray);">User #${i+1}</span>
    </div>
  `).join('');
}

// ===== INTERCEPT ORDERS ON PLACE ORDER =====
// Patch placeOrder to also save to pz_orders
const _origPlaceOrder = placeOrder;
// Override to record order
window.__recordOrder = function(method, amount) {
  const orders = JSON.parse(localStorage.getItem('pz_orders') || '[]');
  const user = currentUser || { fname: 'Guest', lname: '', email: 'guest@phonezone.com' };
  const momoNum = document.getElementById('momo-number') ? document.getElementById('momo-number').value : 'N/A';
  orders.push({
    id: 'ORD-' + String(orders.length + 1).padStart(4, '0'),
    customer: user.fname + ' ' + user.lname,
    email: user.email,
    method: method,
    phone: method === 'MTN MoMo' ? '+233' + momoNum : 'N/A',
    amount: amount,
    items: cart.map(i => i.name + ' ×' + i.qty).join(', '),
    status: 'pending',
    date: new Date().toISOString()
  });
  localStorage.setItem('pz_orders', JSON.stringify(orders));
};
