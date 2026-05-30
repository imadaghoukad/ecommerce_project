const products = [
  {
    id: "towel-set",
    name: "Cotton Comfort Towel Set",
    price: 280,
    category: "Home",
    badge: "Best seller",
    image: "assets/towel-set.jpg",
    summary: "Soft, absorbent towels for daily use, packed as a simple starter set.",
    benefit: "A quick home upgrade with dependable quality and easy care.",
    details: {
      Size: "2 bath towels and 2 hand towels",
      Color: "Sage and warm white",
      Material: "Cotton blend",
      Stock: "18 sets available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if unused and in original packaging.",
    featured: true,
  },
  {
    id: "ceramic-mug",
    name: "Daily Ceramic Mug",
    price: 95,
    category: "Kitchen",
    badge: "Launch pick",
    image: "assets/ceramic-mug.jpg",
    summary: "A sturdy ceramic mug with a comfortable handle and clean finish.",
    benefit: "Made for coffee, tea, and everyday gifting.",
    details: {
      Size: "360 ml",
      Color: "Terracotta",
      Material: "Glazed ceramic",
      Stock: "34 units available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if unused and undamaged.",
    featured: true,
  },
  {
    id: "steel-bottle",
    name: "Reusable Steel Bottle",
    price: 180,
    category: "Lifestyle",
    badge: "Customer favorite",
    image: "assets/steel-bottle.jpg",
    summary: "A durable reusable bottle for work, school, travel, and daily walks.",
    benefit: "Keeps the routine simple while reducing disposable plastic.",
    details: {
      Size: "600 ml",
      Color: "Blue grey",
      Material: "Stainless steel",
      Stock: "26 units available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if unused.",
    featured: true,
  },
  {
    id: "organizer-pouch",
    name: "Travel Organizer Pouch",
    price: 130,
    category: "Lifestyle",
    badge: "Easy gift",
    image: "assets/organizer-pouch.jpg",
    summary: "A compact pouch for cables, skincare, small tools, or travel basics.",
    benefit: "Keeps small items together so bags stay calm and searchable.",
    details: {
      Size: "24 x 16 cm",
      Color: "Olive",
      Material: "Canvas blend",
      Stock: "22 units available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if unused.",
    featured: false,
  },
  {
    id: "care-bottle",
    name: "Gentle Care Bottle",
    price: 120,
    category: "Care",
    badge: "New",
    image: "assets/care-bottle.jpg",
    summary: "A simple daily care bottle with a clean shelf-ready profile.",
    benefit: "A practical everyday refill for a tidy bathroom routine.",
    details: {
      Size: "300 ml",
      Color: "Cream and green",
      Material: "Bottle with pump cap",
      Stock: "30 units available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if unopened.",
    featured: false,
  },
  {
    id: "gift-box",
    name: "First Order Gift Box",
    price: 220,
    category: "Bundles",
    badge: "Bundle",
    image: "assets/gift-box.jpg",
    summary: "A ready-to-send box with small essentials for launch week gifting.",
    benefit: "A simple bundle for customers who want a complete first order.",
    details: {
      Size: "3 curated items",
      Color: "Assorted",
      Material: "Mixed everyday essentials",
      Stock: "14 boxes available",
    },
    delivery: "1-2 days in city, 2-5 days national",
    returns: "Returns accepted within 7 days if all items are unused.",
    featured: false,
  },
];

const reviews = [
  {
    quote: "Fast delivery, clean packaging, and the product looked exactly like the photo.",
    name: "Yasmine",
  },
  {
    quote: "The WhatsApp support answered before I placed the order. That made it easy.",
    name: "Hamza",
  },
  {
    quote: "Simple checkout, clear price, and no surprise delivery fee at the end.",
    name: "Nadia",
  },
];

const app = document.querySelector("#app");
const cartDialog = document.querySelector("#cartDialog");
const cartItems = document.querySelector("#cartItems");
const cartSubtotal = document.querySelector("#cartSubtotal");
const cartCount = document.querySelector("#cartCount");
const toast = document.querySelector("#toast");
const nav = document.querySelector("#siteNav");
const menuToggle = document.querySelector(".menu-toggle");
const CART_KEY = "ecomures-cart";
const WHATSAPP_NUMBER = "212600000000";

let cart = readCart();
let activeCategory = "All";
let toastTimer;

function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  renderCart();
}

function formatMoney(value) {
  return `${value.toLocaleString("en-US")} MAD`;
}

function getProduct(id) {
  return products.find((product) => product.id === id);
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, quantity]) => ({ product: getProduct(id), quantity }))
    .filter((entry) => entry.product && entry.quantity > 0);
}

function getSubtotal() {
  return cartEntries().reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);
}

