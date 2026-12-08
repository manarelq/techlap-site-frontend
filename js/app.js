/* =============================================
   TechLap — Global JavaScript
   ============================================= */

// ── PRODUCTS DATABASE ──────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, brand: 'Apple', name: 'MacBook Pro 16" M3 Max',
    price: 24999, oldPrice: 27999,
    badge: 'new', category: 'pro',
    emoji: '💻',
    specs: ['Puce M3 Max', '36 Go RAM', '1 To SSD', '16.2" XDR 3456×2234'],
    fullSpecs: { CPU: 'Apple M3 Max (16 cœurs)', GPU: 'GPU 40 cœurs', RAM: '36 Go LPDDR5', Stockage: '1 To SSD NVMe', Écran: '16.2" Liquid Retina XDR 3456×2234', Autonomie: '22 heures', Poids: '2.15 kg', OS: 'macOS Sonoma', Ports: '3× USB-C Thunderbolt 4, HDMI, SD, MagSafe 3' },
    stars: 5, reviews: 312,
    description: "Le MacBook Pro 16 pouces avec la puce M3 Max est la machine la plus puissante jamais conçue par Apple. Idéale pour les créatifs, développeurs et professionnels exigeants.",
    stock: 8, warranty: '2 ans Apple', delivery: '24h'
  },
  {
    id: 2, brand: 'ASUS', name: 'ROG Zephyrus G16 2025',
    price: 18500, oldPrice: 21000,
    badge: 'hot', category: 'gaming',
    emoji: '🎮',
    specs: ['RTX 4080 12Go', '32 Go DDR5', '2 To SSD', '16" OLED 240Hz'],
    fullSpecs: { CPU: 'Intel Core i9-14900HX', GPU: 'RTX 4080 12 Go GDDR6', RAM: '32 Go DDR5 5600MHz', Stockage: '2 To PCIe 4.0 SSD', Écran: '16" OLED 2560×1600 240Hz', Autonomie: '9 heures', Poids: '1.85 kg', OS: 'Windows 11 Pro', Ports: '2× USB-A, 2× USB-C Thunderbolt 4, HDMI 2.1, SD' },
    stars: 5, reviews: 198,
    description: "Le Zephyrus G16 représente l'excellence du gaming ultra-portable. Léger, puissant, avec un écran OLED spectaculaire — il redéfinit les standards du jeu en mobilité.",
    stock: 5, warranty: '2 ans ASUS', delivery: '24h'
  },
  {
    id: 3, brand: 'Dell', name: 'XPS 15 OLED 9530',
    price: 15900, oldPrice: 17500,
    badge: 'sale', category: 'pro',
    emoji: '🖥️',
    specs: ['i9-13900H', '32 Go DDR5', '1 To SSD', '15.6" OLED 3.5K'],
    fullSpecs: { CPU: 'Intel Core i9-13900H (14 cœurs)', GPU: 'NVIDIA GeForce RTX 4060 8 Go', RAM: '32 Go LPDDR5', Stockage: '1 To NVMe SSD', Écran: '15.6" OLED 3456×2160 60Hz', Autonomie: '13 heures', Poids: '1.86 kg', OS: 'Windows 11 Pro', Ports: '2× Thunderbolt 4, 1× USB-A 3.2, SD, jack 3.5mm' },
    stars: 4, reviews: 142,
    description: "Le Dell XPS 15 OLED est le choix des créatifs professionnels qui veulent la puissance d'un poste fixe dans un design ultrafin et élégant.",
    stock: 12, warranty: '2 ans Dell', delivery: '48h'
  },
  {
    id: 4, brand: 'Lenovo', name: 'ThinkPad X1 Carbon Gen 12',
    price: 13200, oldPrice: null,
    badge: '', category: 'pro',
    emoji: '💼',
    specs: ['i7-1365U vPro', '16 Go LPDDR5', '512 Go SSD', '14" IPS 2.8K'],
    fullSpecs: { CPU: 'Intel Core i7-1365U vPro (10 cœurs)', GPU: 'Intel Iris Xe Graphics', RAM: '16 Go LPDDR5', Stockage: '512 Go SSD PCIe 4.0', Écran: '14" IPS 2880×1800 60Hz', Autonomie: '19 heures', Poids: '1.12 kg', OS: 'Windows 11 Pro', Ports: '2× Thunderbolt 4, 2× USB-A 3.2, HDMI 2.0, 4G LTE optionnel' },
    stars: 5, reviews: 287,
    description: "L'icône de la productivité business. Le ThinkPad X1 Carbon Gen 12 est reconnu mondialement pour sa fiabilité militaire, sa légèreté exceptionnelle et sa sécurité avancée.",
    stock: 15, warranty: '3 ans Lenovo Premier', delivery: '24h'
  },
  {
    id: 5, brand: 'HP', name: 'Spectre x360 14" 2-en-1',
    price: 11999, oldPrice: 13500,
    badge: 'sale', category: 'ultrabook',
    emoji: '✨',
    specs: ['i7-1355U', '16 Go LPDDR5', '1 To SSD', '14" AMOLED 2.8K'],
    fullSpecs: { CPU: 'Intel Core i7-1355U (10 cœurs)', GPU: 'Intel Iris Xe Graphics', RAM: '16 Go LPDDR5', Stockage: '1 To SSD NVMe', Écran: '14" AMOLED 2880×1800 90Hz tactile 360°', Autonomie: '17 heures', Poids: '1.41 kg', OS: 'Windows 11 Home', Ports: '2× Thunderbolt 4, USB-A 3.2, jack 3.5mm' },
    stars: 4, reviews: 89,
    description: "Le HP Spectre x360 est un chef-d'œuvre d'ingénierie alliant un design luxueux à une versatilité 2-en-1 remarquable. Parfait pour la créativité nomade.",
    stock: 9, warranty: '2 ans HP', delivery: '24h'
  },
  {
    id: 6, brand: 'Acer', name: 'Swift X 14 SFX14-72G',
    price: 8490, oldPrice: null,
    badge: 'new', category: 'ultrabook',
    emoji: '⚡',
    specs: ['Ryzen 7 7745H', '16 Go DDR5', '512 Go SSD', '14.5" WQXGA+'],
    fullSpecs: { CPU: 'AMD Ryzen 7 7745H (8 cœurs)', GPU: 'NVIDIA GeForce RTX 4060 8 Go', RAM: '16 Go DDR5 4800MHz', Stockage: '512 Go PCIe 4.0 SSD', Écran: '14.5" IPS WQXGA+ 2560×1600 120Hz', Autonomie: '10 heures', Poids: '1.6 kg', OS: 'Windows 11 Home', Ports: '2× USB-A 3.2, USB-C 3.2, Thunderbolt 4, HDMI 2.1, SD' },
    stars: 4, reviews: 64,
    description: "L'Acer Swift X 14 offre un rapport performance/prix imbattable. Avec sa RTX 4060 dans un châssis ultrafin, c'est la machine polyvalente par excellence.",
    stock: 18, warranty: '2 ans Acer', delivery: '24h'
  },
  {
    id: 7, brand: 'MSI', name: 'Stealth 16 AI Studio A1V',
    price: 21900, oldPrice: null,
    badge: 'hot', category: 'gaming',
    emoji: '🔥',
    specs: ['Core Ultra 9 185H', '32 Go DDR5', '2 To SSD', '16" 4K OLED 120Hz'],
    fullSpecs: { CPU: 'Intel Core Ultra 9 185H (24 cœurs)', GPU: 'NVIDIA GeForce RTX 4080 12 Go', RAM: '32 Go DDR5 5600MHz', Stockage: '2 To PCIe 4.0 SSD', Écran: '16" OLED 4K UHD 120Hz', Autonomie: '8 heures', Poids: '2.0 kg', OS: 'Windows 11 Pro', Ports: '3× USB-A, 2× USB-C Thunderbolt 5, HDMI 2.1, SD, RJ45' },
    stars: 5, reviews: 55,
    description: "Le MSI Stealth 16 AI Studio représente le summum du gaming : IA intégrée, écran OLED 4K, RTX 4080 — une bête absolue dans un design remarquablement mince.",
    stock: 4, warranty: '2 ans MSI', delivery: '48h'
  },
  {
    id: 8, brand: 'Acer', name: 'Aspire 5 A515-58M',
    price: 5490, oldPrice: null,
    badge: '', category: 'budget',
    emoji: '💡',
    specs: ['Ryzen 5 7520U', '8 Go DDR5', '512 Go SSD', '15.6" FHD IPS'],
    fullSpecs: { CPU: 'AMD Ryzen 5 7520U (4 cœurs)', GPU: 'AMD Radeon 610M', RAM: '8 Go DDR5', Stockage: '512 Go SSD NVMe', Écran: '15.6" IPS Full HD 1920×1080 60Hz', Autonomie: '12 heures', Poids: '1.7 kg', OS: 'Windows 11 Home S', Ports: '2× USB-A 3.2, USB-C 3.2, HDMI 2.0, RJ45, SD' },
    stars: 4, reviews: 201,
    description: "L'Acer Aspire 5 est la référence des PC portables d'entrée de gamme. Fiable, polyvalent, avec une excellente autonomie — parfait pour les étudiants et le bureau.",
    stock: 25, warranty: '2 ans Acer', delivery: '24h'
  },
  {
    id: 9, brand: 'Samsung', name: 'Galaxy Book4 Pro 360',
    price: 14900, oldPrice: 16500,
    badge: 'new', category: 'ultrabook',
    emoji: '🌟',
    specs: ['Core Ultra 7 155H', '16 Go LPDDR5', '1 To SSD', '16" AMOLED 3K'],
    fullSpecs: { CPU: 'Intel Core Ultra 7 155H (22 cœurs)', GPU: 'Intel Arc Graphics', RAM: '16 Go LPDDR5', Stockage: '1 To NVMe SSD', Écran: '16" Dynamic AMOLED 3K 2880×1800 120Hz tactile 360°', Autonomie: '18 heures', Poids: '1.66 kg', OS: 'Windows 11 Home', Ports: '2× Thunderbolt 4, USB-A 3.2, USB-C, jack 3.5mm' },
    stars: 5, reviews: 73,
    description: "Le Samsung Galaxy Book4 Pro 360 est l'alliance parfaite d'un écran AMOLED exceptionnel et d'une polyvalence 2-en-1. Intégration Samsung ecosystem inégalée.",
    stock: 7, warranty: '2 ans Samsung', delivery: '24h'
  },
  {
    id: 10, brand: 'HP', name: 'Omen Transcend 14',
    price: 16200, oldPrice: 18000,
    badge: 'sale', category: 'gaming',
    emoji: '👾',
    specs: ['Core Ultra 7 155H', 'RTX 4070 8Go', '16 Go DDR5', '14" IPS 165Hz'],
    fullSpecs: { CPU: 'Intel Core Ultra 7 155H', GPU: 'NVIDIA GeForce RTX 4070 8 Go', RAM: '16 Go DDR5', Stockage: '1 To SSD PCIe 4.0', Écran: '14" IPS 2560×1600 165Hz', Autonomie: '11 heures', Poids: '1.41 kg', OS: 'Windows 11 Home', Ports: '2× Thunderbolt 4, USB-A 3.2, HDMI 2.1, SD, jack' },
    stars: 4, reviews: 41,
    description: "Le HP Omen Transcend 14 repousse les limites du gaming portable en étant le plus léger de sa catégorie. RTX 4070 dans moins de 1.5 kg — une prouesse technique.",
    stock: 6, warranty: '2 ans HP', delivery: '48h'
  },
  {
    id: 11, brand: 'Lenovo', name: 'IdeaPad Slim 5 Gen 9',
    price: 6990, oldPrice: null,
    badge: '', category: 'budget',
    emoji: '📘',
    specs: ['Ryzen 7 8745H', '16 Go DDR5', '512 Go SSD', '14" IPS 2.8K'],
    fullSpecs: { CPU: 'AMD Ryzen 7 8745H (8 cœurs)', GPU: 'AMD Radeon 780M', RAM: '16 Go DDR5', Stockage: '512 Go SSD NVMe', Écran: '14" IPS 2880×1800 90Hz', Autonomie: '15 heures', Poids: '1.47 kg', OS: 'Windows 11 Home', Ports: '2× USB-A, USB-C, HDMI, SD, jack' },
    stars: 4, reviews: 118,
    description: "Le Lenovo IdeaPad Slim 5 Gen 9 offre une expérience premium à prix accessible. Son processeur Ryzen 8000H et son écran 2.8K en font une affaire exceptionnelle.",
    stock: 20, warranty: '2 ans Lenovo', delivery: '24h'
  },
  {
    id: 12, brand: 'Microsoft', name: 'Surface Laptop 6 13.5"',
    price: 10990, oldPrice: 12500,
    badge: 'new', category: 'ultrabook',
    emoji: '🪟',
    specs: ['Core Ultra 5 135H', '16 Go LPDDR5', '512 Go SSD', '13.5" PixelSense 2K'],
    fullSpecs: { CPU: 'Intel Core Ultra 5 135H', GPU: 'Intel Arc Graphics', RAM: '16 Go LPDDR5', Stockage: '512 Go SSD NVMe', Écran: '13.5" PixelSense 2256×1504 120Hz tactile', Autonomie: '19 heures', Poids: '1.34 kg', OS: 'Windows 11 Pro', Ports: '2× USB-C Thunderbolt 4, USB-A 3.1, jack 3.5mm' },
    stars: 4, reviews: 96,
    description: "Le Surface Laptop 6 représente l'essence même de Microsoft : un design épuré, une intégration Windows parfaite et une autonomie classe affaires exceptionnelle.",
    stock: 11, warranty: '2 ans Microsoft', delivery: '24h'
  },
];

