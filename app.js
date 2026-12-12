'use strict';

/*
 * SwitchLab Interactive E-Commerce Prototype
 * TODO(security): This is a client-side academic prototype with simulated data.
 * Before any production launch, implement server-side authentication (OAuth2/OIDC + HttpOnly Secure cookies),
 * CSRF protection, server-side authorization for /admin, real payment gateway webhooks, and parameterized DB queries.
 */

const PRODUCTS = [
  {
    id: 'SL-65',
    name: 'SL-65 Silent Coder',
    category: 'keyboard',
    layout: '65% Compact',
    switchType: 'Silent Tactile',
    connectivity: 'USB-C & Wireless 2.4GHz',
    keycaps: 'PBT Double-Shot Matte',
    price: 549000,
    stock: 14,
    image: 'images/hero_sl65.png',
    shortDesc: 'Keyboard ringkas 65% bersuara sangat senyap untuk sesi ngoding panjang, kerja di kantor, atau ruang bersama.',
    guideNote: 'Ideal bagi pemula yang membutuhkan layout hemat ruang tanpa kehilangan tombol panah dan tidak ingin mengganggu sekitar.',
    acousticScore: 95,
    tactileScore: 76,
    compactScore: 92,
    switchOptions: ['Silent Tactile (Default)', 'Silent Linear']
  },
  {
    id: 'SL-75',
    name: 'SL-75 Studio Pro',
    category: 'keyboard',
    layout: '75% + Rotary Knob',
    switchType: 'Linear Cream',
    connectivity: 'Tri-Mode (USB-C / BT 5.1 / 2.4GHz)',
    keycaps: 'PBT Cherry Profile',
    price: 729000,
    stock: 9,
    image: 'images/prod_sl75.png',
    shortDesc: 'Rangka aluminium anodisasi dengan rotary knob volume, baris tombol F1-F12 lengkap, dan rasa tekan creamy yang ringan.',
    guideNote: 'Cocok untuk desainer, editor, dan pengguna produktivitas yang sering memakai shortcut F-Row dan kontrol media cepat.',
    acousticScore: 78,
    tactileScore: 62,
    compactScore: 80,
    switchOptions: ['Linear Cream (Default)', 'Silent Tactile']
  },
  {
    id: 'SL-TKL',
    name: 'SL-TKL Tactile Work',
    category: 'keyboard',
    layout: '80% Tenkeyless (TKL)',
    switchType: 'Tactile Brown',
    connectivity: 'USB-C Detachable Coiled',
    keycaps: 'PBT Matte Graphite',
    price: 649000,
    stock: 11,
    image: 'images/prod_tkl.png',
    shortDesc: 'Layout standar 80% dengan jarak navigasi familier dan umpan balik taktil tegas untuk pengetikan presisi tinggi.',
    guideNote: 'Pilihan paling mulus untuk transisi dari keyboard laptop atau kantor standar tanpa perlu adaptasi tombol navigasi.',
    acousticScore: 70,
    tactileScore: 90,
    compactScore: 68,
    switchOptions: ['Tactile Brown (Default)', 'Linear Cream']
  },
  {
    id: 'SL-BND',
    name: 'SwitchLab Starter Bundle',
    category: 'bundle',
    layout: '65% + Tester + Deskmat',
    switchType: 'Silent Tactile + 9-Switch Tester',
    connectivity: 'USB-C & Wireless 2.4GHz',
    keycaps: 'PBT Double-Shot + Felt Deskmat',
    price: 699000,
    stock: 7,
    image: 'images/prod_bundle.png',
    shortDesc: 'Paket lengkap pemula: SL-65 Silent Coder, 9-in-1 Switch Tester akrilik, dan deskmat wol abu-abu (hemat Rp99.000).',
    guideNote: 'Dirancang agar pembeli pertama langsung mendapat meja kerja rapi sekaligus memahami karakter 9 switch populer.',
    acousticScore: 95,
    tactileScore: 82,
    compactScore: 90,
    switchOptions: ['Silent Tactile Bundle']
  },
  {
    id: 'SL-TST',
    name: 'Switch Tester & Lube Kit',
    category: 'aksesoris',
    layout: '3x3 Acrylic Block',
    switchType: '9 Switch (Linear, Tactile, Silent)',
    connectivity: 'Non-Elektronik (Alat Uji)',
    keycaps: 'Bonus Switch & Keycap Puller',
    price: 149000,
    stock: 22,
    image: 'images/prod_tester.png',
    shortDesc: 'Blok akrilik 9 switch populer beserta penarik keycap dan switch berbahan baja untuk mencoba rasa tekan sebelum membeli keyboard.',
    guideNote: 'Solusi paling hemat bagi pemula yang ragu menentukan perbedaan switch Linear, Tactile, dan Silent secara langsung.',
    acousticScore: 85,
    tactileScore: 85,
    compactScore: 100,
    switchOptions: ['9-Switch Assorted Pack']
  }
];

