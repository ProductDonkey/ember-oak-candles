/* Ember & Oak — client-side storefront
 * Pure vanilla JS. Cart persists in localStorage. No backend.
 */
(function () {
  "use strict";

  const PRODUCTS = [
    { id: "amber-oak",      name: "Amber & Oak",      price: 28, color: "#b8531f", notes: "Smoked oak, warm amber, a whisper of vanilla." },
    { id: "sea-salt-sage",  name: "Sea Salt & Sage",  price: 26, color: "#7c8f7b", notes: "Cool ocean air, crushed sage, white driftwood." },
    { id: "fig-honey",      name: "Fig & Honey",      price: 28, color: "#8a5a8c", notes: "Ripe black fig, raw honey, sun-warm leaves." },
    { id: "cedar-ember",    name: "Cedar Ember",      price: 30, color: "#a4502b", notes: "Glowing cedar, clove smoke, toasted tonka." },
    { id: "lavender-haze",  name: "Lavender Haze",    price: 26, color: "#8f86c4", notes: "French lavender, chamomile, soft cashmere musk." },
    { id: "citrus-grove",   name: "Citrus Grove",     price: 24, color: "#d99a2b", notes: "Bergamot, blood orange, a twist of green basil." },
    { id: "vanilla-birch",  name: "Vanilla Birch",    price: 26, color: "#c08a4e", notes: "Bourbon vanilla, birch bark, brown butter." },
    { id: "rain-pine",      name: "Rain & Pine",      price: 30, color: "#4f7a5c", notes: "Wet petrichor, balsam fir, cold mountain mist." }
  ];

  const FREE_SHIPPING_THRESHOLD = 60;
  const STORAGE_KEY = "eo_cart_v1";

  // ---- state ----
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
  }

  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  const money = (n) => "$" + n.toFixed(2);

  function cartCount() {
    return Object.values(cart).reduce((sum, q) => sum + q, 0);
  }
  function cartSubtotal() {
    return Object.entries(cart).reduce((sum, [id, q]) => {
      const p = productById(id);
      return p ? sum + p.price * q : sum;
    }, 0);
  }

  // ---- product art (inline SVG, tinted per product) ----
  function candleSVG(color) {
    return `
      <svg viewBox="0 0 200 200" role="img" aria-hidden="true">
        <defs>
          <radialGradient id="flame" cx="50%" cy="65%" r="60%">
            <stop offset="0%" stop-color="#fff6d6"/>
            <stop offset="45%" stop-color="#ffba49"/>
            <stop offset="85%" stop-color="#ff7a18"/>
            <stop offset="100%" stop-color="#ff7a18" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="jar" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="${shade(color, -28)}"/>
          </linearGradient>
        </defs>
        <ellipse cx="100" cy="186" rx="60" ry="9" fill="rgba(0,0,0,0.08)"/>
        <rect x="52" y="78" width="96" height="104" rx="16" fill="url(#jar)"/>
        <rect x="52" y="78" width="96" height="22" rx="11" fill="rgba(255,255,255,0.18)"/>
        <rect x="92" y="46" width="16" height="34" rx="6" fill="${shade(color, -10)}"/>
        <rect x="98" y="30" width="4" height="20" rx="2" fill="#5a4632"/>
        <path d="M100 6 C112 22 110 36 100 44 C90 36 88 22 100 6 Z" fill="url(#flame)"/>
        <circle cx="100" cy="34" r="3" fill="#fff3cf"/>
      </svg>`;
  }

  // lighten/darken a hex color by percent (-100..100)
  function shade(hex, percent) {
    const n = parseInt(hex.slice(1), 16);
    const amt = Math.round(2.55 * percent);
    const clamp = (v) => Math.max(0, Math.min(255, v));
    const r = clamp((n >> 16) + amt);
    const g = clamp(((n >> 8) & 0xff) + amt);
    const b = clamp((n & 0xff) + amt);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  // ---- rendering ----
  const $ = (sel) => document.querySelector(sel);

  function renderProducts() {
    const grid = $("#product-grid");
    grid.innerHTML = PRODUCTS.map((p) => `
      <article class="product-card">
        <div class="product-figure" style="background: linear-gradient(160deg, ${shade(p.color, 38)}22, ${shade(p.color, 10)}33);">
          ${candleSVG(p.color)}
        </div>
        <div class="product-body">
          <h3 class="product-name">${p.name}</h3>
          <p class="product-notes">${p.notes}</p>
          <div class="product-foot">
            <span class="product-price">${money(p.price)}</span>
            <button class="btn btn-primary add-btn" data-id="${p.id}">Add to cart</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderCart() {
    const wrap = $("#cart-items");
    const ids = Object.keys(cart);
    if (ids.length === 0) {
      wrap.innerHTML = `<p class="cart-empty">Your cart is empty.<br/>Find a scent you love.</p>`;
    } else {
      wrap.innerHTML = ids.map((id) => {
        const p = productById(id);
        if (!p) return "";
        const q = cart[id];
        return `
          <div class="cart-line">
            <div class="swatch" style="background: linear-gradient(160deg, ${p.color}, ${shade(p.color, -28)});"></div>
            <div>
              <div class="line-name">${p.name}</div>
              <div class="line-price">${money(p.price)} each</div>
              <div class="qty">
                <button class="qty-dec" data-id="${id}" aria-label="Decrease quantity">−</button>
                <span>${q}</span>
                <button class="qty-inc" data-id="${id}" aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <div><strong>${money(p.price * q)}</strong></div>
              <button class="line-remove" data-id="${id}">Remove</button>
            </div>
          </div>`;
      }).join("");
    }

    const subtotal = cartSubtotal();
    $("#cart-total").textContent = money(subtotal);
    $("#cart-count").textContent = cartCount();
    $("#checkout-btn").disabled = ids.length === 0;
  }

  // ---- cart mutations ----
  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    renderCart();
    toast(`${productById(id).name} added to cart`);
  }
  function changeQty(id, delta) {
    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
  }
  function removeItem(id) {
    delete cart[id];
    saveCart();
    renderCart();
  }

  // ---- cart drawer ----
  function openCart() {
    $("#cart-drawer").classList.add("open");
    $("#cart-drawer").setAttribute("aria-hidden", "false");
    $("#cart-overlay").hidden = false;
  }
  function closeCart() {
    $("#cart-drawer").classList.remove("open");
    $("#cart-drawer").setAttribute("aria-hidden", "true");
    $("#cart-overlay").hidden = true;
  }

  // ---- checkout ----
  function openCheckout() {
    const dialog = $("#checkout-dialog");
    const subtotal = cartSubtotal();
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 6;
    const rows = Object.entries(cart).map(([id, q]) => {
      const p = productById(id);
      return `<div class="row"><span>${p.name} × ${q}</span><span>${money(p.price * q)}</span></div>`;
    }).join("");
    $("#checkout-summary").innerHTML = rows +
      `<div class="row"><span>Shipping</span><span>${shipping === 0 ? "Free" : money(shipping)}</span></div>` +
      `<div class="row total"><span>Total</span><span>${money(subtotal + shipping)}</span></div>`;
    if (typeof dialog.showModal === "function") dialog.showModal();
  }

  // ---- toast ----
  let toastTimer;
  function toast(msg) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // ---- events ----
  function wireEvents() {
    document.addEventListener("click", (e) => {
      const add = e.target.closest(".add-btn");
      if (add) { addToCart(add.dataset.id); openCart(); return; }
      const inc = e.target.closest(".qty-inc");
      if (inc) { changeQty(inc.dataset.id, 1); return; }
      const dec = e.target.closest(".qty-dec");
      if (dec) { changeQty(dec.dataset.id, -1); return; }
      const rm = e.target.closest(".line-remove");
      if (rm) { removeItem(rm.dataset.id); return; }
    });

    $("#cart-toggle").addEventListener("click", openCart);
    $("#cart-close").addEventListener("click", closeCart);
    $("#cart-overlay").addEventListener("click", closeCart);
    $("#checkout-btn").addEventListener("click", openCheckout);

    $("#checkout-form").addEventListener("submit", (e) => {
      // method="dialog" closes automatically; act on the confirm button
      const submitter = e.submitter;
      if (submitter && submitter.value === "confirm") {
        cart = {};
        saveCart();
        renderCart();
        closeCart();
        toast("Demo order placed — thank you! 🕯️");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeCart();
    });
  }

  // ---- init ----
  document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    renderCart();
    wireEvents();
  });
})();
