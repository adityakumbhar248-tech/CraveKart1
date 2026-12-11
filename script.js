
const defaultFoods = [
  {id:1, name:"Classic Burger", category:"Burger", price:149, emoji:"🍔"},
  {id:2, name:"Cheese Pizza", category:"Pizza", price:249, emoji:"🍕"},
  {id:3, name:"Veg Biryani", category:"Indian", price:179, emoji:"🍛"},
  {id:4, name:"Chocolate Cake", category:"Dessert", price:99, emoji:"🍰"},
  {id:5, name:"French Fries", category:"Burger", price:89, emoji:"🍟"},
  {id:6, name:"Margherita Pizza", category:"Pizza", price:199, emoji:"🍕"},
  {id:7, name:"Paneer Tikka", category:"Indian", price:159, emoji:"🥘"},
  {id:8, name:"Ice Cream", category:"Dessert", price:79, emoji:"🍨"}
];

let foods = JSON.parse(localStorage.getItem("cravekartFoods")) || defaultFoods;

function getEmoji(food) {
  if (food.emoji) return food.emoji;

  const category = food.category.toLowerCase();

  if (category.includes("burger")) return "🍔";
  if (category.includes("pizza")) return "🍕";
  if (category.includes("indian")) return "🍛";
  if (category.includes("dessert")) return "🍰";
  if (category.includes("snack")) return "🍟";

  return "🍽️";
}

let cart = [];
let category = "All";

function renderFoods() {
  const search = document.getElementById("search").value.toLowerCase();

  const result = foods.filter(food =>
    (category === "All" || food.category === category) &&
    food.name.toLowerCase().includes(search)
  );

  document.getElementById("foodList").innerHTML =
    result.length ? result.map(food => `
      <div class="food-card">
        <div class="emoji">${getEmoji(food)}</div>
        <h3>${food.name}</h3>
        <p>${food.category}</p>
        <strong>₹${food.price}</strong>
        <button onclick="addToCart(${food.id})">Add to Cart</button>
      </div>
    `).join("") : "<p>No food found!</p>";
}

function filterFood(value) {
  category = value;
  renderFoods();
}

function addToCart(id) {
  const item = cart.find(food => food.id === id);

  if (item) {
    item.qty++;
  } else {
    const food = foods.find(food => food.id === id);
    if (!food) return;
    cart.push({...food, emoji: getEmoji(food), qty: 1});
  }

  renderCart();
}

function renderCart() {
  let count = 0;
  let total = 0;

  const cartHTML = cart.map(item => {
    count += item.qty;
    total += item.price * item.qty;

    return `
      <div class="cart-row">
        <span>${getEmoji(item)} ${item.name}</span>
        <span>
          <button onclick="changeQty(${item.id}, -1)">−</button>
          ${item.qty}
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </span>
        <strong>₹${item.price * item.qty}</strong>
      </div>
    `;
  }).join("");

  document.getElementById("count").textContent = count;
  document.getElementById("cartItems").innerHTML =
    cart.length ? cartHTML : "Your cart is empty.";

  document.getElementById("total").textContent =
    "Total: ₹" + total;
}

function changeQty(id, amount) {
  const item = cart.find(food => food.id === id);
  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(food => food.id !== id);
  }

  renderCart();
}

function showCart() {
  document.getElementById("cart").scrollIntoView({
    behavior: "smooth"
  });
}

function checkout() {
  if (cart.length === 0) {
    alert("Please add food to your cart first!");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty, 0
  );

  alert("Your demo order is confirmed! Total: ₹" + total);

  cart = [];
  renderCart();
}

document.getElementById("search").addEventListener(
  "input", renderFoods
);

renderFoods();
renderCart();