const ORDER_STAGES = [
  'Pembayaran Dikonfirmasi',
  'QC & Uji Switch',
  'Dikemas',
  'Dikirim',
  'Selesai'
];

const state = {
  view: 'beranda',
  catalogCategory: 'all',
  catalogQuery: '',
  catalogSort: 'featured',
  finder: {
    activity: 'coding',
    feel: 'silent',
    budget: 'mid'
  },
  cart: [
    { productId: 'SL-65', switchVariant: 'Silent Tactile (Default)', qty: 1 }
  ],
  promoCode: '',
  promoApplied: false,
  orders: [
    {
      id: 'SL-2026-001',
      buyerName: 'Raka Pratama',
      email: 'raka.pratama@mail.example',
      phone: '081288394412',
      city: 'Pamulang, Tangerang Selatan',
      itemsSummary: 'SL-65 Silent Coder (x1)',
      subtotal: 549000,
      discount: 54900,
      shipping: 20000,
      total: 514100,
      payment: 'QRIS Simulasi',
      stageIndex: 4,
      promoUsed: 'FIRSTKEY10'
    },
    {
      id: 'SL-2026-002',
      buyerName: 'Nadya Kusuma',
      email: 'nadya.kusuma@mail.example',
      phone: '081344128821',
      city: 'BSD City, Tangerang Selatan',
      itemsSummary: 'SwitchLab Starter Bundle (x1)',
      subtotal: 699000,
      discount: 69900,
      shipping: 20000,
      total: 649100,
      payment: 'Virtual Account BCA',
      stageIndex: 3,
      promoUsed: 'FIRSTKEY10'
    },
    {
      id: 'SL-2026-003',
      buyerName: 'Bagas Mahendra',
      email: 'bagas.mahendra@mail.example',
      phone: '085677211190',
      city: 'Jakarta Selatan',
      itemsSummary: 'SL-75 Studio Pro (x1)',
      subtotal: 729000,
      discount: 0,
      shipping: 30000,
      total: 759000,
      payment: 'Transfer Bank Mandiri',
      stageIndex: 2,
      promoUsed: '-'
    },
    {
      id: 'SL-2026-004',
      buyerName: 'Putri Anggraini',
      email: 'putri.anggraini@mail.example',
      phone: '081922093304',
      city: 'Depok, Jawa Barat',
      itemsSummary: 'SL-TKL Tactile Work (x1)',
      subtotal: 649000,
      discount: 64900,
      shipping: 20000,
      total: 604100,
      payment: 'QRIS Simulasi',
      stageIndex: 1,
      promoUsed: 'FIRSTKEY10'
    },
    {
      id: 'SL-2026-005',
      buyerName: 'Dimas Saputra',
      email: 'dimas.saputra@mail.example',
      phone: '082190817753',
      city: 'Ciputat, Tangerang Selatan',
      itemsSummary: 'Switch Tester & Lube Kit (x1)',
      subtotal: 149000,
      discount: 0,
      shipping: 20000,
      total: 169000,
      payment: 'QRIS Simulasi',
      stageIndex: 4,
      promoUsed: '-'
    }
  ]
};

function formatRupiah(amount) {
  return 'Rp' + Number(amount).toLocaleString('id-ID');
}

function maskEmail(email) {
  const parts = String(email || '').split('@');
  if (parts.length !== 2 || parts[0].length < 2) {
    return '***@***';
  }
  const local = parts[0];
  return local[0] + '***' + local[local.length - 1] + '@' + parts[1];
}

function maskPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length < 8) {
    return '****';
  }
  return digits.slice(0, 4) + '-****-' + digits.slice(-4);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) {
    node.className = className;
  }
  if (text !== undefined && text !== null) {
    node.textContent = String(text);
  }
  return node;
}

function showToast(message) {
  const region = document.getElementById('toast-region');
  const toast = el('div', 'toast', message);
  region.appendChild(toast);
  window.setTimeout(() => {
    toast.remove();
  }, 3200);
}

