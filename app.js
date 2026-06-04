/**
 * VELOCITY DRIVE — app.js
 * Modular ES6+ SPA engine
 * Architecture: State-driven UI, async pipeline, observer patterns
 */

'use strict';

/* ============================================================
   MODULE: CONFIG
   ============================================================ */
const CONFIG = Object.freeze({
  WHATSAPP_NUMBER: '15551234567', // Replace with real number
  DEBOUNCE_DELAY: 280,
  SKELETON_COUNT: 6,
  TOAST_DURATION: 3500,
  STORAGE_KEYS: {
    THEME:    'vd_theme',
    WISHLIST: 'vd_wishlist',
  },
});

/* ============================================================
   MODULE: MOCK DATA — Simulated vehicle database
   ============================================================ */
const VEHICLE_DB = [
  {
    id: 1001, year: 2023, make: 'Porsche', model: '911 Carrera',
    body: 'Coupe', condition: 'New', mileage: 420, price: 122900,
    color: 'Guards Red', engine: '3.0L Twin-Turbo H6',
    transmission: 'PDK 8-Speed', fuel: 'Gasoline', seats: 2,
    stock: 'VD-4092',
    img: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80',
    tags: ['Sport', 'Luxury'],
  },
  {
    id: 1002, year: 2022, make: 'BMW', model: 'M3 Competition',
    body: 'Sedan', condition: 'Used', mileage: 14200, price: 78500,
    color: 'Frozen Portimao Blue', engine: '3.0L Twin-Turbo I6',
    transmission: 'M Steptronic 8-Speed', fuel: 'Gasoline', seats: 5,
    stock: 'VD-3847',
    img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop&q=80',
    tags: ['Sport', 'Performance'],
  },
  {
    id: 1003, year: 2024, make: 'Mercedes', model: 'G63 AMG',
    body: 'SUV', condition: 'New', mileage: 88, price: 198000,
    color: 'Obsidian Black', engine: '4.0L V8 BiTurbo',
    transmission: 'AMG Speedshift 9G', fuel: 'Gasoline', seats: 5,
    stock: 'VD-5012',
    img: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop&q=80',
    tags: ['Luxury', 'Off-Road'],
  },
  {
    id: 1004, year: 2023, make: 'Tesla', model: 'Model S Plaid',
    body: 'Sedan', condition: 'New', mileage: 210, price: 94990,
    color: 'Midnight Silver', engine: 'Tri-Motor Electric',
    transmission: 'Single-Speed', fuel: 'Electric', seats: 5,
    stock: 'VD-4731',
    img: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=800&auto=format&fit=crop&q=80',
    tags: ['EV', 'Performance'],
  },
  {
    id: 1005, year: 2021, make: 'Ferrari', model: 'F8 Tributo',
    body: 'Coupe', condition: 'Used', mileage: 3900, price: 285000,
    color: 'Rosso Corsa', engine: '3.9L Twin-Turbo V8',
    transmission: 'F1 DCT 7-Speed', fuel: 'Gasoline', seats: 2,
    stock: 'VD-2983',
    img: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800&auto=format&fit=crop&q=80',
    tags: ['Exotic', 'Sport'],
  },
  {
    id: 1006, year: 2022, make: 'Audi', model: 'RS6 Avant',
    body: 'Wagon', condition: 'Certified', mileage: 18700, price: 112000,
    color: 'Nardo Grey', engine: '4.0L Twin-Turbo V8',
    transmission: 'Tiptronic 8-Speed', fuel: 'Gasoline', seats: 5,
    stock: 'VD-4110',
    img: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop&q=80',
    tags: ['Performance', 'Practical'],
  },
  {
    id: 1007, year: 2024, make: 'Lamborghini', model: 'Urus Performante',
    body: 'SUV', condition: 'New', mileage: 102, price: 265000,
    color: 'Arancio Borealis', engine: '4.0L Twin-Turbo V8',
    transmission: 'ZF 8-Speed', fuel: 'Gasoline', seats: 5,
    stock: 'VD-5309',
    img: 'https://images.unsplash.com/photo-1580414057403-c5f451f30e1c?w=800&auto=format&fit=crop&q=80',
    tags: ['Exotic', 'SUV', 'Luxury'],
  },
  {
    id: 1008, year: 2023, make: 'BMW', model: 'iX M60',
    body: 'SUV', condition: 'New', mileage: 350, price: 109000,
    color: 'Phytonic Blue', engine: 'Dual-Motor Electric',
    transmission: 'Single-Speed', fuel: 'Electric', seats: 5,
    stock: 'VD-4888',
    img: 'https://images.unsplash.com/photo-1617650728736-9b0e79ee55ae?w=800&auto=format&fit=crop&q=80',
    tags: ['EV', 'Luxury', 'SUV'],
  },
  {
    id: 1009, year: 2020, make: 'Ford', model: 'GT',
    body: 'Coupe', condition: 'Used', mileage: 1200, price: 595000,
    color: 'Shadow Black', engine: '3.5L EcoBoost V6',
    transmission: '7-Speed Getrag DCT', fuel: 'Gasoline', seats: 2,
    stock: 'VD-2001',
    img: 'https://images.unsplash.com/photo-1591293835940-934a7c4f2d9b?w=800&auto=format&fit=crop&q=80',
    tags: ['Exotic', 'American'],
  },
  {
    id: 1010, year: 2023, make: 'Porsche', model: 'Taycan Turbo S',
    body: 'Sedan', condition: 'New', mileage: 640, price: 187650,
    color: 'Frozen Berry Metallic', engine: 'Dual-Motor Electric',
    transmission: '2-Speed', fuel: 'Electric', seats: 4,
    stock: 'VD-4999',
    img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop&q=80',
    tags: ['EV', 'Luxury', 'Sport'],
  },
  {
    id: 1011, year: 2022, make: 'Range Rover', model: 'Sport SVR',
    body: 'SUV', condition: 'Certified', mileage: 22400, price: 135000,
    color: 'Carpathian Grey', engine: '5.0L Supercharged V8',
    transmission: '8-Speed Auto', fuel: 'Gasoline', seats: 5,
    stock: 'VD-3762',
    img: 'https://images.unsplash.com/photo-1519245659620-e859806a8d3b?w=800&auto=format&fit=crop&q=80',
    tags: ['SUV', 'Luxury', 'Off-Road'],
  },
  {
    id: 1012, year: 2024, make: 'Aston Martin', model: 'DBX707',
    body: 'SUV', condition: 'New', mileage: 74, price: 239000,
    color: 'Iridescent Emerald', engine: '4.0L Twin-Turbo V8',
    transmission: '9-Speed Auto', fuel: 'Gasoline', seats: 5,
    stock: 'VD-5521',
    img: 'https://images.unsplash.com/photo-1575650772416-afb34038c3a9?w=800&auto=format&fit=crop&q=80',
    tags: ['Exotic', 'Luxury', 'SUV'],
  },
];

