/* ---------- LANGUAGE DICTIONARY ---------- */
const DICT = {
  en: {
    nav_shop: "Shop",
    nav_about: "About",
    nav_contact: "Contacts",
    hero_title: "Premium T-Shirts & Hoodies",
    hero_subtitle: "High-quality fabrics. Limited drops.",
    hero_cta: "Shop Now",
    collection_title: "Collection",
    filter_category: "Category:",
    filter_all: "All",
    filter_tee: "T-Shirts",
    filter_hoodie: "Hoodies",
    filter_search: "Search:",
    about_title: "About Us",
    about_text: "Independent design studio. Premium printing.",
    contact_title: "Contacts",
    modal_size: "Size:",
    modal_qty: "Quantity:",
    modal_add: "Add to Cart",
    cart_title: "Cart",
    cart_total: "Total:",
    checkout_btn: "Checkout"
  },

  ru: {
    nav_shop: "Магазин",
    nav_about: "О нас",
    nav_contact: "Контакты",
    hero_title: "Премиальные футболки и худи",
    hero_subtitle: "Высокое качество. Ограниченные дизайны.",
    hero_cta: "Купить",
    collection_title: "Коллекция",
    filter_category: "Категория:",
    filter_all: "Все",
    filter_tee: "Футболки",
    filter_hoodie: "Худи",
    filter_search: "Поиск:",
    about_title: "О нас",
    about_text: "Независимая студия дизайна. Премиальная печать.",
    contact_title: "Контакты",
    modal_size: "Размер:",
    modal_qty: "Кол-во:",
    modal_add: "В корзину",
    cart_title: "Корзина",
    cart_total: "Итого:",
    checkout_btn: "Оформить"
  },

  sk: {
    nav_shop: "Obchod",
    nav_about: "O nás",
    nav_contact: "Kontakt",
    hero_title: "Prémiové tričká a mikiny",
    hero_subtitle: "Vysoká kvalita. Limitované dizajny.",
    hero_cta: "Nakupovať",
    collection_title: "Kolekcia",
    filter_category: "Kategória:",
    filter_all: "Všetko",
    filter_tee: "Tričká",
    filter_hoodie: "Mikiny",
    filter_search: "Hľadať:",
    about_title: "O nás",
    about_text: "Prémiová potlač. Limitované kolekcie.",
    contact_title: "Kontakt",
    modal_size: "Veľkosť:",
    modal_qty: "Počet:",
    modal_add: "Pridať do košíka",
    cart_title: "Košík",
    cart_total: "Suma:",
    checkout_btn: "Objednať"
  }
};

/* ---------- TRANSLATION ---------- */
function applyLang(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = DICT[lang][el.dataset.i18n];
  });
  renderProducts(PRODUCTS);
}

document.getElementById("lang-switcher").addEventListener("change", e => {
  applyLang(e.target.value);
});

/* ---------- PRODUCTS ---------- */
const PRODUCTS = [
  {
    id: "tee1",
    title: { en:"Hisoka Tee — Black", ru:"Футболка Хисока — Черная", sk:"Hisoka Tričko — Čierne" },
    desc: { 
      en:"Soft cotton, premium print.",
      ru:"Мягкий хлопок, премиальный принт.",
      sk:"Mäkká bavlna, kvalitná potlač."
    },
    img:"https://via.placeholder.com/800x800?text=Hisoka",
    price:1990,
    sizes:["S","M","L","XL"],
    category:"tee"
  },
  {
    id: "hood1",
    title: { en:"Shadow Hoodie — Charcoal", ru:"Худи Shadow — Угольный", sk:"Shadow Mikina — Tmavá" },
    desc: { 
      en:"Warm fleece inside.",
      ru:"Теплый флис внутри.",
      sk:"Teplý fleece vo vnútri."
    },
    img:"https://via.placeholder.com/800x800?text=Hoodie",
    price:3490,
    sizes:["S","M","L","XL"],
    category:"hoodie"
  }
];

const grid = document.getElementById("product-grid");

/* Render products */
function renderProducts(list) {
  const lang = document.getElementById("lang-switcher").value;
  grid.innerHTML = "";

  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.img}" />
      <h3>${p.title[lang]}</h3>
      <div class="meta">
        <p>${p.price} ₽</p>
        <button class="btn" data-id="${p.id}">View</button>
      </div>
    `;

    card.querySelector("button").onclick = () => openModal(p);
    grid.appendChild(card);
  });
}

renderProducts(PRODUCTS);


/* ---------- MODAL ---------- */
const modal = document.getElementById("product-modal");
const overlay = document.getElementById("overlay");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalPrice = document.getElementById("modal-price");
const modalImage = document.getElementById("modal-image");
const modalSize = document.getElementById("modal-size");
const modalQty = document.getElementById("modal-qty");

let currentProduct = null;

function openModal(p) {
  const lang = document.getElementById("lang-switcher").value;

  currentProduct = p;
  modalTitle.textContent = p.title[lang];
  modalDesc.textContent = p.desc[lang];
  modalPrice.textContent = p.price + " ₽";
  modalImage.src = p.img;
  modalSize.innerHTML = p.sizes.map(s => `<option>${s}</option>`).join("");

  modal.setAttribute("aria-hidden","false");
}

document.getElementById("modal-close").onclick = () => {
  modal.setAttribute("aria-hidden","true");
};


/* ---------- CART ---------- */
let CART = [];

function updateCart() {
  document.getElementById("cart-count").textContent =
    CART.reduce((s,i)=>s+i.qty,0);
}

function openCart() {
  document.getElementById("cart-drawer")
    .setAttribute("aria-hidden","false");
}

function closeCart() {
  document.getElementById("cart-drawer")
    .setAttribute("aria-hidden","true");
}

document.getElementById("close-cart").onclick = closeCart;

document.getElementById("add-to-cart").onclick = () => {
  CART.push({
    product: currentProduct,
    qty: Number(modalQty.value),
    size: modalSize.value
  });
  updateCart();
  modal.setAttribute("aria-hidden","true");
  openCart();
};

/* ---------- CHECKOUT ---------- */
document.getElementById("checkout-btn").onclick = () => {
  alert("Order placed (demo). Integrate payment here.");
};