function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.view-section').forEach((sec) => {
    const isTarget = sec.id === 'view-' + viewName;
    sec.hidden = !isTarget;
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.view === viewName);
  });
  const nav = document.getElementById('primary-nav');
  const menuBtn = document.getElementById('mobile-menu-btn');
  nav.classList.remove('is-open');
  menuBtn.setAttribute('aria-expanded', 'false');

  if (viewName === 'finder') {
    renderFinderResult();
  } else if (viewName === 'katalog') {
    renderCatalog();
  } else if (viewName === 'lacak') {
    renderQuickTrackIds();
    const input = document.getElementById('track-input');
    renderOrderTracking(input.value.trim());
  } else if (viewName === 'admin') {
    renderAdmin();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function buildProductCard(product) {
  const card = el('article', 'product-card');

  const media = el('div', 'product-card-media');
  const img = el('img', 'product-card-img');
  img.setAttribute('src', product.image);
  img.setAttribute('alt', product.name + ' ' + product.layout);
  media.appendChild(img);
  media.appendChild(el('span', 'product-chip', product.layout));
  card.appendChild(media);

  const body = el('div', 'product-card-body');
  body.appendChild(el('span', 'product-meta', product.switchType));
  body.appendChild(el('h3', 'product-title', product.name));
  body.appendChild(el('p', 'product-desc', product.shortDesc));

  const priceRow = el('div', 'product-price-row');
  priceRow.appendChild(el('span', 'product-price', formatRupiah(product.price)));
  const stockCls = product.stock <= 5 ? 'stock-label is-low' : 'stock-label';
  priceRow.appendChild(el('span', stockCls, 'Stok: ' + product.stock));
  body.appendChild(priceRow);

  const actions = el('div', 'product-card-actions');
  const detailBtn = el('button', 'btn btn-secondary btn-sm', 'Detail');
  detailBtn.type = 'button';
  detailBtn.addEventListener('click', () => openProductModal(product.id));

  const addBtn = el('button', 'btn btn-primary btn-sm', product.stock > 0 ? '+ Keranjang' : 'Stok Habis');
  addBtn.type = 'button';
  addBtn.disabled = product.stock <= 0;
  addBtn.addEventListener('click', () => addToCart(product.id, product.switchOptions[0]));

  actions.appendChild(detailBtn);
  actions.appendChild(addBtn);
  body.appendChild(actions);

  card.appendChild(body);
  return card;
}

function renderFeatured() {
  const container = document.getElementById('featured-grid');
  container.replaceChildren();
  PRODUCTS.slice(0, 4).forEach((p) => container.appendChild(buildProductCard(p)));
}

function renderCatalog() {
  const container = document.getElementById('catalog-grid');
  const emptyBox = document.getElementById('catalog-empty');
  const query = state.catalogQuery.trim().toLowerCase();

  let list = PRODUCTS.filter((p) => {
    const matchCat = state.catalogCategory === 'all' || p.category === state.catalogCategory;
    const hay = (p.name + ' ' + p.layout + ' ' + p.switchType + ' ' + p.shortDesc).toLowerCase();
    const matchQuery = !query || hay.includes(query);
    return matchCat && matchQuery;
  });

  if (state.catalogSort === 'price-asc') {
    list = list.slice().sort((a, b) => a.price - b.price);
  } else if (state.catalogSort === 'price-desc') {
    list = list.slice().sort((a, b) => b.price - a.price);
  }

  container.replaceChildren();
  if (list.length === 0) {
    emptyBox.hidden = false;
    return;
  }
  emptyBox.hidden = true;
  list.forEach((p) => container.appendChild(buildProductCard(p)));
}

function recommendProduct() {
  const { activity, feel, budget } = state.finder;
  if (budget === 'low') {
    return {
      product: PRODUCTS.find((p) => p.id === 'SL-TST'),
      reason: 'Dengan anggaran di bawah Rp250.000, Switch Tester & Lube Kit memungkinkan Anda menguji 9 karakter switch asli terlebih dahulu sebelum membeli keyboard penuh.'
    };
  }
  if (activity === 'beginner' && budget === 'high') {
    return {
      product: PRODUCTS.find((p) => p.id === 'SL-BND'),
      reason: 'SwitchLab Starter Bundle memberi paket lengkap SL-65 Silent Coder, 9-switch tester, dan deskmat wol sehingga meja kerja langsung rapi sekaligus hemat Rp99.000.'
    };
  }
  if (activity === 'studio' || (feel === 'linear' && budget === 'high')) {
    return {
      product: PRODUCTS.find((p) => p.id === 'SL-75'),
      reason: 'SL-75 Studio Pro menghadirkan baris tombol F1-F12, rotary knob volume, serta Linear Cream switch yang ringan untuk alur kerja multitasking dan desain.'
    };
  }
  if (feel === 'tactile') {
    return {
      product: PRODUCTS.find((p) => p.id === 'SL-TKL'),
      reason: 'SL-TKL Tactile Work memadukan layout 80% yang familier dengan Tactile Brown switch agar setiap penekanan tombol terasa jelas saat mengetik cepat.'
    };
  }
  return {
    product: PRODUCTS.find((p) => p.id === 'SL-65'),
    reason: 'SL-65 Silent Coder adalah pilihan utama untuk ngoding dan ruang bersama berkat switch Silent Tactile yang senyap dan ukuran ringkas 65%.'
  };
}

function buildMeter(label, valueText, percent) {
  const row = el('div', 'meter-row');
  const head = el('div', 'meter-label-row');
  head.appendChild(el('span', '', label));
  head.appendChild(el('span', '', valueText));
  const bar = el('progress', 'meter-progress');
  bar.max = 100;
  bar.value = Math.max(10, Math.min(100, percent));
  bar.setAttribute('aria-label', label);
  row.appendChild(head);
  row.appendChild(bar);
  return row;
}

function renderFinderResult() {
  const box = document.getElementById('finder-result');
  box.replaceChildren();
  const { product, reason } = recommendProduct();

  const img = el('img', 'finder-result-img');
  img.setAttribute('src', product.image);
  img.setAttribute('alt', product.name);
  box.appendChild(img);

  const body = el('div', 'finder-result-body');
  body.appendChild(el('span', 'match-tag', 'Rekomendasi Terbaik untuk Profil Anda'));
  body.appendChild(el('h2', '', product.name));
  body.appendChild(el('div', 'product-price', formatRupiah(product.price) + '  (' + product.layout + ')'));
  body.appendChild(el('p', 'finder-reason', reason));

  const meters = el('div', 'meter-list');
  meters.appendChild(buildMeter('Ketenangan Akustik', product.acousticScore + '/100', product.acousticScore));
  meters.appendChild(buildMeter('Umpan Balik Tekan', product.tactileScore + '/100', product.tactileScore));
  meters.appendChild(buildMeter('Efisiensi Ruang Meja', product.compactScore + '/100', product.compactScore));
  body.appendChild(meters);

  const actions = el('div', 'finder-actions');
  const detailBtn = el('button', 'btn btn-secondary', 'Lihat Spesifikasi');
  detailBtn.type = 'button';
  detailBtn.addEventListener('click', () => openProductModal(product.id));

  const addBtn = el('button', 'btn btn-primary', '+ Tambah ke Keranjang');
  addBtn.type = 'button';
  addBtn.addEventListener('click', () => {
    addToCart(product.id, product.switchOptions[0]);
    openCartDrawer();
  });

  actions.appendChild(detailBtn);
  actions.appendChild(addBtn);
  body.appendChild(actions);

  box.appendChild(body);
}

function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) {
    return;
  }
  const modal = document.getElementById('product-modal');
  const title = document.getElementById('modal-product-title');
  const body = document.getElementById('modal-product-body');
  title.textContent = product.name;
  body.replaceChildren();

  const grid = el('div', 'modal-product-grid');
  const img = el('img', 'modal-product-img');
  img.setAttribute('src', product.image);
  img.setAttribute('alt', product.name);
  grid.appendChild(img);

  const info = el('div', '');
  info.appendChild(el('div', 'product-price', formatRupiah(product.price)));
  info.appendChild(el('p', 'finder-reason', product.shortDesc));
  info.appendChild(el('p', 'field-help', 'Catatan Pemula: ' + product.guideNote));

  const specs = el('div', 'spec-cards');
  const specData = [
    ['Layout', product.layout],
    ['Tipe Switch', product.switchType],
    ['Konektivitas', product.connectivity],
    ['Keycaps / Kelengkapan', product.keycaps]
  ];
  specData.forEach(([k, v]) => {
    const card = el('div', 'spec-card');
    card.appendChild(el('span', '', k));
    card.appendChild(el('strong', '', v));
    specs.appendChild(card);
  });
  info.appendChild(specs);

  const field = el('div', 'form-field');
  const selectId = 'modal-switch-select';
  const lbl = el('label', '', 'Pilih Varian Switch');
  lbl.setAttribute('for', selectId);
  const sel = el('select', '');
  sel.id = selectId;
  product.switchOptions.forEach((opt) => {
    const option = el('option', '', opt);
    option.value = opt;
    sel.appendChild(option);
  });
  field.appendChild(lbl);
  field.appendChild(sel);
  info.appendChild(field);

  const addBtn = el('button', 'btn btn-primary btn-full mt-14', '+ Tambah ke Keranjang');
  addBtn.type = 'button';
  addBtn.addEventListener('click', () => {
    addToCart(product.id, sel.value);
    closeProductModal();
    openCartDrawer();
  });
  info.appendChild(addBtn);

  grid.appendChild(info);
  body.appendChild(grid);
  modal.hidden = false;
  document.getElementById('close-product-modal').focus();
}