/* ============================================================
   MODULE: STATE — Single source of truth
   ============================================================ */
const state = {
  vehicles: [],
  filtered: [],
  wishlist: new Set(),
  theme: 'dark',
  isLoading: true,
  filters: {
    makes: new Set(),
    bodies: new Set(),
    conditions: new Set(),
    maxPrice: 200000,
    minYear: 2018,
    sort: 'default',
    query: '',
  },
  activeVehicle: null,
};

/* ============================================================
   MODULE: STORAGE — LocalStorage helpers
   ============================================================ */
const Storage = {
  get(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? JSON.parse(val) : fallback;
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { console.warn('Storage write failed:', e); }
  },
};

/* ============================================================
   MODULE: THEME
   ============================================================ */
const Theme = {
  init() {
    const saved = Storage.get(CONFIG.STORAGE_KEYS.THEME, 'dark');
    this.apply(saved);
  },
  apply(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
    Storage.set(CONFIG.STORAGE_KEYS.THEME, theme);
  },
  toggle() {
    this.apply(state.theme === 'dark' ? 'light' : 'dark');
  },
};

/* ============================================================
   MODULE: WISHLIST
   ============================================================ */
const Wishlist = {
  init() {
    const saved = Storage.get(CONFIG.STORAGE_KEYS.WISHLIST, []);
    state.wishlist = new Set(saved);
  },
  toggle(id) {
    if (state.wishlist.has(id)) {
      state.wishlist.delete(id);
      Toast.show(`Removed from saved`, 'info');
    } else {
      state.wishlist.add(id);
      Toast.show(`Added to saved ♥`, 'success');
    }
    Storage.set(CONFIG.STORAGE_KEYS.WISHLIST, [...state.wishlist]);
    this.updateBadge();
    this.renderDrawer();
    this.updateCardButtons();
  },
  isSaved(id) { return state.wishlist.has(id); },
  updateBadge() {
    const count = state.wishlist.size;
    document.querySelectorAll('#wishlist-badge').forEach(el => {
      el.textContent = count;
    });
  },
  updateCardButtons() {
    document.querySelectorAll('[data-save-id]').forEach(btn => {
      const id = Number(btn.dataset.saveId);
      btn.classList.toggle('is-saved', state.wishlist.has(id));
      btn.setAttribute('aria-label', state.wishlist.has(id) ? 'Remove from saved' : 'Save vehicle');
      btn.textContent = state.wishlist.has(id) ? '♥' : '♡';
    });
  },
  renderDrawer() {
    const body = document.getElementById('wishlist-body');
    if (!body) return;

    if (state.wishlist.size === 0) {
      body.innerHTML = `
        <div class="wishlist-empty">
          <p class="wishlist-empty__icon">💔</p>
          <p>No saved vehicles yet.</p>
          <p style="font-size:var(--fs-xs);color:var(--clr-text-3);margin-top:var(--sp-2)">
            Click ♡ on any car to save it here.
          </p>
        </div>`;
      return;
    }

    const items = [...state.wishlist].map(id => {
      const v = VEHICLE_DB.find(x => x.id === id);
      if (!v) return '';
      return `
        <div class="wishlist-item">
          <img src="${v.img}" alt="${v.year} ${v.make} ${v.model}" class="wishlist-item__img" loading="lazy" />
          <div class="wishlist-item__info">
            <p class="wishlist-item__name">${v.year} ${v.make} ${v.model}</p>
            <p class="wishlist-item__price">${fmt.price(v.price)}</p>
          </div>
          <button class="wishlist-item__remove" data-remove-id="${v.id}" aria-label="Remove ${v.make} ${v.model} from saved">✕</button>
        </div>`;
    }).join('');

    body.innerHTML = items;

    body.querySelectorAll('[data-remove-id]').forEach(btn => {
      btn.addEventListener('click', () => Wishlist.toggle(Number(btn.dataset.removeId)));
    });
  },
  openDrawer() {
    const drawer = document.getElementById('wishlist-drawer');
    const overlay = document.getElementById('overlay');
    drawer.hidden = false;
    overlay.classList.add('is-active');
    drawer.querySelector('.modal__close, #wishlist-close')?.focus();
    this.renderDrawer();
    document.addEventListener('keydown', this._escHandler);
  },
  closeDrawer() {
    const drawer = document.getElementById('wishlist-drawer');
    const overlay = document.getElementById('overlay');
    drawer.hidden = true;
    overlay.classList.remove('is-active');
    document.removeEventListener('keydown', this._escHandler);
  },
  _escHandler(e) {
    if (e.key === 'Escape') Wishlist.closeDrawer();
  },
};

