(() => {
  const STORAGE_KEYS = {
    user: "voltcraft_user",
    cart: "voltcraft_cart",
    promo: "voltcraft_promo",
    orders: "voltcraft_orders",
    lastOrder: "voltcraft_last_order",
  };

  const DEMO_USERS = [
    { email: "candidate@voltcraft.demo", password: "Volt123!", name: "Demo Candidate" },
    { email: "alex.rivera@voltcraft.demo", password: "Gadget2026!", name: "Alex Rivera" },
  ];

  const PROMO_CODES = {
    SAVE10: { type: "percent", value: 0.1, label: "10% off subtotal" },
    FREESHIP: { type: "shipping", value: 0, label: "Free shipping" },
  };

  const PRODUCTS = [
    {
      id: "aerobuds-pro",
      name: "AeroBuds Pro Wireless Earbuds",
      category: "Audio",
      price: 179.99,
      inStock: true,
      description: "Active noise cancellation, spatial audio, and 28-hour USB-C charging case.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="34" width="48" height="32" rx="14" fill="#1e293b"/><rect x="26" y="18" width="10" height="22" rx="5" fill="#2563eb"/><rect x="44" y="18" width="10" height="22" rx="5" fill="#2563eb"/><circle cx="31" cy="24" r="3" fill="#fff"/><circle cx="49" cy="24" r="3" fill="#fff"/><line x1="30" y1="50" x2="50" y2="50" stroke="#64748b" stroke-width="3" stroke-linecap="round"/></svg>`,
    },
    {
      id: "mechkey-75",
      name: "MechKey 75% Mechanical Keyboard",
      category: "Peripherals",
      price: 149.0,
      inStock: true,
      description: "Hot-swappable tactile switches, aluminum frame, and tri-mode wireless.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="24" width="64" height="34" rx="6" fill="#0f172a"/><rect x="14" y="30" width="8" height="6" rx="1.5" fill="#e2e8f0"/><rect x="24" y="30" width="8" height="6" rx="1.5" fill="#e2e8f0"/><rect x="34" y="30" width="8" height="6" rx="1.5" fill="#e2e8f0"/><rect x="44" y="30" width="8" height="6" rx="1.5" fill="#e2e8f0"/><rect x="54" y="30" width="12" height="6" rx="1.5" fill="#2563eb"/><rect x="14" y="39" width="10" height="6" rx="1.5" fill="#cbd5e1"/><rect x="26" y="39" width="8" height="6" rx="1.5" fill="#cbd5e1"/><rect x="36" y="39" width="8" height="6" rx="1.5" fill="#cbd5e1"/><rect x="46" y="39" width="8" height="6" rx="1.5" fill="#cbd5e1"/><rect x="56" y="39" width="10" height="6" rx="1.5" fill="#cbd5e1"/><rect x="22" y="48" width="36" height="5" rx="1.5" fill="#94a3b8"/></svg>`,
    },
    {
      id: "voltdock-100w",
      name: "VoltDock 100W GaN Charger",
      category: "Power",
      price: 69.5,
      inStock: true,
      description: "Compact 4-port charger (3× USB-C, 1× USB-A) for laptops and phones.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="18" width="40" height="44" rx="8" fill="#1e293b"/><rect x="28" y="28" width="8" height="4" rx="1" fill="#38bdf8"/><rect x="44" y="28" width="8" height="4" rx="1" fill="#38bdf8"/><rect x="28" y="38" width="24" height="5" rx="1" fill="#94a3b8"/><path d="M40 48L36 55H40L39 60L45 52H41L43 48H40Z" fill="#facc15"/></svg>`,
    },
    {
      id: "novawatch-ultra",
      name: "NovaWatch Ultra Smartwatch",
      category: "Wearables",
      price: 299.0,
      inStock: true,
      description: "Titanium bezel, dual-frequency GPS, and 72-hour battery life.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="8" width="20" height="16" rx="4" fill="#475569"/><rect x="30" y="56" width="20" height="16" rx="4" fill="#475569"/><rect x="20" y="20" width="40" height="40" rx="12" fill="#0f172a"/><rect x="25" y="25" width="30" height="30" rx="8" fill="#1e293b"/><circle cx="40" cy="40" r="9" stroke="#2563eb" stroke-width="3"/><path d="M40 34V40L44 43" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    },
    {
      id: "crispcam-4k",
      name: "CrispCam 4K USB-C Webcam",
      category: "Peripherals",
      price: 129.99,
      inStock: true,
      description: "Auto-framing 4K sensor, dual beamforming mics, and privacy shutter.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="24" width="52" height="28" rx="8" fill="#1e293b"/><circle cx="40" cy="38" r="9" fill="#0f172a" stroke="#64748b" stroke-width="2"/><circle cx="40" cy="38" r="4" fill="#2563eb"/><rect x="32" y="52" width="16" height="8" rx="2" fill="#475569"/><rect x="24" y="60" width="32" height="5" rx="2.5" fill="#64748b"/></svg>`,
    },
    {
      id: "slatepad-mini",
      name: 'SlatePad Mini 8" Tablet',
      category: "Tablets",
      price: 349.0,
      inStock: false,
      description: "120Hz OLED display with stylus support. Temporarily out of stock.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="10" width="44" height="60" rx="6" fill="#0f172a"/><rect x="22" y="16" width="36" height="46" rx="3" fill="#334155"/><circle cx="40" cy="66" r="2" fill="#94a3b8"/></svg>`,
    },
    {
      id: "pulsemax-anc",
      name: "PulseMax ANC Headphones",
      category: "Audio",
      price: 249.0,
      inStock: true,
      description: "Over-ear studio tuning, 40-hour playtime, and multipoint Bluetooth.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 44C18 28 28 18 40 18C52 18 62 28 62 44" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/><rect x="12" y="38" width="14" height="24" rx="7" fill="#2563eb"/><rect x="54" y="38" width="14" height="24" rx="7" fill="#2563eb"/></svg>`,
    },
    {
      id: "swiftdrive-2tb",
      name: "SwiftDrive 2TB NVMe SSD",
      category: "Storage",
      price: 159.99,
      inStock: true,
      description: "Pocket-sized USB 3.2 Gen 2×2 drive delivering up to 2,000 MB/s reads.",
      svg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="16" y="26" width="48" height="28" rx="6" fill="#1e293b"/><rect x="22" y="33" width="22" height="14" rx="3" fill="#334155"/><rect x="50" y="36" width="8" height="8" rx="2" fill="#2563eb"/><circle cx="28" cy="40" r="2" fill="#22c55e"/></svg>`,
    },
  ];

  // State helpers
  const loadJSON = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveJSON = (key, val) => {
    localStorage.setItem(key, JSON.stringify(val));
  };

  const state = {
    user: loadJSON(STORAGE_KEYS.user, null),
    cart: loadJSON(STORAGE_KEYS.cart, []),
    promo: loadJSON(STORAGE_KEYS.promo, null),
    orders: loadJSON(STORAGE_KEYS.orders, []),
    lastOrder: loadJSON(STORAGE_KEYS.lastOrder, null),
    search: "",
    category: "All",
    sort: "featured",
    pendingRouteAfterLogin: null,
  };

  const formatMoney = (n) => `$${n.toFixed(2)}`;

  const showToast = (msg) => {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("data-testid", "toast-message");
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  };

  const getCartTotals = () => {
    const subtotal = state.cart.reduce((sum, item) => {
      const prod = PRODUCTS.find((p) => p.id === item.id);
      return sum + (prod ? prod.price * item.qty : 0);
    }, 0);

    let discount = 0;
    let shipping = subtotal > 0 && subtotal < 100 ? 9.99 : 0;

    if (state.promo && PROMO_CODES[state.promo]) {
      const rule = PROMO_CODES[state.promo];
      if (rule.type === "percent") discount = subtotal * rule.value;
      if (rule.type === "shipping") shipping = 0;
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.08;
    const total = taxable + shipping + tax;
    return { subtotal, discount, shipping, tax, total };
  };

  const updateHeader = () => {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    document.querySelector('[data-testid="cart-count"]').textContent = String(count);

    const authEl = document.getElementById("auth-controls");
    if (state.user) {
      authEl.innerHTML = `
        <span class="user-pill" data-testid="user-email" title="${state.user.email}">${state.user.email}</span>
        <button type="button" class="btn btn-ghost btn-sm" id="logout-btn" data-testid="logout-btn">Sign Out</button>
      `;
      document.getElementById("logout-btn").addEventListener("click", () => {
        state.user = null;
        localStorage.removeItem(STORAGE_KEYS.user);
        updateHeader();
        showToast("Signed out");
        navigate("catalog");
      });
    } else {
      authEl.innerHTML = `<a href="#login" class="btn btn-primary btn-sm" data-testid="nav-login">Sign In</a>`;
    }

    const hash = (window.location.hash || "#catalog").replace("#", "");
    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${hash}`);
    });
  };

  const navigate = (route) => {
    window.location.hash = `#${route}`;
    renderRoute();
  };

  const renderRoute = () => {
    let route = (window.location.hash || "#catalog").replace("#", "");
    const validRoutes = ["login", "catalog", "cart", "checkout", "confirmation", "orders"];
    if (!validRoutes.includes(route)) route = "catalog";

    // Guard checkout if not signed in or cart empty
    if (route === "checkout") {
      if (!state.user) {
        state.pendingRouteAfterLogin = "checkout";
        showToast("Please sign in to proceed to checkout");
        window.location.hash = "#login";
        route = "login";
      } else if (state.cart.length === 0) {
        window.location.hash = "#cart";
        route = "cart";
      }
    }

    if (route === "confirmation" && !state.lastOrder) {
      route = "orders";
    }

    document.querySelectorAll(".view").forEach((el) => {
      el.hidden = el.id !== `view-${route}`;
    });

    updateHeader();
    if (route === "catalog") renderCatalog();
    if (route === "cart") renderCart();
    if (route === "checkout") renderCheckout();
    if (route === "confirmation") renderConfirmation();
    if (route === "orders") renderOrders();
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Catalog
  const renderCategories = () => {
    const categories = ["All", ...new Set(PRODUCTS.map((p) => p.category))];
    const wrap = document.getElementById("category-chips");
    wrap.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="chip ${state.category === cat ? "active" : ""}"
          data-category="${cat}"
          data-testid="filter-${cat.toLowerCase()}"
          aria-pressed="${state.category === cat}"
        >${cat}</button>`
      )
      .join("");

    wrap.querySelectorAll(".chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.category;
        renderCatalog();
      });
    });
  };

  const renderCatalog = () => {
    renderCategories();
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = state.category === "All" || p.category === state.category;
      const matchSearch =
        !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (state.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === "name-asc") list = [...list].sort((a, b) => a.name.localeCompare(b.name));

    document.getElementById("product-count").textContent = `Showing ${list.length} of ${PRODUCTS.length} gadgets`;
    const grid = document.getElementById("product-grid");
    const empty = document.getElementById("empty-catalog");

    if (list.length === 0) {
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }

    empty.hidden = true;
    grid.innerHTML = list
      .map(
        (p) => `
        <article class="product-card" data-testid="product-card-${p.id}">
          <div class="product-visual">
            ${p.svg}
            <span class="stock-badge ${p.inStock ? "stock-in" : "stock-out"}">
              ${p.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <div class="product-body">
            <span class="product-category">${p.category}</span>
            <h2 class="product-title" data-testid="product-name-${p.id}">${p.name}</h2>
            <p class="product-desc">${p.description}</p>
            <div class="product-footer">
              <span class="product-price" data-testid="product-price-${p.id}">${formatMoney(p.price)}</span>
              <button
                type="button"
                class="btn btn-primary btn-sm add-to-cart"
                data-id="${p.id}"
                data-testid="add-to-cart-${p.id}"
                ${p.inStock ? "" : "disabled"}
              >
                ${p.inStock ? "Add to Cart" : "Unavailable"}
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".add-to-cart").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.dataset.id));
    });
  };

  const addToCart = (productId) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod || !prod.inStock) return;
    const existing = state.cart.find((i) => i.id === productId);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: productId, qty: 1 });
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateHeader();
    showToast(`Added ${prod.name} to cart`);
  };

  const updateCartQty = (productId, delta) => {
    const idx = state.cart.findIndex((i) => i.id === productId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateHeader();
    renderCart();
  };

  const removeCartItem = (productId) => {
    state.cart = state.cart.filter((i) => i.id !== productId);
    saveJSON(STORAGE_KEYS.cart, state.cart);
    updateHeader();
    renderCart();
  };

  // Cart
  const renderCart = () => {
    const emptyEl = document.getElementById("cart-empty");
    const layoutEl = document.getElementById("cart-layout");
    const itemsEl = document.getElementById("cart-items");

    if (state.cart.length === 0) {
      emptyEl.hidden = false;
      layoutEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    layoutEl.hidden = false;

    itemsEl.innerHTML = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.id);
        if (!prod) return "";
        return `
        <div class="cart-row" data-testid="cart-item-${prod.id}">
          <div class="cart-item-info">
            <p class="cart-item-title">${prod.name}</p>
            <div class="cart-item-meta">${formatMoney(prod.price)} each</div>
          </div>
          <div class="qty-control">
            <button type="button" data-action="dec" data-id="${prod.id}" data-testid="qty-dec-${prod.id}" aria-label="Decrease quantity for ${prod.name}">−</button>
            <span data-testid="qty-val-${prod.id}">${item.qty}</span>
            <button type="button" data-action="inc" data-id="${prod.id}" data-testid="qty-inc-${prod.id}" aria-label="Increase quantity for ${prod.name}">+</button>
          </div>
          <div class="cart-item-total" data-testid="item-total-${prod.id}">${formatMoney(prod.price * item.qty)}</div>
          <button type="button" class="btn btn-danger-ghost" data-action="remove" data-id="${prod.id}" data-testid="remove-${prod.id}" aria-label="Remove ${prod.name}">Remove</button>
        </div>`;
      })
      .join("");

    itemsEl.querySelectorAll("button").forEach((btn) => {
      const id = btn.dataset.id;
      if (btn.dataset.action === "dec") btn.addEventListener("click", () => updateCartQty(id, -1));
      if (btn.dataset.action === "inc") btn.addEventListener("click", () => updateCartQty(id, 1));
      if (btn.dataset.action === "remove") btn.addEventListener("click", () => removeCartItem(id));
    });

    const totals = getCartTotals();
    document.querySelector('[data-testid="summary-subtotal"]').textContent = formatMoney(totals.subtotal);
    document.querySelector('[data-testid="summary-shipping"]').textContent = totals.shipping === 0 ? "Free" : formatMoney(totals.shipping);
    document.querySelector('[data-testid="summary-tax"]').textContent = formatMoney(totals.tax);
    document.querySelector('[data-testid="summary-total"]').textContent = formatMoney(totals.total);

    const discRow = document.getElementById("discount-row");
    if (totals.discount > 0 && state.promo) {
      discRow.hidden = false;
      document.getElementById("discount-code-label").textContent = state.promo;
      document.querySelector('[data-testid="summary-discount"]').textContent = `-${formatMoney(totals.discount)}`;
    } else {
      discRow.hidden = true;
    }

    const promoFeedback = document.getElementById("promo-feedback");
    if (state.promo && PROMO_CODES[state.promo]) {
      document.getElementById("promo-input").value = state.promo;
      promoFeedback.className = "promo-feedback text-success";
      promoFeedback.textContent = `Applied ${state.promo}: ${PROMO_CODES[state.promo].label}`;
    } else {
      promoFeedback.textContent = "";
    }

    document.getElementById("cart-auth-hint").hidden = Boolean(state.user);
  };

  // Checkout
  const renderCheckout = () => {
    const itemsEl = document.getElementById("checkout-items");
    itemsEl.innerHTML = state.cart
      .map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.id);
        if (!prod) return "";
        return `<div class="checkout-item-line"><span>${prod.name} × ${item.qty}</span><strong>${formatMoney(prod.price * item.qty)}</strong></div>`;
      })
      .join("");

    const totals = getCartTotals();
    document.querySelector('[data-testid="checkout-subtotal"]').textContent = formatMoney(totals.subtotal);
    document.querySelector('[data-testid="checkout-shipping"]').textContent = totals.shipping === 0 ? "Free" : formatMoney(totals.shipping);
    document.querySelector('[data-testid="checkout-tax"]').textContent = formatMoney(totals.tax);
    document.querySelector('[data-testid="checkout-total"]').textContent = formatMoney(totals.total);

    const discRow = document.getElementById("checkout-discount-row");
    if (totals.discount > 0) {
      discRow.hidden = false;
      document.querySelector('[data-testid="checkout-discount"]').textContent = `-${formatMoney(totals.discount)}`;
    } else {
      discRow.hidden = true;
    }

    if (state.user) {
      const emailField = document.getElementById("ship-email");
      if (!emailField.value) emailField.value = state.user.email;
      const nameField = document.getElementById("ship-name");
      if (!nameField.value) nameField.value = state.user.name;
    }
    document.getElementById("checkout-error").hidden = true;
  };

  // Confirmation
  const renderConfirmation = () => {
    const order = state.lastOrder;
    if (!order) return;
    document.querySelector('[data-testid="order-id"]').textContent = order.id;
    document.querySelector('[data-testid="order-eta"]').textContent = order.eta;
    document.querySelector('[data-testid="order-total"]').textContent = formatMoney(order.totals.total);
    document.getElementById("confirm-shipping").innerHTML = `
      <strong>Shipping to:</strong> ${order.shipping.fullName}<br />
      ${order.shipping.address}, ${order.shipping.city} ${order.shipping.postalCode}, ${order.shipping.country}<br />
      <span class="muted">Payment: ${order.paymentMethod === "card" ? "Demo Card" : "Cash on Delivery"}</span>
    `;
    document.getElementById("confirm-items").innerHTML = `
      <strong>Items (${order.items.reduce((s, i) => s + i.qty, 0)}):</strong><br />
      ${order.items.map((i) => `${i.name} × ${i.qty} — ${formatMoney(i.price * i.qty)}`).join("<br />")}
    `;
  };

  // Orders
  const renderOrders = () => {
    const emptyEl = document.getElementById("orders-empty");
    const listEl = document.getElementById("orders-list");
    if (state.orders.length === 0) {
      emptyEl.hidden = false;
      listEl.innerHTML = "";
      return;
    }
    emptyEl.hidden = true;
    listEl.innerHTML = state.orders
      .map(
        (order) => `
        <article class="card" data-testid="order-card-${order.id}">
          <div class="order-card-head">
            <div>
              <strong>Order ${order.id}</strong>
              <div class="muted" style="font-size:0.84rem">${new Date(order.createdAt).toLocaleString()}</div>
            </div>
            <div>
              <span class="order-status">Confirmed</span>
              <strong style="margin-left:10px">${formatMoney(order.totals.total)}</strong>
            </div>
          </div>
          <div style="font-size:0.9rem">
            ${order.items.map((i) => `${i.name} × ${i.qty}`).join(" · ")}
          </div>
        </article>`
      )
      .join("");
  };

  // Event bindings
  document.querySelector('[data-testid="nav-cart"]').addEventListener("click", () => navigate("cart"));

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.getElementById("reset-filters").addEventListener("click", () => {
    state.search = "";
    state.category = "All";
    state.sort = "featured";
    document.getElementById("search-input").value = "";
    document.getElementById("sort-select").value = "featured";
    renderCatalog();
  });

  // Login form
  document.getElementById("toggle-password").addEventListener("click", (e) => {
    const input = document.getElementById("login-password");
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    e.currentTarget.textContent = showing ? "Show" : "Hide";
    e.currentTarget.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });

  document.getElementById("fill-demo-creds").addEventListener("click", () => {
    document.getElementById("login-email").value = DEMO_USERS[0].email;
    document.getElementById("login-password").value = DEMO_USERS[0].password;
  });

  document.getElementById("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;
    const errorEl = document.getElementById("login-error");

    if (!email || !password) {
      errorEl.textContent = "Please enter both your email address and password.";
      errorEl.hidden = false;
      return;
    }

    const match = DEMO_USERS.find((u) => u.email === email && u.password === password);
    if (!match) {
      errorEl.textContent = "Invalid email or password. Try candidate@voltcraft.demo / Volt123!.";
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    state.user = { email: match.email, name: match.name };
    saveJSON(STORAGE_KEYS.user, state.user);
    showToast(`Welcome back, ${match.name}!`);

    const next = state.pendingRouteAfterLogin || "catalog";
    state.pendingRouteAfterLogin = null;
    navigate(next);
  });

  // Promo code
  document.getElementById("apply-promo").addEventListener("click", () => {
    const code = document.getElementById("promo-input").value.trim().toUpperCase();
    const feedback = document.getElementById("promo-feedback");
    if (!code) {
      state.promo = null;
      localStorage.removeItem(STORAGE_KEYS.promo);
      renderCart();
      return;
    }
    if (!PROMO_CODES[code]) {
      feedback.className = "promo-feedback";
      feedback.style.color = "var(--danger)";
      feedback.textContent = "Invalid promo code. Try SAVE10 or FREESHIP.";
      return;
    }
    state.promo = code;
    saveJSON(STORAGE_KEYS.promo, code);
    showToast(`Promo code ${code} applied`);
    renderCart();
  });

  document.getElementById("checkout-btn").addEventListener("click", () => {
    if (!state.user) {
      state.pendingRouteAfterLogin = "checkout";
      showToast("Sign in to complete your order");
      navigate("login");
      return;
    }
    navigate("checkout");
  });

  // Payment method toggle
  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isCard = document.querySelector('input[name="paymentMethod"]:checked').value === "card";
      document.getElementById("card-fields").hidden = !isCard;
    });
  });

  // Checkout submit
  document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("checkout-error");
    const fullName = document.getElementById("ship-name").value.trim();
    const email = document.getElementById("ship-email").value.trim();
    const address = document.getElementById("ship-address").value.trim();
    const city = document.getElementById("ship-city").value.trim();
    const postalCode = document.getElementById("ship-zip").value.trim();
    const country = document.getElementById("ship-country").value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (!fullName || !email || !address || !city || !postalCode) {
      errorEl.textContent = "Please fill in all required shipping fields.";
      errorEl.hidden = false;
      return;
    }

    if (paymentMethod === "card") {
      const cardNum = document.getElementById("card-number").value.replace(/\s+/g, "");
      const expiry = document.getElementById("card-expiry").value.trim();
      const cvv = document.getElementById("card-cvv").value.trim();
      if (cardNum.length < 12 || !expiry || cvv.length < 3) {
        errorEl.textContent = "Please enter valid demo card details (e.g. 4242 4242 4242 4242, 12/28, 123).";
        errorEl.hidden = false;
        return;
      }
    }

    errorEl.hidden = true;
    const orderItems = state.cart.map((i) => {
      const prod = PRODUCTS.find((p) => p.id === i.id);
      return { id: prod.id, name: prod.name, price: prod.price, qty: i.qty };
    });

    const totals = getCartTotals();
    const rand = Math.floor(10000 + Math.random() * 90000);
    const etaDate = new Date();
    etaDate.setDate(etaDate.getDate() + 4);

    const order = {
      id: `VC-${new Date().getFullYear()}-${rand}`,
      createdAt: new Date().toISOString(),
      eta: etaDate.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }),
      items: orderItems,
      totals,
      shipping: { fullName, email, address, city, postalCode, country },
      paymentMethod,
      promo: state.promo,
    };

    state.orders.unshift(order);
    state.lastOrder = order;
    state.cart = [];
    state.promo = null;

    saveJSON(STORAGE_KEYS.orders, state.orders);
    saveJSON(STORAGE_KEYS.lastOrder, state.lastOrder);
    localStorage.removeItem(STORAGE_KEYS.cart);
    localStorage.removeItem(STORAGE_KEYS.promo);

    showToast(`Order ${order.id} placed!`);
    navigate("confirmation");
  });

  // Reset demo data
  document.getElementById("reset-demo-data").addEventListener("click", () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    state.user = null;
    state.cart = [];
    state.promo = null;
    state.orders = [];
    state.lastOrder = null;
    state.search = "";
    state.category = "All";
    state.sort = "featured";
    showToast("Demo data reset");
    navigate("catalog");
  });

  window.addEventListener("hashchange", renderRoute);
  renderRoute();
})();