function closeProductModal() {
  document.getElementById('product-modal').hidden = true;
}

function addToCart(productId, switchVariant) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product || product.stock <= 0) {
    showToast('Stok produk sedang habis.');
    return;
  }
  const existing = state.cart.find((c) => c.productId === productId && c.switchVariant === switchVariant);
  if (existing) {
    if (existing.qty >= product.stock) {
      showToast('Jumlah melebihi stok simulasi yang tersedia.');
      return;
    }
    existing.qty += 1;
  } else {
    state.cart.push({ productId, switchVariant, qty: 1 });
  }
  updateCartUI();
  showToast(product.name + ' ditambahkan ke keranjang.');
}

function getCartTotals() {
  let subtotal = 0;
  state.cart.forEach((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    if (p) {
      subtotal += p.price * item.qty;
    }
  });
  const eligiblePromo = state.promoApplied && subtotal >= 250000;
  const discount = eligiblePromo ? Math.round(subtotal * 0.1) : 0;
  const shippingEl = document.getElementById('shipping-method');
  const shipping = state.cart.length > 0 && shippingEl ? Number(shippingEl.value) : 0;
  return {
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
    eligiblePromo
  };
}

function updateCartUI() {
  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById('header-cart-count').textContent = String(totalQty);

  const listEl = document.getElementById('cart-items-container');
  const emptyEl = document.getElementById('cart-empty-state');
  const checkoutEl = document.getElementById('checkout-section');
  listEl.replaceChildren();

  if (state.cart.length === 0) {
    emptyEl.hidden = false;
    checkoutEl.hidden = true;
    return;
  }

  emptyEl.hidden = true;
  checkoutEl.hidden = false;

  state.cart.forEach((item, idx) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    if (!p) {
      return;
    }
    const row = el('div', 'cart-item');
    const info = el('div', 'cart-item-info');
    info.appendChild(el('strong', '', p.name));
    info.appendChild(el('span', '', item.switchVariant + ' | ' + formatRupiah(p.price)));

    const controls = el('div', 'qty-controls');
    const dec = el('button', 'qty-btn', '-');
    dec.type = 'button';
    dec.setAttribute('aria-label', 'Kurangi jumlah ' + p.name);
    dec.addEventListener('click', () => {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        state.cart.splice(idx, 1);
      }
      updateCartUI();
    });

    const num = el('span', 'qty-num', String(item.qty));

    const inc = el('button', 'qty-btn', '+');
    inc.type = 'button';
    inc.setAttribute('aria-label', 'Tambah jumlah ' + p.name);
    inc.addEventListener('click', () => {
      if (item.qty < p.stock) {
        item.qty += 1;
        updateCartUI();
      } else {
        showToast('Batas stok simulasi tercapai.');
      }
    });

    controls.appendChild(dec);
    controls.appendChild(num);
    controls.appendChild(inc);
    row.appendChild(info);
    row.appendChild(controls);
    listEl.appendChild(row);
  });

  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const summaryEl = document.getElementById('checkout-summary');
  summaryEl.replaceChildren();
  const totals = getCartTotals();

  const lines = [
    ['Subtotal', formatRupiah(totals.subtotal), false],
    ['Diskon Promo (FIRSTKEY10)', totals.discount > 0 ? '-' + formatRupiah(totals.discount) : 'Rp0', false],
    ['Estimasi Ongkir', formatRupiah(totals.shipping), false],
    ['Total Pembayaran (Simulasi)', formatRupiah(totals.total), true]
  ];

  lines.forEach(([label, val, isTotal]) => {
    const line = el('div', isTotal ? 'summary-line is-total' : 'summary-line');
    line.appendChild(el('span', '', label));
    line.appendChild(el('span', '', val));
    summaryEl.appendChild(line);
  });
}

