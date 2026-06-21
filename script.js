const products = [
  { id: 1, name: "Mobile", price: 12000 },
  { id: 2, name: "Laptop", price: 55000 },
  { id: 3, name: "Headphones", price: 1500 },
  { id: 4, name: "Shoes", price: 2000 },
  { id: 5, name: "Watch", price: 3000 }
];

let cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");

// Show products
function displayProducts() {
  productList.innerHTML = "";
  products.forEach(p => {
    productList.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

// Update cart
function updateCart() {
  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    cartItems.innerHTML += `<li>${item.name} - ₹${item.price}</li>`;
    sum += item.price;
  });

  total.innerText = "Total: ₹" + sum;
}

// Search filter
document.getElementById("search").addEventListener("input", function(e) {
  let value = e.target.value.toLowerCase();
  let filtered = products.filter(p => p.name.toLowerCase().includes(value));

  productList.innerHTML = "";
  filtered.forEach(p => {
    productList.innerHTML += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
});

displayProducts();