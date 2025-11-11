// script.js — логика: товары, корзина, модальные окна, оформление (без оплаты)
const products = [
  {
    id: "t1",
    title: "Футболка «Городской скетч»",
    desc: "Мягкая хлопковая футболка, принт — городской скетч.",
    price: 24.50,
    img: `data:image/svg+xml;utf8,
      <svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
        <rect width='100%' height='100%' fill='%23fff'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-size='22' fill='%230b86ff' font-family='Arial'>Городской</text>
      </svg>`
  },
  {
    id: "t2",
    title: "Футболка «Ретро волна»",
    desc: "Принт в ретро-стиле. Подходит под джинсы и кеды.",
    price: 26.00,
    img: `data:image/svg+xml;utf8,
      <svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
        <rect width='100%' height='100%' fill='%23fff'/>
        <circle cx='200' cy='120' r='60' fill='%23ff8a00'/>
        <text x='50%' y='64%' dominant-baseline='middle' text-anchor='middle' font-size='20' fill='%23333' font-family='Arial'>Ретро волна</text>
      </svg>`
  },
  {
    id: "t3",
    title: "Футболка «Минимал»",
    desc: "Чистый минималистичный принт. Унисекс.",
    price: 22.00,
    img: `data:image/svg+xml;utf8,
      <svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
        <rect width='100%' height='100%' fill='%23fff'/>
        <rect x='140' y='80' width='120' height='70' rx='10' fill='%230b86ff'/>
        <text x='50%' y='70%' dominant-baseline='middle' text-anchor='middle' font-size='18' fill='%23fff' font-family='Arial'>MINIMAL</text>
      </svg>`
  }
];

const cartKey = "printt_cart_v1";
let cart = JSON.parse(localStorage.getItem(cartKey) || "{}");

function saveCart(){
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount(){
  const count = Object.values(cart).reduce((s,p)=>s+p.qty,0);
  document.getElementById("cartCount").textContent = count;
}

function formatPrice(v){ return v.toFixed(2) + " €"; }

function renderProducts(){
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  products.forEach(p=>{
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
      <div class="product-image"><img src="${p.img}" alt="${p.title}" style="max-width:100%;max-height:100%;"></div>
      <div>
        <div class="product-title">${p.title}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-actions">
          <div class="price">${formatPrice(p.price)}</div>
          <button class="add-btn" data-id="${p.id}">Добавить</button>
        </div>
      </div>
    `;
    grid.appendChild(el);
  });

  grid.querySelectorAll(".add-btn").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const id = e.currentTarget.dataset.id;
      addToCart(id, 1);
    });
  });
}

function addToCart(id, qty=1){
  if(!cart[id]) cart[id] = { id, qty };
  else cart[id].qty += qty;
  saveCart();
  showTemporaryMessage("Товар добавлен в корзину");
}

function showTemporaryMessage(text){
  const msg = document.createElement("div");
  msg.textContent = text;
  msg.style.position = "fixed";
  msg.style.right = "20px";
  msg.style.bottom = "20px";
  msg.style.background = "#0b86ff";
  msg.style.color = "#fff";
  msg.style.padding = "10px 14px";
  msg.style.borderRadius = "10px";
  msg.style.boxShadow = "0 6px 18px rgba(11,134,255,0.2)";
  document.body.appendChild(msg);
  setTimeout(()=>msg.remove(),1600);
}

// ===== Cart UI =====
const cartModal = document.getElementById("cartModal");
const checkoutModal = document.getElementById("checkoutModal");

document.getElementById("cartBtn").addEventListener("click", ()=>openCart());
document.getElementById("closeCart").addEventListener("click", ()=>closeCart());
document.getElementById("closeCheckout").addEventListener("click", ()=>closeCheckout());
document.getElementById("checkoutBtn").addEventListener("click", ()=>openCheckout());
document.getElementById("closeSuccess").addEventListener("click", ()=>closeCheckout());

function openCart(){
  renderCartItems();
  cartModal.setAttribute("aria-hidden","false");
}
function closeCart(){
  cartModal.setAttribute("aria-hidden","true");
}
function openCheckout(){
  closeCart();
  renderCheckout();
  checkoutModal.setAttribute("aria-hidden","false");
}
function closeCheckout(){
  checkoutModal.setAttribute("aria-hidden","true");
  document.getElementById("orderSuccess").hidden = true;
  document.getElementById("checkoutForm").hidden = false;
}

// render cart items
function renderCartItems(){
  const container = document.getElementById("cartItems");
  container.innerHTML = "";
  const ids = Object.keys(cart);
  if(ids.length === 0){
    container.innerHTML = "<p class='small'>Корзина пуста</p>";
    document.getElementById("cartTotal").textContent = formatPrice(0);
    return;
  }
  let total = 0;
  ids.forEach(id=>{
    const item = cart[id];
    const p = products.find(x=>x.id===id);
    const div = document.createElement("div");
    div.className = "cart-item";
    const itemTotal = p.price * item.qty;
    total += itemTotal;
    div.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div style="flex:1">
        <div style="font-weight:700">${p.title}</div>
        <div class="small">${formatPrice(p.price)} x ${item.qty} = ${formatPrice(itemTotal)}</div>
      </div>
      <div class="qty-controls">
        <button class="qty-decrease" data-id="${id}">−</button>
        <span class="small">${item.qty}</span>
        <button class="qty-increase" data-id="${id}">+</button>
        <button class="remove-item" data-id="${id}" title="Удалить">✕</button>
      </div>
    `;
    container.appendChild(div);
  });
  document.getElementById("cartTotal").textContent = formatPrice(total);

  container.querySelectorAll(".qty-increase").forEach(b=>{
    b.addEventListener("click", e=>{
      const id = e.currentTarget.dataset.id;
      cart[id].qty++;
      saveCart();
      renderCartItems();
    });
  });
  container.querySelectorAll(".qty-decrease").forEach(b=>{
    b.addEventListener("click", e=>{
      const id = e.currentTarget.dataset.id;
      cart[id].qty = Math.max(1, cart[id].qty - 1);
      saveCart();
      renderCartItems();
    });
  });
  container.querySelectorAll(".remove-item").forEach(b=>{
    b.addEventListener("click", e=>{
      const id = e.currentTarget.dataset.id;
      delete cart[id];
      saveCart();
      renderCartItems();
    });
  });
}

// Checkout rendering
function renderCheckout(){
  const preview = document.getElementById("orderPreview");
  preview.innerHTML = "";
  let total = 0;
  Object.keys(cart).forEach(id=>{
    const item = cart[id];
    const p = products.find(x=>x.id===id);
    const div = document.createElement("div");
    const itemTotal = p.price * item.qty;
    total += itemTotal;
    div.textContent = `${p.title} — ${item.qty} × ${formatPrice(p.price)} = ${formatPrice(itemTotal)}`;
    preview.appendChild(div);
  });
  document.getElementById("orderTotal").textContent = formatPrice(total);
  document.getElementById("checkoutForm").reset();
}

// handle submit
document.getElementById("checkoutForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const email = document.getElementById("customerEmail").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  if(!name || !email || !address){
    alert("Пожалуйста, заполните все поля.");
    return;
  }
  // В реальном магазине тут интеграция с платежной системой.
  // Мы имитируем оформление — показываем успех и очищаем корзину.
  document.getElementById("checkoutForm").hidden = true;
  document.getElementById("orderSuccess").hidden = false;
  // очищаем корзину
  cart = {};
  saveCart();
});

// дата и инициализация
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
updateCartCount();