function openCartDrawer() {
  updateCartUI();
  document.getElementById('cart-drawer').hidden = false;
  document.getElementById('close-cart-drawer').focus();
}

function closeCartDrawer() {
  document.getElementById('cart-drawer').hidden = true;
}

function applyPromoCode() {
  const input = document.getElementById('promo-input');
  const feedback = document.getElementById('promo-feedback');
  const code = input.value.trim().toUpperCase();
  const totals = getCartTotals();

  feedback.className = 'field-help';
  if (!code) {
    state.promoApplied = false;
    state.promoCode = '';
    feedback.textContent = 'Masukkan kode FIRSTKEY10 untuk potongan 10% transaksi pertama.';
    renderCheckoutSummary();
    return;
  }

  if (code !== 'FIRSTKEY10') {
    state.promoApplied = false;
    state.promoCode = '';
    feedback.classList.add('is-error');
    feedback.textContent = 'Kode promo tidak valid. Gunakan FIRSTKEY10.';
    renderCheckoutSummary();
    return;
  }

  if (totals.subtotal < 250000) {
    state.promoApplied = false;
    state.promoCode = '';
    feedback.classList.add('is-error');
    feedback.textContent = 'Minimal belanja Rp250.000 untuk mengaktifkan FIRSTKEY10.';
    renderCheckoutSummary();
    return;
  }

  state.promoApplied = true;
  state.promoCode = code;
  feedback.classList.add('is-success');
  feedback.textContent = 'Kode FIRSTKEY10 aktif: diskon 10% diterapkan pada subtotal.';
  renderCheckoutSummary();
}