function getDeliveryFee() {
  const subtotal = getSubtotal();
  if (subtotal === 0 || subtotal >= 500) return 0;
  return 30;
}

function whatsappLink(message = "Hello Ecomures, I have a question about an order.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function addToCart(id, quantity = 1) {
  const product = getProduct(id);
  if (!product) return;
  cart[id] = (cart[id] || 0) + quantity;
  saveCart();
  showToast(`${product.name} added to cart`);
}

function removeFromCart(id) {
  delete cart[id];
  saveCart();
}

function updateQuantity(id, quantity) {
  if (quantity <= 0) {
    removeFromCart(id);
    return;
  }
  cart[id] = quantity;
  saveCart();
}

function productCard(product) {
  return `
    <article class="product-card">
      <a href="#product/${product.id}" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.name}">
      </a>
      <div class="product-card-body">
        <span class="badge">${product.badge}</span>
        <div class="product-card-top">
          <h3>${product.name}</h3>
          <span class="price">${formatMoney(product.price)}</span>
        </div>
        <p>${product.summary}</p>
        <div class="product-actions">
          <button class="mini-button primary" type="button" data-add="${product.id}">Add to cart</button>
          <a class="mini-button" href="#product/${product.id}">Details</a>
        </div>
      </div>
    </article>
  `;
}

function productGrid(items) {
  if (!items.length) {
    return `<div class="empty-state">No products match this filter.</div>`;
  }
  return `<div class="product-grid">${items.map(productCard).join("")}</div>`;
}

function renderHome() {
  const featured = products.filter((product) => product.featured);
  app.innerHTML = `
    <div class="page">
      <section class="hero">
        <div class="hero-grid">
          <div>
            <p class="eyebrow">Fast local launch store</p>
            <h1>Quality everyday essentials delivered to your door.</h1>
            <p>Start with clear products, honest delivery, simple payment options, and support that answers quickly.</p>
            <div class="hero-actions">
              <a class="button primary" href="#shop">Shop now</a>
              <a class="button secondary" href="${whatsappLink()}" target="_blank" rel="noreferrer">WhatsApp us</a>
            </div>
          </div>
          <div class="hero-media">
            <img src="assets/hero-ecomures.png" alt="Curated everyday products arranged for delivery">
          </div>
        </div>
      </section>

      <div class="trust-strip">
        <div class="trust-item">
          <span class="trust-dot"></span>
          <div><strong>Fast delivery</strong><span>1-2 days in city</span></div>
        </div>
        <div class="trust-item">
          <span class="trust-dot"></span>
          <div><strong>Secure payment</strong><span>Card, PayPal, or cash</span></div>
        </div>
        <div class="trust-item">
          <span class="trust-dot"></span>
          <div><strong>Quality guarantee</strong><span>Clear return rules</span></div>
        </div>
      </div>

      <section class="section">
        <div class="section-inner">
          <div class="grid-head">
            <div>
              <p class="eyebrow">Best-selling products</p>
              <h2 class="section-title">A focused first catalog.</h2>
              <p class="section-copy">The launch plan recommends 5-20 products. This prototype starts with six easy-to-explain products.</p>
            </div>
            <a class="button secondary" href="#shop">View all</a>
          </div>
          ${productGrid(featured)}
        </div>
      </section>

      <section class="section alt">
        <div class="section-inner">
          <p class="eyebrow">Why buy from us</p>
          <h2 class="section-title">Clear prices, quick support, and careful delivery.</h2>
          <div class="value-grid">
            <article class="value-card">
              <h3>Real product focus</h3>
              <p>Every product page includes price, details, delivery time, and return rules.</p>
            </article>
            <article class="value-card">
              <h3>Payment choice</h3>
              <p>Customers can choose card, PayPal, cash on delivery, or bank transfer.</p>
            </article>
            <article class="value-card">
              <h3>WhatsApp support</h3>
              <p>Questions go directly to the sales channel customers already trust.</p>
            </article>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-inner">
          <p class="eyebrow">Customer reviews</p>
          <h2 class="section-title">Trust signals for the first 20 orders.</h2>
          <div class="reviews-grid">
            ${reviews
              .map(
                (review) => `
                  <article class="review-card">
                    <p>"${review.quote}"</p>
                    <strong>${review.name}</strong>
                  </article>
                `,
              )
              .join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderShop() {
  const categories = ["All", ...new Set(products.map((product) => product.category))];
  const visible =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner">
          <p class="eyebrow">Shop</p>
          <h1 class="section-title">Browse the launch catalog.</h1>
          <div class="shop-toolbar">
            <p class="section-copy">Focused products, clear delivery, and simple returns.</p>
            <div class="filter-group" aria-label="Product category filters">
              ${categories
                .map(
                  (category) => `
                    <button class="filter-button ${category === activeCategory ? "is-active" : ""}" type="button" data-filter="${category}">
                      ${category}
                    </button>
                  `,
                )
                .join("")}
            </div>
          </div>
          ${productGrid(visible)}
        </div>
      </section>
    </div>
  `;
}

