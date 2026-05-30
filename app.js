const products = [
  {
    id: 1,
    name: "Alphonso Mangoes",
    origin: "🇮🇳 Ratnagiri, India",
    emoji: "🥭",
    desc: "The king of mangoes — intensely sweet, saffron-coloured flesh with a rich, non-fibrous texture. Grown in the volcanic red laterite soil of Ratnagiri.",
    price: 18.99,
    unit: "per box (6 pcs)",
    badge: "Best Seller",
    badgeColor: "#16a34a",
  },
  {
    id: 2,
    name: "Kent Mangoes",
    origin: "🇧🇷 São Paulo, Brazil",
    emoji: "🥭",
    desc: "Large, juicy mangoes with a rich, sweet flavour and minimal fibre. Deep orange flesh with a hint of citrus. Great for smoothies and desserts.",
    price: 14.99,
    unit: "per box (4 pcs)",
    badge: "Popular",
    badgeColor: "#f59e0b",
  },
  {
    id: 3,
    name: "Tommy Atkins",
    origin: "🇧🇷 Bahia, Brazil",
    emoji: "🥭",
    desc: "Firm, mildly sweet mangoes with a slight tartness. Perfect for salsas, chutneys, and fresh slices. Excellent shelf life — ideal for gifting.",
    price: 12.99,
    unit: "per box (5 pcs)",
    badge: null,
  },
  {
    id: 4,
    name: "Kesar Mangoes",
    origin: "🇮🇳 Gir, Gujarat, India",
    emoji: "🥭",
    desc: "The 'queen' of mangoes — named for its distinctive saffron-yellow hue. Incredibly sweet with a floral aroma. Limited seasonal availability.",
    price: 21.99,
    unit: "per box (6 pcs)",
    badge: "Seasonal",
    badgeColor: "#8b5cf6",
  },
  {
    id: 5,
    name: "Premium Gift Box",
    origin: "Mixed origins",
    emoji: "🎁",
    desc: "A curated selection of our finest mangoes — 2 Alphonso, 2 Kent, and 2 Tommy Atkins — beautifully packaged in a gift-ready box with a handwritten note.",
    price: 34.99,
    unit: "per gift box (6 pcs)",
    badge: "Gift",
    badgeColor: "#ec4899",
  },
  {
    id: 6,
    name: "Mango Bundle",
    origin: "Multiple origins",
    emoji: "🥭",
    desc: "Our best-value option: a full tray of 12 mangoes, mixed varieties. Great for families, parties, or mango lovers who just can't get enough.",
    price: 29.99,
    unit: "per tray (12 pcs)",
    badge: "Best Value",
    badgeColor: "#0891b2",
  },
];

let cart = [];

function renderProducts() {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = products.map(p => `
    <div class="product-card">
      <div class="product-img">
        <span>${p.emoji}</span>
        ${p.badge ? `<span class="product-badge" style="background:${p.badgeColor}">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="product-origin">${p.origin}</p>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">€${p.price.toFixed(2)} <span>${p.unit}</span></div>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add</button>
        </div>
      </div>
    </div>
  `).join("");
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  document.getElementById("cart-count").textContent = count;

  const itemsEl = document.getElementById("cart-items");
  const footerEl = document.getElementById("cart-footer");

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    footerEl.style.display = "none";
    return;
  }

  footerEl.style.display = "block";
  document.getElementById("cart-total").textContent = total.toFixed(2);

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <span class="cart-item-icon">${item.emoji}</span>
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>€${item.price.toFixed(2)} ${item.unit}</p>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <span class="cart-item-price">€${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join("");
}

function changeQty(id, delta) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx === -1) return;
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) cart.splice(idx, 1);
  updateCartUI();
}

function openCart() {
  document.getElementById("cart-sidebar").classList.add("open");
  document.getElementById("cart-overlay").classList.add("show");
  document.body.style.overflow = "hidden";
}

function toggleCart() {
  const sidebar = document.getElementById("cart-sidebar");
  const overlay = document.getElementById("cart-overlay");
  if (sidebar.classList.contains("open")) {
    sidebar.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  } else {
    openCart();
  }
}

function checkout() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  toggleCart();
  document.getElementById("modal-title").textContent = "Order Placed! 🥭";
  document.getElementById("modal-msg").textContent =
    `Thank you for your order of €${total.toFixed(2)}. We'll send a confirmation to your email shortly and deliver within 48 hours across Ireland.`;
  document.getElementById("modal-overlay").classList.add("show");
  document.getElementById("order-modal").classList.add("show");
  cart = [];
  updateCartUI();
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("show");
  document.getElementById("order-modal").classList.remove("show");
}

function submitForm(e) {
  e.preventDefault();
  document.getElementById("modal-title").textContent = "Message Sent! ✉️";
  document.getElementById("modal-msg").textContent =
    "Thanks for reaching out! Our team will get back to you within 24 hours.";
  document.getElementById("modal-overlay").classList.add("show");
  document.getElementById("order-modal").classList.add("show");
  e.target.reset();
}

function toggleNav() {
  const links = document.querySelector(".nav-links");
  links.style.display = links.style.display === "flex" ? "none" : "flex";
  links.style.flexDirection = "column";
  links.style.position = "absolute";
  links.style.top = "70px";
  links.style.left = "0";
  links.style.width = "100%";
  links.style.background = "white";
  links.style.padding = "16px 24px";
  links.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
  links.style.zIndex = "999";
}

renderProducts();