function setFieldError(id, msg) {
  const node = document.getElementById(id);
  if (!node) {
    return;
  }
  if (msg) {
    node.textContent = msg;
    node.hidden = false;
  } else {
    node.textContent = '';
    node.hidden = true;
  }
}

function handleCheckoutSubmit(event) {
  event.preventDefault();
  if (state.cart.length === 0) {
    return;
  }

  const name = document.getElementById('buyer-name').value.trim();
  const email = document.getElementById('buyer-email').value.trim();
  const phone = document.getElementById('buyer-phone').value.trim();
  const city = document.getElementById('buyer-city').value.trim();
  const payment = document.getElementById('payment-method').value;

  let valid = true;
  if (name.length < 2) {
    setFieldError('err-buyer-name', 'Nama penerima wajib diisi (minimal 2 karakter).');
    valid = false;
  } else {
    setFieldError('err-buyer-name', '');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError('err-buyer-email', 'Format email tidak valid.');
    valid = false;
  } else {
    setFieldError('err-buyer-email', '');
  }

  if (!/^08\d{8,12}$/.test(phone.replace(/[\s-]/g, ''))) {
    setFieldError('err-buyer-phone', 'Masukkan nomor WhatsApp Indonesia (contoh: 0812xxxxxxxx).');
    valid = false;
  } else {
    setFieldError('err-buyer-phone', '');
  }

  if (city.length < 5) {
    setFieldError('err-buyer-city', 'Alamat dan kota pengiriman wajib dilengkapi.');
    valid = false;
  } else {
    setFieldError('err-buyer-city', '');
  }

  if (!valid) {
    return;
  }

  const totals = getCartTotals();
  const nextSeq = String(state.orders.length + 1).padStart(3, '0');
  const orderId = 'SL-2026-' + nextSeq;
  const summaryItems = state.cart.map((item) => {
    const p = PRODUCTS.find((prod) => prod.id === item.productId);
    if (p) {
      p.stock = Math.max(0, p.stock - item.qty);
    }
    return (p ? p.name : item.productId) + ' (x' + item.qty + ')';
  }).join(', ');

  state.orders.unshift({
    id: orderId,
    buyerName: name,
    email,
    phone,
    city,
    itemsSummary: summaryItems,
    subtotal: totals.subtotal,
    discount: totals.discount,
    shipping: totals.shipping,
    total: totals.total,
    payment,
    stageIndex: 1,
    promoUsed: totals.eligiblePromo ? state.promoCode : '-'
  });

  state.cart = [];
  state.promoApplied = false;
  state.promoCode = '';
  document.getElementById('checkout-form').reset();
  document.getElementById('promo-input').value = '';
  document.getElementById('promo-feedback').textContent = '';

  updateCartUI();
  renderFeatured();
  closeCartDrawer();

  document.getElementById('track-input').value = orderId;
  switchView('lacak');
  showToast('Pesanan simulasi ' + orderId + ' berhasil dibuat.');
}

function renderQuickTrackIds() {
  const wrap = document.getElementById('quick-track-ids');
  wrap.replaceChildren();
  state.orders.slice(0, 6).forEach((ord) => {
    const btn = el('button', 'quick-id-btn', ord.id);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      document.getElementById('track-input').value = ord.id;
      setFieldError('track-error', '');
      renderOrderTracking(ord.id);
    });
    wrap.appendChild(btn);
  });
}

function renderOrderTracking(orderId) {
  const panel = document.getElementById('track-result');
  panel.replaceChildren();
  const order = state.orders.find((o) => o.id.toUpperCase() === orderId.toUpperCase());

  if (!order) {
    const empty = el('div', 'empty-state compact');
    empty.appendChild(el('h2', '', 'Pesanan tidak ditemukan'));
    empty.appendChild(el('p', '', 'Periksa kembali nomor pesanan Anda atau klik salah satu contoh ID di atas.'));
    panel.appendChild(empty);
    return;
  }

  const head = el('div', 'track-header');
  const left = el('div', '');
  left.appendChild(el('h2', '', order.id + ' - ' + order.itemsSummary));
  left.appendChild(el('p', 'track-meta-line', 'Penerima: ' + order.buyerName + ' (' + maskEmail(order.email) + ' | ' + maskPhone(order.phone) + ')'));
  left.appendChild(el('p', 'track-meta-line', 'Tujuan: ' + order.city + ' | Pembayaran: ' + order.payment));

  const right = el('div', '');
  right.appendChild(el('span', 'status-pill ' + statusClass(order.stageIndex), ORDER_STAGES[order.stageIndex]));
  const totalP = el('p', 'track-meta-line mt-8', 'Total: ' + formatRupiah(order.total) + ' (Promo: ' + order.promoUsed + ')');
  right.appendChild(totalP);

  head.appendChild(left);
  head.appendChild(right);
  panel.appendChild(head);

  const steps = el('div', 'timeline-steps');
  const visibleStages = [
    { idx: 0, title: 'Pembayaran Dikonfirmasi', desc: 'Tagihan simulasi tervalidasi.' },
    { idx: 1, title: 'QC & Uji Switch', desc: 'Cek stabiliser dan fungsi tiap tombol.' },
    { idx: 2, title: 'Pengemasan Protektif', desc: 'Boks rigid dan pelindung sudut.' },
    { idx: 3, title: 'Pengiriman / Selesai', desc: order.stageIndex >= 4 ? 'Paket diterima pelanggan.' : 'Dalam pengantaran kurir.' }
  ];

  visibleStages.forEach((st) => {
    const reached = order.stageIndex >= st.idx;
    const stepEl = el('div', reached ? 'timeline-step is-done' : 'timeline-step');
    stepEl.appendChild(el('span', 'timeline-step-num', reached ? 'TAHAP SELESAI' : 'MENUNGGU'));
    stepEl.appendChild(el('strong', '', st.title));
    stepEl.appendChild(el('p', 'track-meta-line', st.desc));
    steps.appendChild(stepEl);
  });

  panel.appendChild(steps);
}