/* ============================================================
   MODULE: FORMATTERS
   ============================================================ */
const fmt = {
  price: v => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v),
  number: v => new Intl.NumberFormat('en-US').format(v),
  mileage: v => `${new Intl.NumberFormat('en-US').format(v)} mi`,
};

/* ============================================================
   MODULE: WHATSAPP — contextual lead generation
   ============================================================ */
const WhatsApp = {
  buildURL(vehicle) {
    const { year, make, model, stock, price } = vehicle;
    const msg = `Hi! I'm interested in the ${year} ${make} ${model} listed at ${fmt.price(price)} (Stock #${stock}). Is it still available? I'd love to schedule a viewing. Thank you!`;
    const encoded = encodeURIComponent(msg);
    return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${encoded}`;
  },
};

/* ============================================================
   MODULE: TOAST notifications
   ============================================================ */
const Toast = {
  show(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `<span aria-hidden="true">${icons[type] || icons.info}</span> ${message}`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('is-leaving');
      toast.addEventListener('animationend', () => toast.remove());
    }, CONFIG.TOAST_DURATION);
  },
};

/* ============================================================
   MODULE: INTERSECTION OBSERVER — lazy image loading
   ============================================================ */
const LazyLoader = {
  observer: null,
  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const src = img.dataset.src;
        if (!src) return;
        img.src = src;
        img.addEventListener('load', () => {
          img.classList.add('is-loaded');
        });
        img.addEventListener('error', () => {
          img.src = `https://placehold.co/800x500/1c1c26/555?text=${encodeURIComponent('No Image')}`;
          img.classList.add('is-loaded');
        });
        this.observer.unobserve(img);
      });
    }, { rootMargin: '200px 0px', threshold: 0.01 });
  },
  observe(img) {
    if (this.observer) this.observer.observe(img);
  },
};

/* ============================================================
   MODULE: SCROLL REVEAL
   ============================================================ */
const ScrollReveal = {
  observer: null,
  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => this.observer.observe(el));
  },
};

