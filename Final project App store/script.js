/* =========================
GLOBAL VARIABLES
========================= */

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filteredProducts = [];
let tempQty = 1;


/* =========================
PAGE LOAD
========================= */

document.addEventListener("DOMContentLoaded", () => {

  if (typeof products !== "undefined") {
    filteredProducts = [...products];

    showCategories();
    showProducts();
    showProductPage();
    showCart();
    updateCartCount();
  }

});


/* =========================
CATEGORY MENU
========================= */

function showCategories() {

  const box = document.getElementById("categories");
  if (!box) return;

  const cats = [...new Set(products.map(p => p.category))];

  box.innerHTML = "";

  const all = document.createElement("div");
  all.className = "category";
  all.innerText = "All";

  all.onclick = () => {
    filteredProducts = [...products];
    showProducts();
  };

  box.appendChild(all);

  cats.forEach(cat => {

    const div = document.createElement("div");
    div.className = "category";
    div.innerText = cat;

    div.onclick = () => {
      filteredProducts = products.filter(p => p.category === cat);
      showProducts();
    };

    box.appendChild(div);

  });

}


/* =========================
SHOW PRODUCTS
========================= */

function showProducts() {

  const container = document.getElementById("products");
  if (!container) return;

  container.innerHTML = "";

  filteredProducts.forEach(p => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <a href="product.html?id=${p.id}" class="product-link">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="price">฿${p.price}</p>
      </a>
    `;

    container.appendChild(card);

  });

}


/* =========================
PRODUCT PAGE
========================= */

function showProductPage() {

  const box = document.getElementById("product-detail");
  if (!box) return;

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id"));

  const product = products.find(p => p.id === id);
  if (!product) return;

  tempQty = 1;

  box.innerHTML = `
    <img src="${product.image}" class="product-img">

    <h1>${product.name}</h1>

    <h2 class="price">฿${product.price}</h2>

    <div class="qty">
      <button onclick="changeTempQty(-1)">-</button>
      <span id="temp-qty">1</span>
      <button onclick="changeTempQty(1)">+</button>
    </div>

    <button class="add-cart" onclick="addToCart(${product.id})">
      Add to Cart
    </button>
  `;

}


/* =========================
TEMP QTY
========================= */

function changeTempQty(val) {

  tempQty += val;

  if (tempQty < 1) {
    tempQty = 1;
  }

  const el = document.getElementById("temp-qty");

  if (el) {
    el.innerText = tempQty;
  }

}


/* =========================
ADD TO CART
========================= */

function addToCart(id) {

  const product = products.find(p => p.id === id);
  if (!product) return;

  let item = cart.find(i => i.id === id);

  if (!item) {
    item = { ...product, qty: 0 };
    cart.push(item);
  }

  item.qty += tempQty;

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert("Added to cart");

}


/* =========================
CART PAGE
========================= */

function showCart() {

  const box = document.getElementById("cart");
  if (!box) return;

  let total = 0;

  box.innerHTML = "";

  cart.forEach(item => {

    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${item.name}</h3>
      <p>฿${item.price}</p>

      <div class="qty">
        <button onclick="changeQty(${item.id}, -1)">-</button>
        <span>${item.qty}</span>
        <button onclick="changeQty(${item.id}, 1)">+</button>
      </div>
    `;

    box.appendChild(div);

  });

  const totalBox = document.getElementById("total");

  if (totalBox) {
    totalBox.innerText = total;
  }

}


/* =========================
CHANGE QTY
========================= */

function changeQty(id, val) {

  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += val;

  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  showCart();
  updateCartCount();

}


/* =========================
SEARCH
========================= */

function searchProducts() {

  const input = document.getElementById("search");
  if (!input) return;

  const key = input.value.toLowerCase();

  filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(key)
  );

  showProducts();

}


/* =========================
CART COUNTER
========================= */

function updateCartCount() {

  let count = 0;

  cart.forEach(item => {
    count += item.qty;
  });

  const el = document.getElementById("cart-count");

  if (el) {
    el.innerText = count;
  }

}