function renderProductDetail(id) {
  const product = getProduct(id);
  if (!product) {
    renderNotFound();
    return;
  }

  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner product-detail">
          <div class="product-gallery">
            <img src="${product.image}" alt="${product.name}">
          </div>
          <div class="product-summary">
            <p class="eyebrow">${product.category}</p>
            <h1>${product.name}</h1>
            <span class="price">${formatMoney(product.price)}</span>
            <p class="section-copy">${product.benefit}</p>
            <ul class="detail-list">
              ${Object.entries(product.details)
                .map(([label, value]) => `<li><span>${label}</span><strong>${value}</strong></li>`)
                .join("")}
              <li><span>Delivery</span><strong>${product.delivery}</strong></li>
              <li><span>Returns</span><strong>${product.returns}</strong></li>
            </ul>
            <div class="quantity-row">
              <div class="quantity-control" aria-label="Quantity">
                <button type="button" data-qty-dec aria-label="Decrease quantity">-</button>
                <input id="productQty" inputmode="numeric" value="1" aria-label="Quantity">
                <button type="button" data-qty-inc aria-label="Increase quantity">+</button>
              </div>
              <button class="button primary" type="button" data-add-detail="${product.id}">Add to cart</button>
              <a class="button secondary" href="${whatsappLink(`Hello Ecomures, I have a question about ${product.name}.`)}" target="_blank" rel="noreferrer">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">About us</p>
          <h1 class="section-title">A simple store built around trust before scale.</h1>
          <p class="section-copy">Ecomures is set up as a first-version ecommerce store: a small product range, clear policies, fast support, and a launch goal of the first 20-50 orders.</p>
          <div class="about-grid">
            <div class="about-panel">
              <h2>What guides the store</h2>
              <p>Start focused, test real demand, improve from customer behavior, and spend first on product quality, photos, delivery, and ads.</p>
            </div>
            <div class="value-grid">
              <article class="value-card">
                <h3>Small catalog</h3>
                <p>Six sample products, ready to replace with the real 5-20 launch items.</p>
              </article>
              <article class="value-card">
                <h3>Clear support</h3>
                <p>WhatsApp, email, phone, and a contact form are available.</p>
              </article>
              <article class="value-card">
                <h3>Launch offer</h3>
                <p>Free delivery above 500 MAD and a focused first-order bundle.</p>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderContact() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">Contact</p>
          <h1 class="section-title">Questions before ordering are welcome.</h1>
          <p class="section-copy">Customers can ask about delivery price, product details, returns, and payment before checkout.</p>
          <div class="contact-grid">
            <article class="contact-card">
              <h2>Store support</h2>
              <ul class="contact-list">
                <li><strong>WhatsApp:</strong> +212 600 000 000</li>
                <li><strong>Email:</strong> hello@ecomures.com</li>
                <li><strong>Phone:</strong> +212 600 000 000</li>
              </ul>
              <div class="hero-actions">
                <a class="button primary" href="${whatsappLink()}" target="_blank" rel="noreferrer">WhatsApp us</a>
                <a class="button secondary" href="mailto:hello@ecomures.com">Send email</a>
              </div>
            </article>
            <article class="contact-card">
              <form class="form-grid" data-contact-form>
                <div class="field">
                  <label for="contactName">Name</label>
                  <input id="contactName" name="name" autocomplete="name" required>
                </div>
                <div class="field">
                  <label for="contactEmail">Email</label>
                  <input id="contactEmail" name="email" type="email" autocomplete="email" required>
                </div>
                <div class="field">
                  <label for="contactMessage">Message</label>
                  <textarea id="contactMessage" name="message" required></textarea>
                </div>
                <button class="button dark" type="submit">Send message</button>
              </form>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderShipping() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">Shipping policy</p>
          <h1 class="section-title">Clear delivery times and costs.</h1>
          <p class="section-copy">Delivery is designed for a first launch: simple, predictable, and easy to explain before checkout.</p>
          <div class="policy-grid">
            <article class="policy-card">
              <h3>Where we deliver</h3>
              <p>City delivery first, with national delivery available for eligible products.</p>
            </article>
            <article class="policy-card">
              <h3>Delivery time</h3>
              <p>1-2 days in city and 2-5 days for national orders.</p>
            </article>
            <article class="policy-card">
              <h3>Delivery cost</h3>
              <p>Free delivery above 500 MAD. Orders below 500 MAD have a 30 MAD delivery fee.</p>
            </article>
            <article class="policy-card">
              <h3>Delivery partner</h3>
              <p>Local courier or national courier depending on destination and item size.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderReturns() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">Return policy</p>
          <h1 class="section-title">Simple returns for unused products.</h1>
          <p class="section-copy">Clear return rules reduce fear before purchase and make support easier after delivery.</p>
          <div class="policy-grid">
            <article class="policy-card">
              <h3>Return period</h3>
              <p>Customers can request a return within 7 days of delivery.</p>
            </article>
            <article class="policy-card">
              <h3>Product condition</h3>
              <p>Products must be unused, undamaged, and in original packaging.</p>
            </article>
            <article class="policy-card">
              <h3>Refund method</h3>
              <p>Refunds are processed through the original payment method when possible.</p>
            </article>
            <article class="policy-card">
              <h3>Support channel</h3>
              <p>Return questions can be handled by WhatsApp or email before a parcel is sent back.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderPrivacy() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">Privacy policy</p>
          <h1 class="section-title">Customer data is used only to process and support orders.</h1>
          <div class="policy-grid">
            <article class="policy-card">
              <h3>Data collected</h3>
              <p>Name, phone, email, delivery address, order details, and support messages.</p>
            </article>
            <article class="policy-card">
              <h3>Why it is used</h3>
              <p>Order confirmation, delivery, payment support, returns, and customer service.</p>
            </article>
            <article class="policy-card">
              <h3>Marketing</h3>
              <p>Customers receive marketing messages only after they show interest or opt in.</p>
            </article>
            <article class="policy-card">
              <h3>Retention</h3>
              <p>Order records are kept only as long as needed for business, legal, and support reasons.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCheckout() {
  const entries = cartEntries();
  const subtotal = getSubtotal();
  const delivery = getDeliveryFee();
  const total = subtotal + delivery;

  if (!entries.length) {
    app.innerHTML = `
      <div class="page">
        <section class="section">
          <div class="section-inner content-page">
            <p class="eyebrow">Checkout</p>
            <h1 class="section-title">Your cart is empty.</h1>
            <div class="empty-state">
              Add a product before checkout.
              <a class="button primary" href="#shop">Shop products</a>
            </div>
          </div>
        </section>
      </div>
    `;
    return;
  }

  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner">
          <p class="eyebrow">Checkout</p>
          <h1 class="section-title">Complete your order.</h1>
          <div class="checkout-grid">
            <form class="checkout-card form-grid" data-checkout-form>
              <div class="field">
                <label for="fullName">Full name</label>
                <input id="fullName" name="fullName" autocomplete="name" required>
              </div>
              <div class="field">
                <label for="phone">Phone</label>
                <input id="phone" name="phone" autocomplete="tel" required>
              </div>
              <div class="field">
                <label for="city">City</label>
                <input id="city" name="city" autocomplete="address-level2" required>
              </div>
              <div class="field">
                <label for="address">Delivery address</label>
                <textarea id="address" name="address" autocomplete="street-address" required></textarea>
              </div>
              <div class="field">
                <span class="option-label">Payment method</span>
                <div class="payment-options">
                  <label class="payment-option">
                    <input type="radio" name="payment" value="card" required>
                    <strong>Card payment</strong>
                    <span>Professional and convenient.</span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="paypal">
                    <strong>PayPal</strong>
                    <span>Useful when available.</span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="cash">
                    <strong>Cash on delivery</strong>
                    <span>Good for first-time trust.</span>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="bank">
                    <strong>Bank transfer</strong>
                    <span>Simple backup option.</span>
                  </label>
                </div>
              </div>
              <button class="button primary full" type="submit">Place test order</button>
            </form>

            <aside class="checkout-card">
              <h2>Order summary</h2>
              <ul class="summary-list">
                ${entries
                  .map(
                    ({ product, quantity }) => `
                      <li class="summary-line">
                        <span>${quantity} x ${product.name}</span>
                        <strong>${formatMoney(product.price * quantity)}</strong>
                      </li>
                    `,
                  )
                  .join("")}
              </ul>
              <div class="summary-line"><span>Subtotal</span><strong>${formatMoney(subtotal)}</strong></div>
              <div class="summary-line"><span>Delivery</span><strong>${delivery ? formatMoney(delivery) : "Free"}</strong></div>
              <div class="summary-total"><span>Total</span><span>${formatMoney(total)}</span></div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderNotFound() {
  app.innerHTML = `
    <div class="page">
      <section class="section">
        <div class="section-inner content-page">
          <p class="eyebrow">Not found</p>
          <h1 class="section-title">That page is not available.</h1>
          <a class="button primary" href="#home">Go home</a>
        </div>
      </section>
    </div>
  `;
}

function renderRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "home";
  const [route, id] = hash.split("/");

  if (nav.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  switch (route) {
    case "home":
      renderHome();
      break;
    case "shop":
      renderShop();
      break;
    case "product":
      renderProductDetail(id);
      break;
    case "about":
      renderAbout();
      break;
    case "contact":
      renderContact();
      break;
    case "shipping":
      renderShipping();
      break;
    case "returns":
      renderReturns();
      break;
    case "privacy":
      renderPrivacy();
      break;
    case "checkout":
      renderCheckout();
      break;
    default:
      renderNotFound();
  }

  window.scrollTo({ top: 0, behavior: "auto" });
}

function renderCart() {
  const entries = cartEntries();
  const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const subtotal = getSubtotal();
  cartCount.textContent = itemCount;
  cartSubtotal.textContent = formatMoney(subtotal);

  if (!entries.length) {
    cartItems.innerHTML = `
      <div class="empty-state">
        Your cart is empty.
        <a class="button primary" href="#shop" data-close-cart>Shop products</a>
      </div>
    `;
    return;
  }

  cartItems.innerHTML = entries
    .map(
      ({ product, quantity }) => `
        <div class="cart-row">
          <img src="${product.image}" alt="${product.name}">
          <div>
            <h3>${product.name}</h3>
            <p>${quantity} x ${formatMoney(product.price)}</p>
          </div>
          <button type="button" data-remove="${product.id}" aria-label="Remove ${product.name}">X</button>
        </div>
      `,
    )
    .join("");
}

function openCart() {
  renderCart();
  if (typeof cartDialog.showModal === "function") {
    cartDialog.showModal();
  } else {
    cartDialog.setAttribute("open", "");
  }
}

function closeCart() {
  if (cartDialog.open) cartDialog.close();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a");
  if (!target) return;

  if (target.matches("[data-open-cart]")) {
    openCart();
    return;
  }

  if (target.matches("[data-close-cart]")) {
    closeCart();
    return;
  }

  if (target.matches("[data-add]")) {
    addToCart(target.dataset.add, 1);
    return;
  }

  if (target.matches("[data-add-detail]")) {
    const quantityInput = document.querySelector("#productQty");
    const quantity = Math.max(1, Number.parseInt(quantityInput?.value || "1", 10) || 1);
    addToCart(target.dataset.addDetail, quantity);
    return;
  }

  if (target.matches("[data-remove]")) {
    removeFromCart(target.dataset.remove);
    return;
  }

  if (target.matches("[data-filter]")) {
    activeCategory = target.dataset.filter;
    renderShop();
    return;
  }

  if (target.matches("[data-qty-dec], [data-qty-inc]")) {
    const input = document.querySelector("#productQty");
    const current = Number.parseInt(input.value || "1", 10) || 1;
    const next = target.matches("[data-qty-inc]") ? current + 1 : Math.max(1, current - 1);
    input.value = String(next);
    return;
  }

  if (target.matches(".menu-toggle")) {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }
});

cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) closeCart();
});

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (form.matches("[data-contact-form]")) {
    event.preventDefault();
    form.reset();
    showToast("Message received. Replace this with your live form service before launch.");
  }

  if (form.matches("[data-checkout-form]")) {
    event.preventDefault();
    cart = {};
    saveCart();
    form.reset();
    window.location.hash = "home";
    showToast("Test order completed. Connect real payments before launch.");
  }
});

window.addEventListener("hashchange", renderRoute);
renderCart();
renderRoute();