/* ============================================================
   MODULE: DEBOUNCE utility
   ============================================================ */
function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/* ============================================================
   MODULE: MOCK API — async pipeline with simulated latency
   ============================================================ */
const API = {
  fetchVehicles() {
    return new Promise((resolve) => {
      setTimeout(() => resolve(structuredClone(VEHICLE_DB)), 1200 + Math.random() * 500);
    });
  },
};

/* ============================================================
   MODULE: FILTERS engine
   ============================================================ */
const Filters = {
  apply() {
    const { filters, vehicles } = state;
    let result = vehicles.slice();

    // Query search
    if (filters.query) {
      const q = filters.query.toLowerCase();
      result = result.filter(v =>
        `${v.year} ${v.make} ${v.model} ${v.body} ${v.color} ${v.fuel}`.toLowerCase().includes(q)
      );
    }

    // Makes
    if (filters.makes.size > 0) {
      result = result.filter(v => filters.makes.has(v.make));
    }

    // Body types
    if (filters.bodies.size > 0) {
      result = result.filter(v => filters.bodies.has(v.body));
    }

    // Conditions
    if (filters.conditions.size > 0) {
      result = result.filter(v => filters.conditions.has(v.condition));
    }

    // Price
    result = result.filter(v => v.price <= filters.maxPrice);

    // Year
    result = result.filter(v => v.year >= filters.minYear);

    // Sort
    const sorters = {
      'price-asc':     (a, b) => a.price - b.price,
      'price-desc':    (a, b) => b.price - a.price,
      'year-desc':     (a, b) => b.year - a.year,
      'mileage-asc':   (a, b) => a.mileage - b.mileage,
      'default':       (a, b) => a.id - b.id,
    };
    result.sort(sorters[filters.sort] || sorters.default);

    state.filtered = result;
  },

  buildPopulateOptions() {
    const makes = [...new Set(VEHICLE_DB.map(v => v.make))].sort();
    const bodies = [...new Set(VEHICLE_DB.map(v => v.body))].sort();

    const makesEl = document.getElementById('filter-make');
    const bodiesEl = document.getElementById('filter-body');

    if (makesEl) {
      makesEl.innerHTML = makes.map(m => `
        <label class="filter-chip">
          <input type="checkbox" value="${m}" class="filter-chip__input" data-filter="make" />
          <span class="filter-chip__label">${m}</span>
        </label>`).join('');
    }

    if (bodiesEl) {
      bodiesEl.innerHTML = bodies.map(b => `
        <label class="filter-chip">
          <input type="checkbox" value="${b}" class="filter-chip__input" data-filter="body" />
          <span class="filter-chip__label">${b}</span>
        </label>`).join('');
    }

    // Bind events
    document.querySelectorAll('.filter-chip__input').forEach(input => {
      input.addEventListener('change', () => {
        const filter = input.dataset.filter;
        const value = input.value;
        const target = filter === 'make' ? state.filters.makes
                     : filter === 'body' ? state.filters.bodies
                     : state.filters.conditions;
        if (input.checked) target.add(value); else target.delete(value);
        Renderer.update();
      });
    });
  },

  reset() {
    state.filters.makes.clear();
    state.filters.bodies.clear();
    state.filters.conditions.clear();
    state.filters.maxPrice = 200000;
    state.filters.minYear = 2018;
    state.filters.sort = 'default';
    state.filters.query = '';

    // Reset DOM
    document.querySelectorAll('.filter-chip__input').forEach(i => i.checked = false);
    const priceRange = document.getElementById('price-range');
    const yearRange = document.getElementById('year-range');
    const sortSel = document.getElementById('sort-select');
    const invSearch = document.getElementById('inventory-search');
    const heroSearch = document.getElementById('hero-search');
    if (priceRange) priceRange.value = 200000;
    if (yearRange) yearRange.value = 2018;
    if (sortSel) sortSel.value = 'default';
    if (invSearch) invSearch.value = '';
    if (heroSearch) heroSearch.value = '';

    document.getElementById('price-display').textContent = 'Any';
    document.getElementById('year-display').textContent = '2025';

    Renderer.update();
  },

  renderActiveTags() {
    const container = document.getElementById('active-filters');
    if (!container) return;
    const tags = [];

    state.filters.makes.forEach(m => tags.push({ label: m, action: () => { state.filters.makes.delete(m); Renderer.update(); } }));
    state.filters.bodies.forEach(b => tags.push({ label: b, action: () => { state.filters.bodies.delete(b); Renderer.update(); } }));
    state.filters.conditions.forEach(c => tags.push({ label: c, action: () => { state.filters.conditions.delete(c); Renderer.update(); } }));
    if (state.filters.maxPrice < 200000) tags.push({ label: `≤ ${fmt.price(state.filters.maxPrice)}`, action: () => { state.filters.maxPrice = 200000; Renderer.update(); } });
    if (state.filters.minYear > 2018) tags.push({ label: `≥ ${state.filters.minYear}`, action: () => { state.filters.minYear = 2018; Renderer.update(); } });
    if (state.filters.query) tags.push({ label: `"${state.filters.query}"`, action: () => { state.filters.query = ''; document.getElementById('inventory-search').value = ''; document.getElementById('hero-search').value = ''; Renderer.update(); } });

    container.innerHTML = tags.map((t, i) => `
      <button class="active-filter-tag" data-tag-idx="${i}" aria-label="Remove filter: ${t.label}">
        ${t.label} ✕
      </button>`).join('');

    container.querySelectorAll('.active-filter-tag').forEach((btn, i) => {
      btn.addEventListener('click', () => {
        tags[i].action();
        // Sync checkbox visual if needed
        document.querySelectorAll('.filter-chip__input').forEach(inp => {
          if (inp.value === tags[i].label) inp.checked = false;
        });
      });
    });
  },
};