// ── CART MANAGEMENT ────────────────────────────────────────────────
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem('techlap_cart') || '[]'); } catch { return []; }
  },
  save(items) {
    localStorage.setItem('techlap_cart', JSON.stringify(items));
    Cart.updateBadge();
  },
  add(productId, qty = 1) {
    const items = Cart.get();
    const existing = items.find(i => i.id === productId);
    if (existing) existing.qty = Math.min(existing.qty + qty, 10);
    else items.push({ id: productId, qty });
    Cart.save(items);
    showToast('✅ Produit ajouté au panier !');
    Cart.updateBadge();
  },
  remove(productId) {
    const items = Cart.get().filter(i => i.id !== productId);
    Cart.save(items);
  },
  updateQty(productId, qty) {
    const items = Cart.get();
    const item = items.find(i => i.id === productId);
    if (item) { item.qty = qty; Cart.save(items); }
  },
  total() {
    return Cart.get().reduce((sum, i) => {
      const p = PRODUCTS.find(p => p.id === i.id);
      return sum + (p ? p.price * i.qty : 0);
    }, 0);
  },
  count() {
    return Cart.get().reduce((sum, i) => sum + i.qty, 0);
  },
  updateBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      const c = Cart.count();
      badge.textContent = c;
      badge.style.display = c > 0 ? 'flex' : 'none';
    }
  }
};