function statusClass(stageIndex) {
  if (stageIndex <= 1) {
    return 'is-qc';
  }
  if (stageIndex === 2) {
    return 'is-pack';
  }
  if (stageIndex === 3) {
    return 'is-ship';
  }
  return 'is-done';
}

function renderAdmin() {
  const kpiWrap = document.getElementById('admin-kpis');
  kpiWrap.replaceChildren();

  const totalOrders = state.orders.length;
  const grossSales = state.orders.reduce((sum, o) => sum + o.total, 0);
  const avgOrder = totalOrders > 0 ? Math.round(grossSales / totalOrders) : 0;
  const totalStock = PRODUCTS.reduce((sum, p) => sum + p.stock, 0);

  const kpis = [
    ['Total Pesanan (Simulasi)', String(totalOrders)],
    ['Nilai Transaksi Kotor (Simulasi)', formatRupiah(grossSales)],
    ['Rata-Rata Nilai Pesanan', formatRupiah(avgOrder)],
    ['Total Stok Katalog', totalStock + ' unit']
  ];

  kpis.forEach(([label, value]) => {
    const card = el('div', 'kpi-card');
    card.appendChild(el('span', 'kpi-label', label));
    card.appendChild(el('span', 'kpi-value', value));
    kpiWrap.appendChild(card);
  });

  const ordersBody = document.getElementById('admin-orders-body');
  ordersBody.replaceChildren();

  state.orders.forEach((ord) => {
    const tr = el('tr', '');
    tr.appendChild(el('td', '', ord.id));
    tr.appendChild(el('td', '', ord.buyerName + ' (' + maskPhone(ord.phone) + ')'));
    tr.appendChild(el('td', '', ord.itemsSummary));
    tr.appendChild(el('td', '', formatRupiah(ord.total)));

    const tdStatus = el('td', '');
    tdStatus.appendChild(el('span', 'status-pill ' + statusClass(ord.stageIndex), ORDER_STAGES[ord.stageIndex]));
    tr.appendChild(tdStatus);

    const tdAction = el('td', '');
    if (ord.stageIndex < ORDER_STAGES.length - 1) {
      const nextBtn = el('button', 'btn btn-secondary btn-sm', 'Lanjut Tahap');
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', () => {
        ord.stageIndex += 1;
        renderAdmin();
        showToast('Status ' + ord.id + ' diperbarui ke ' + ORDER_STAGES[ord.stageIndex] + '.');
      });
      tdAction.appendChild(nextBtn);
    } else {
      tdAction.appendChild(el('span', 'panel-note', 'Selesai'));
    }
    tr.appendChild(tdAction);
    ordersBody.appendChild(tr);
  });

  const stockBody = document.getElementById('admin-stock-body');
  stockBody.replaceChildren();

  PRODUCTS.forEach((p) => {
    const tr = el('tr', '');
    tr.appendChild(el('td', '', p.id));
    tr.appendChild(el('td', '', p.name));
    tr.appendChild(el('td', '', formatRupiah(p.price)));
    tr.appendChild(el('td', '', String(p.stock)));

    const tdCtrl = el('td', '');
    const wrap = el('div', 'stock-controls');

    const minus = el('button', 'qty-btn', '-');
    minus.type = 'button';
    minus.setAttribute('aria-label', 'Kurangi stok ' + p.name);
    minus.addEventListener('click', () => {
      if (p.stock > 0) {
        p.stock -= 1;
        renderAdmin();
        renderFeatured();
      }
    });

    const plus = el('button', 'qty-btn', '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', 'Tambah stok ' + p.name);
    plus.addEventListener('click', () => {
      p.stock += 1;
      renderAdmin();
      renderFeatured();
    });

    wrap.appendChild(minus);
    wrap.appendChild(plus);
    tdCtrl.appendChild(wrap);
    tr.appendChild(tdCtrl);
    stockBody.appendChild(tr);
  });
}