/* ============================================================
   MODULE: CALCULATOR
   ============================================================ */
const Calculator = {
  calculate() {
    const price    = parseFloat(document.getElementById('calc-price')?.value) || 0;
    const down     = parseFloat(document.getElementById('calc-down')?.value) || 0;
    const apr      = parseFloat(document.getElementById('calc-apr')?.value) || 0;
    const termEl   = document.querySelector('input[name="loan-term"]:checked');
    const term     = termEl ? parseInt(termEl.value) : 60;

    const loan = Math.max(0, price - down);
    const monthlyRate = apr / 100 / 12;

    let monthly;
    if (monthlyRate === 0) {
      monthly = loan / term;
    } else {
      monthly = loan * (monthlyRate * Math.pow(1 + monthlyRate, term))
                     / (Math.pow(1 + monthlyRate, term) - 1);
    }

    const totalCost     = monthly * term;
    const totalInterest = totalCost - loan;

    // Update DOM
    const monthlyEl = document.getElementById('monthly-payment');
    if (monthlyEl) {
      monthlyEl.textContent = fmt.price(isNaN(monthly) ? 0 : monthly);
      monthlyEl.classList.add('is-updating');
      setTimeout(() => monthlyEl.classList.remove('is-updating'), 200);
    }

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = fmt.price(isNaN(val) || val < 0 ? 0 : val);
    };
    set('res-loan-amount', loan);
    set('res-total-interest', totalInterest);
    set('res-total-cost', totalCost);
  },

  init() {
    const inputs = ['calc-price', 'calc-down', 'calc-apr'];
    inputs.forEach(id => {
      document.getElementById(id)?.addEventListener('input', () => this.calculate());
    });

    document.querySelectorAll('input[name="loan-term"]').forEach(radio => {
      radio.addEventListener('change', () => this.calculate());
    });

    const aprRange = document.getElementById('calc-apr');
    const aprDisplay = document.getElementById('apr-display');
    if (aprRange && aprDisplay) {
      aprRange.addEventListener('input', () => {
        aprDisplay.textContent = `${parseFloat(aprRange.value).toFixed(1)}%`;
        this.calculate();
      });
    }

    this.calculate();
  },
};

/* ============================================================
   MODULE: MODAL — Vehicle detail modal
   ============================================================ */
