const $ = (id) => document.getElementById(id);
let cart = JSON.parse(localStorage.getItem("cart")) || {};

function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
  $("count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}

function change(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  save();
  showCart();
}

function showProducts() {
  if (!$("products")) return;
  const text = $("search").value.toLowerCase();
  const cat = $("category").value;
  $("products").innerHTML = products
    .filter(p => p.name.toLowerCase().includes(text) && (cat === "all" || p.category === cat))
    .map(p => `
      <div class="card">
        <div class="icon">${p.icon}</div>
        <h3>${p.name}</h3>
        <p>${p.price} JOD</p>
        <button onclick="change(${p.id}, 1)">Add to cart</button>
      </div>`)
    .join("") || "<p>No products found.</p>";
}

function showCart() {
  if (!$("cart")) return;
  let total = 0;
  $("cart").innerHTML = Object.entries(cart).map(([id, qty]) => {
    const p = products.find(x => x.id === Number(id));
    if (!p) return "";
    total += p.price * qty;
    return `
      <div class="row">
        <span>${p.icon} ${p.name}</span>
        <span>
          <button onclick="change(${p.id}, -1)">-</button>
          ${qty}
          <button onclick="change(${p.id}, 1)">+</button>
        </span>
        <strong>${p.price * qty} JOD</strong>
      </div>`;
  }).join("") || "<p>Your cart is empty.</p>";
  $("total").textContent = total;
}

if ($("search")) {
  $("search").addEventListener("input", showProducts);
  $("category").addEventListener("change", showProducts);
}

if ($("checkout")) {
  $("checkout").addEventListener("click", () => {
    if (!Object.keys(cart).length) return alert("Your cart is empty.");
    cart = {};
    save();
    showCart();
    alert("Demo order placed. Thank you!");
  });
}

if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
$("theme").addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
});

save();
showProducts();
showCart();