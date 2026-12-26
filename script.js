const products = [
  {id:1,name:"Classic Linen Shirt",category:"Clothing",price:1850,tag:"POPULAR",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Everyday Sneakers",category:"Shoes",price:3200,tag:"NEW",image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Minimal Shoulder Bag",category:"Bags",price:2450,tag:"",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Classic Wrist Watch",category:"Accessories",price:2750,tag:"",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Casual Denim Jacket",category:"Clothing",price:3900,tag:"TRENDING",image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Leather Wallet",category:"Accessories",price:950,tag:"",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Streetwear Trainers",category:"Shoes",price:3600,tag:"",image:"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Everyday Tote Bag",category:"Bags",price:1450,tag:"",image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80"}
];

let selectedCategory = "All";
let cart = [];
let searchTerm = "";

const grid = document.getElementById("productGrid");
const money = amount => "ETB " + amount.toLocaleString("en-US");

function renderProducts() {
  let shown = products.filter(product =>
    (selectedCategory === "All" || product.category === selectedCategory) &&
    (product.name.toLowerCase().includes(searchTerm) || product.category.toLowerCase().includes(searchTerm))
  );
  const sort = document.getElementById("sortSelect").value;
  if (sort === "low") shown.sort((a,b) => a.price-b.price);
  if (sort === "high") shown.sort((a,b) => b.price-a.price);

  grid.innerHTML = shown.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/600x700/f2f0e9/244c3b?text=Product+photo'">
        ${product.tag ? `<span class="tag">${product.tag}</span>` : ""}
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="price">${money(product.price)}</span>
          <button class="add-button" data-add="${product.id}">＋ Add</button>
        </div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").hidden = shown.length !== 0;
  document.getElementById("resultLine").textContent = `Showing ${shown.length} product${shown.length === 1 ? "" : "s"}`;
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) existing.quantity++;
  else cart.push({...products.find(product => product.id === id), quantity:1});
  renderCart();
}
function renderCart() {
  const count = cart.reduce((sum,item) => sum + item.quantity,0);
  const total = cart.reduce((sum,item) => sum + item.price*item.quantity,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("cartItems").innerHTML = cart.length ? cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="">
      <div><h4>${item.name} × ${item.quantity}</h4><p>${money(item.price*item.quantity)}</p></div>
      <button class="remove-button" data-remove="${item.id}">Remove</button>
    </div>`).join("") : '<p class="cart-empty">Your cart is empty.</p>';
}
function openCart() {
  document.getElementById("cartPanel").classList.add("open");
  document.getElementById("cartPanel").setAttribute("aria-hidden","false");
  document.getElementById("overlay").classList.add("show");
}
function closeCart() {
  document.getElementById("cartPanel").classList.remove("open");
  document.getElementById("cartPanel").setAttribute("aria-hidden","true");
  document.getElementById("overlay").classList.remove("show");
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (button) {
    cart = cart.filter(item => item.id !== Number(button.dataset.remove));
    renderCart();
  }
});
document.querySelectorAll(".category").forEach(button => button.addEventListener("click", () => {
  document.querySelector(".category.active").classList.remove("active");
  button.classList.add("active");
  selectedCategory = button.dataset.category;
  renderProducts();
}));
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  searchTerm = document.getElementById("searchInput").value.trim().toLowerCase();
  renderProducts();
});
document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!cart.length) alert("Your cart is empty.");
  else alert("This is a demo shop. Connect a secure payment provider and delivery service to accept real orders.");
});

renderProducts();
renderCart();