const Modal = {
  open(vehicle) {
    state.activeVehicle = vehicle;
    const modal = document.getElementById('vehicle-modal');
    const overlay = document.getElementById('overlay');
    const body = document.getElementById('modal-body');

    const isSaved = Wishlist.isSaved(vehicle.id);

    body.innerHTML = `
      <div class="modal__image-wrap">
        <img
          src="${vehicle.img}"
          alt="${vehicle.year} ${vehicle.make} ${vehicle.model}"
          class="modal__image"
          loading="eager"
        />
        <div class="modal__image-overlay" aria-hidden="true"></div>
        <h2 class="modal__image-title" id="modal-car-title">${vehicle.year}<br/>${vehicle.make} ${vehicle.model}</h2>
      </div>

      <div class="modal__content">
        <div>
          <h3 class="modal__specs-title">Specifications</h3>
          <dl class="modal__spec-list">
            ${[
              ['Condition',     vehicle.condition],
              ['Body Style',    vehicle.body],
              ['Engine',        vehicle.engine],
              ['Transmission',  vehicle.transmission],
              ['Fuel',          vehicle.fuel],
              ['Color',         vehicle.color],
              ['Mileage',       fmt.mileage(vehicle.mileage)],
              ['Seats',         vehicle.seats],
              ['Stock #',       vehicle.stock],
            ].map(([k, v]) => `
              <div class="modal__spec-item">
                <dt class="modal__spec-key">${k}</dt>
                <dd class="modal__spec-val">${v}</dd>
              </div>`).join('')}
          </dl>
        </div>

        <div>
          <div class="modal__price-block">
            <span class="modal__price">${fmt.price(vehicle.price)}</span>
            <span class="modal__stock">Stock: ${vehicle.stock}</span>
          </div>
          <div class="modal__actions">
            <a
              href="${WhatsApp.buildURL(vehicle)}"
              target="_blank"
              rel="noopener noreferrer"
              class="modal__btn-wa"
              aria-label="Contact via WhatsApp about ${vehicle.year} ${vehicle.make} ${vehicle.model}"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
            <button
              class="modal__btn-save ${isSaved ? 'is-saved' : ''}"
              data-modal-save="${vehicle.id}"
              aria-label="${isSaved ? 'Remove from' : 'Save to'} wishlist"
            >
              ${isSaved ? '♥ Saved' : '♡ Save Vehicle'}
            </button>
          </div>
        </div>
      </div>`;

    // Save button inside modal
    body.querySelector(`[data-modal-save="${vehicle.id}"]`)?.addEventListener('click', (e) => {
      Wishlist.toggle(vehicle.id);
      const btn = e.currentTarget;
      const saved = Wishlist.isSaved(vehicle.id);
      btn.textContent = saved ? '♥ Saved' : '♡ Save Vehicle';
      btn.classList.toggle('is-saved', saved);
    });

    modal.hidden = false;
    overlay.classList.add('is-active');
    document.getElementById('modal-close')?.focus();
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', this._escHandler);
  },

  close() {
    const modal = document.getElementById('vehicle-modal');
    const overlay = document.getElementById('overlay');
    modal.hidden = true;
    overlay.classList.remove('is-active');
    document.body.style.overflow = '';
    state.activeVehicle = null;
    document.removeEventListener('keydown', this._escHandler);
  },

  _escHandler(e) {
    if (e.key === 'Escape') Modal.close();
  },
};

/* ============================================================
   MODULE: RENDERER — DOM output
   ============================================================ */