function sanitizeCsvCell(value) {
  let str = String(value === undefined || value === null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = "'" + str;
  }
  return '"' + str.replace(/"/g, '""') + '"';
}

function exportOrdersCsv() {
  const headers = ['ID Pesanan', 'Penerima', 'Kontak Tersamar', 'Kota', 'Item', 'Subtotal', 'Diskon', 'Ongkir', 'Total', 'Status'];
  const rows = [headers.map(sanitizeCsvCell).join(',')];

  state.orders.forEach((o) => {
    rows.push([
      o.id,
      o.buyerName,
      maskPhone(o.phone),
      o.city,
      o.itemsSummary,
      o.subtotal,
      o.discount,
      o.shipping,
      o.total,
      ORDER_STAGES[o.stageIndex]
    ].map(sanitizeCsvCell).join(','));
  });

  const blob = new Blob([rows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', 'switchlab_simulasi_pesanan.csv');
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast('File CSV pesanan simulasi berhasil diunduh.');
}

function bindEvents() {
  document.getElementById('brand-home').addEventListener('click', (e) => {
    e.preventDefault();
    switchView('beranda');
  });

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.goto));
  });

  document.getElementById('mobile-menu-btn').addEventListener('click', (e) => {
    const nav = document.getElementById('primary-nav');
    const isOpen = nav.classList.toggle('is-open');
    e.currentTarget.setAttribute('aria-expanded', String(isOpen));
  });

  document.getElementById('copy-promo-btn').addEventListener('click', () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('FIRSTKEY10').then(() => {
        showToast('Kode promo FIRSTKEY10 berhasil disalin.');
      }).catch(() => {
        showToast('Kode promo: FIRSTKEY10 (gunakan saat checkout).');
      });
    } else {
      showToast('Kode promo: FIRSTKEY10 (gunakan saat checkout).');
    }
  });

  document.querySelectorAll('.choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const val = btn.dataset.value;
      state.finder[group] = val;
      document.querySelectorAll('.choice-btn[data-group="' + group + '"]').forEach((sibling) => {
        sibling.classList.toggle('is-selected', sibling === btn);
      });
      renderFinderResult();
    });
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.catalogCategory = btn.dataset.cat;
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderCatalog();
    });
  });

  document.getElementById('catalog-search').addEventListener('input', (e) => {
    state.catalogQuery = e.target.value;
    renderCatalog();
  });

  document.getElementById('catalog-sort').addEventListener('change', (e) => {
    state.catalogSort = e.target.value;
    renderCatalog();
  });

  document.getElementById('reset-catalog-btn').addEventListener('click', () => {
    state.catalogCategory = 'all';
    state.catalogQuery = '';
    state.catalogSort = 'featured';
    document.getElementById('catalog-search').value = '';
    document.getElementById('catalog-sort').value = 'featured';
    document.querySelectorAll('.filter-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.cat === 'all');
    });
    renderCatalog();
  });

  document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-drawer').addEventListener('click', closeCartDrawer);
  document.getElementById('empty-go-catalog').addEventListener('click', () => {
    closeCartDrawer();
    switchView('katalog');
  });

  document.getElementById('cart-drawer').addEventListener('click', (e) => {
    if (e.target.id === 'cart-drawer') {
      closeCartDrawer();
    }
  });

  document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
  document.getElementById('product-modal').addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') {
      closeProductModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCartDrawer();
    }
  });

  document.getElementById('apply-promo-btn').addEventListener('click', applyPromoCode);
  document.getElementById('shipping-method').addEventListener('change', renderCheckoutSummary);
  document.getElementById('checkout-form').addEventListener('submit', handleCheckoutSubmit);

  document.getElementById('track-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('track-input').value.trim();
    if (!val) {
      setFieldError('track-error', 'Masukkan nomor pesanan terlebih dahulu.');
      return;
    }
    setFieldError('track-error', '');
    renderOrderTracking(val);
  });

  document.getElementById('export-csv-btn').addEventListener('click', exportOrdersCsv);
}

function init() {
  bindEvents();
  renderFeatured();
  renderCatalog();
  renderFinderResult();
  updateCartUI();
  renderQuickTrackIds();
  renderOrderTracking('SL-2026-001');
  renderAdmin();

  const initialHash = window.location.hash.replace('#', '');
  if (['beranda', 'finder', 'katalog', 'lacak', 'admin'].includes(initialHash)) {
    switchView(initialHash);
  } else if (initialHash === 'checkout') {
    document.getElementById('promo-input').value = 'FIRSTKEY10';
    applyPromoCode();
    openCartDrawer();
  }
}

document.addEventListener('DOMContentLoaded', init);