// ── WISHLIST ────────────────────────────────────────────────────────
const Wishlist = {
  get() {
    try { return JSON.parse(localStorage.getItem('techlap_wishlist') || '[]'); } catch { return []; }
  },
  toggle(id) {
    const list = Wishlist.get();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else list.push(id);
    localStorage.setItem('techlap_wishlist', JSON.stringify(list));
    return idx < 0;
  },
  has(id) { return Wishlist.get().includes(id); }
};

// ── TOAST ───────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg = '✅ Action effectuée !', duration = 2800) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ── PRODUCT CARD BUILDER ────────────────────────────────────────────
function buildProductCard(p, opts = {}) {
  const wished = Wishlist.has(p.id);
  const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-img-wrap">
        <div class="product-emoji">${p.emoji}</div>
        ${p.badge ? `<div class="product-badge badge-${p.badge}">${p.badge}</div>` : ''}
        ${discount ? `<div class="product-badge" style="left:auto;right:12px;top:12px;background:rgba(239,68,68,0.15);color:#f87171;border:1px solid rgba(239,68,68,0.3);">-${discount}%</div>` : ''}
        <button class="wish-btn ${wished ? 'active' : ''}" onclick="handleWish(event,${p.id})" title="Favoris">${wished ? '❤️' : '🤍'}</button>
      </div>
      <div class="product-info">
        <div class="product-brand">${p.brand}</div>
        <div class="product-name"><a href="produit.html?id=${p.id}">${p.name}</a></div>
        <div class="product-specs">${p.specs.slice(0,4).map(s => `<span class="spec-tag">${s}</span>`).join('')}</div>
        <div style="margin-bottom:4px">
          <div class="stars">${'★'.repeat(p.stars)}${'☆'.repeat(5-p.stars)}</div>
          <div class="rating-count">${p.reviews} avis</div>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <div class="price-main">${p.price.toLocaleString('fr-FR')} MAD</div>
            ${p.oldPrice ? `<div class="price-old">${p.oldPrice.toLocaleString('fr-FR')} MAD</div>` : ''}
          </div>
          <button class="add-to-cart-btn" onclick="handleAddCart(event,${p.id})" title="Ajouter au panier">+</button>
        </div>
      </div>
    </div>`;
}

function handleWish(e, id) {
  e.stopPropagation(); e.preventDefault();
  const added = Wishlist.toggle(id);
  const btn = e.currentTarget;
  btn.classList.toggle('active', added);
  btn.textContent = added ? '❤️' : '🤍';
  showToast(added ? '❤️ Ajouté aux favoris' : 'Retiré des favoris');
}

function handleAddCart(e, id) {
  e.stopPropagation(); e.preventDefault();
  Cart.add(id);
}

// ── NAVBAR SCROLL ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  // Active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    if (href === path || (path === 'index.html' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
});