const Renderer = {
  renderSkeletons() {
    const grid = document.getElementById('vehicle-grid');
    if (!grid) return;
    grid.setAttribute('aria-busy', 'true');
    grid.innerHTML = Array.from({ length: CONFIG.SKELETON_COUNT }, () => `
      <div class="skeleton-card" aria-hidden="true">
        <div class="skeleton skeleton--img"></div>
        <div style="padding:1rem">
          <div class="skeleton skeleton--text w-40"></div>
          <div class="skeleton skeleton--text w-80" style="margin-top:.5rem"></div>
          <div class="skeleton skeleton--text w-60" style="margin-top:.5rem"></div>
        </div>
      </div>`).join('');
  },

  renderGrid() {
    const grid = document.getElementById('vehicle-grid');
    const noResults = document.getElementById('no-results');
    const countEl = document.getElementById('results-count');

    if (!grid) return;
    grid.setAttribute('aria-busy', 'false');

    const { filtered } = state;

    if (countEl) {
      countEl.textContent = `${filtered.length} vehicle${filtered.length !== 1 ? 's' : ''} found`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (noResults) noResults.hidden = false;
      return;
    }

    if (noResults) noResults.hidden = true;

    grid.innerHTML = filtered.map((v, idx) => {
      const isSaved = Wishlist.isSaved(v.id);
      const badgeMap = { New: 'badge--new', Used: 'badge--used', Certified: 'badge--certified' };

      return `
        <article
          class="vehicle-card"
          role="listitem"
          tabindex="0"
          data-card-id="${v.id}"
          style="animation-delay:${idx * 0.06}s"
          aria-label="${v.year} ${v.make} ${v.model}, ${fmt.price(v.price)}"
        >
          <div class="vehicle-card__image-wrap">
            <img
              data-src="${v.img}"
              alt="${v.year} ${v.make} ${v.model} in ${v.color}"
              class="vehicle-card__image"
              width="800" height="500"
            />
            <div class="vehicle-card__image-placeholder" aria-hidden="true">🚗</div>
            <div class="vehicle-card__badges" aria-label="Vehicle badges">
              <span class="badge ${badgeMap[v.condition] || ''}">${v.condition}</span>
              ${v.fuel === 'Electric' ? '<span class="badge badge--certified">EV</span>' : ''}
            </div>
            <button
              class="vehicle-card__save ${isSaved ? 'is-saved' : ''}"
              data-save-id="${v.id}"
              aria-label="${isSaved ? 'Remove from saved' : 'Save vehicle'}"
            >${isSaved ? '♥' : '♡'}</button>
          </div>
          <div class="vehicle-card__body">
            <p class="vehicle-card__year-make">${v.year} · ${v.make}</p>
            <h3 class="vehicle-card__model">${v.model}</h3>
            <div class="vehicle-card__specs" aria-label="Key specs">
              <span class="vehicle-card__spec">
                <span class="vehicle-card__spec-icon" aria-hidden="true">⊙</span>
                <span>${fmt.mileage(v.mileage)}</span>
              </span>
              <span class="vehicle-card__spec">
                <span class="vehicle-card__spec-icon" aria-hidden="true">⛽</span>
                <span>${v.fuel}</span>
              </span>
              <span class="vehicle-card__spec">
                <span class="vehicle-card__spec-icon" aria-hidden="true">⚙</span>
                <span>${v.transmission.split(' ')[0]}</span>
              </span>
            </div>
            <div class="vehicle-card__footer">
              <div>
                <p class="vehicle-card__price">${fmt.price(v.price)}</p>
                <p class="vehicle-card__price-sub">${v.stock}</p>
              </div>
              <div class="vehicle-card__cta">
                <button class="vehicle-card__btn-detail" data-detail-id="${v.id}" aria-label="View details for ${v.year} ${v.make} ${v.model}">
                  Details →
                </button>
                <a
                  href="${WhatsApp.buildURL(v)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="vehicle-card__btn-wa"
                  aria-label="Chat on WhatsApp about ${v.year} ${v.make} ${v.model}"
                  title="Contact via WhatsApp"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </article>`;
    }).join('');

    // Observe images for lazy loading
    grid.querySelectorAll('.vehicle-card__image[data-src]').forEach(img => {
      LazyLoader.observe(img);
    });

    // Detail button events
    grid.querySelectorAll('[data-detail-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const vehicle = state.vehicles.find(v => v.id === Number(btn.dataset.detailId));
        if (vehicle) Modal.open(vehicle);
      });
    });

    // Card click (open detail)
    grid.querySelectorAll('.vehicle-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-save-id]') || e.target.closest('[data-detail-id]') || e.target.closest('a')) return;
        const vehicle = state.vehicles.find(v => v.id === Number(card.dataset.cardId));
        if (vehicle) Modal.open(vehicle);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const vehicle = state.vehicles.find(v => v.id === Number(card.dataset.cardId));
          if (vehicle) Modal.open(vehicle);
        }
      });
    });

    // Save button events
    grid.querySelectorAll('[data-save-id]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        Wishlist.toggle(Number(btn.dataset.saveId));
      });
    });

    // Reveal sections
    ScrollReveal.init();
  },

  update() {
    Filters.apply();
    Filters.renderActiveTags();
    this.renderGrid();
  },
};

/* ============================================================
   MODULE: EVENT BINDINGS
   ============================================================ */
function bindEvents() {
  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', () => Theme.toggle());

  // Hamburger / mobile menu
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('overlay');

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    mobileMenu.hidden = isOpen;
    overlay.classList.toggle('is-active', !isOpen);
    if (!isOpen) mobileMenu.querySelector('a, button')?.focus();
  });

  // Close mobile menu on overlay click
  overlay?.addEventListener('click', () => {
    hamburger?.setAttribute('aria-expanded', 'false');
    if (mobileMenu) mobileMenu.hidden = true;
    Wishlist.closeDrawer();
    Modal.close();
    overlay.classList.remove('is-active');
  });

  // Close mobile menu on nav link click
  document.querySelectorAll('.mobile-menu__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.setAttribute('aria-expanded', 'false');
      if (mobileMenu) mobileMenu.hidden = true;
      overlay?.classList.remove('is-active');
    });
  });

  // Wishlist drawer
  document.getElementById('wishlist-toggle-btn')?.addEventListener('click', () => Wishlist.openDrawer());
  document.getElementById('mobile-wishlist-btn')?.addEventListener('click', () => Wishlist.openDrawer());
  document.getElementById('wishlist-close')?.addEventListener('click', () => Wishlist.closeDrawer());

  // Modal close
  document.getElementById('modal-close')?.addEventListener('click', () => Modal.close());
  document.getElementById('vehicle-modal')?.addEventListener('click', (e) => {
    if (e.target.id === 'vehicle-modal') Modal.close();
  });

  // Hero search — debounced, syncs to inventory
  const heroSearch = document.getElementById('hero-search');
  heroSearch?.addEventListener('input', debounce((e) => {
    state.filters.query = e.target.value.trim();
    const invSearch = document.getElementById('inventory-search');
    if (invSearch) invSearch.value = state.filters.query;
    Renderer.update();
    if (state.filters.query) {
      document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, CONFIG.DEBOUNCE_DELAY));

  // Inventory search — debounced
  const invSearch = document.getElementById('inventory-search');
  invSearch?.addEventListener('input', debounce((e) => {
    state.filters.query = e.target.value.trim();
    const hs = document.getElementById('hero-search');
    if (hs) hs.value = state.filters.query;
    Renderer.update();
  }, CONFIG.DEBOUNCE_DELAY));

  // Price range
  const priceRange = document.getElementById('price-range');
  const priceDisplay = document.getElementById('price-display');
  priceRange?.addEventListener('input', () => {
    state.filters.maxPrice = parseInt(priceRange.value);
    if (priceDisplay) priceDisplay.textContent = state.filters.maxPrice >= 200000 ? 'Any' : fmt.price(state.filters.maxPrice);
    Renderer.update();
  });

  // Year range
  const yearRange = document.getElementById('year-range');
  const yearDisplay = document.getElementById('year-display');
  yearRange?.addEventListener('input', () => {
    state.filters.minYear = parseInt(yearRange.value);
    if (yearDisplay) yearDisplay.textContent = state.filters.minYear;
    Renderer.update();
  });

  // Sort
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.filters.sort = e.target.value;
    Renderer.update();
  });

  // Reset filters
  document.getElementById('reset-filters')?.addEventListener('click', () => Filters.reset());
  document.getElementById('no-results-reset')?.addEventListener('click', () => Filters.reset());

  // Mobile filters toggle
  const mobileFiltersTrigger = document.getElementById('filters-mobile-trigger');
  const filtersSidebar = document.querySelector('.filters-sidebar');
  mobileFiltersTrigger?.addEventListener('click', () => {
    const isOpen = filtersSidebar?.classList.contains('is-open');
    filtersSidebar?.classList.toggle('is-open', !isOpen);
    mobileFiltersTrigger.setAttribute('aria-expanded', String(!isOpen));
  });

  // Apply filters (mobile)
  document.getElementById('apply-filters-mobile')?.addEventListener('click', () => {
    filtersSidebar?.classList.remove('is-open');
    mobileFiltersTrigger?.setAttribute('aria-expanded', 'false');
  });
}

/* ============================================================
   MODULE: APP INIT — async bootstrap
   ============================================================ */
async function init() {
  try {
    // 1. Theme & Wishlist from storage
    Theme.init();
    Wishlist.init();
    Wishlist.updateBadge();

    // 2. Lazy loader & scroll reveal
    LazyLoader.init();

    // 3. Show skeletons while fetching
    Renderer.renderSkeletons();

    // 4. Populate filter options
    Filters.buildPopulateOptions();

    // 5. Bind all events
    bindEvents();

    // 6. Init calculator
    Calculator.init();

    // 7. Async data fetch with await
    const vehicles = await API.fetchVehicles();
    state.vehicles = vehicles;
    state.isLoading = false;

    // 8. Update hero stat
    const statEl = document.getElementById('stat-total');
    if (statEl) statEl.textContent = vehicles.length;

    // 9. First render
    Renderer.update();

    // 10. Add reveal class to sections
    document.querySelectorAll('.why-card, .calculator-card').forEach(el => {
      el.classList.add('reveal');
    });
    ScrollReveal.init();

    // 11. Announce to screen readers
    document.getElementById('results-count')?.setAttribute('aria-live', 'polite');

  } catch (err) {
    console.error('App init failed:', err);
    const grid = document.getElementById('vehicle-grid');
    if (grid) {
      grid.innerHTML = `
        <p style="color:var(--clr-danger);padding:var(--sp-8)" role="alert">
          Failed to load inventory. Please refresh the page.
        </p>`;
    }
    Toast.show('Failed to load vehicles. Please refresh.', 'error');
  }
}

// Bootstrap
document.addEventListener('DOMContentLoaded', init);
