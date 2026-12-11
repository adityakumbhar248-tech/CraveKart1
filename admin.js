
const defaultFoods = [
  { id: 1, name: "Cheese Burger", price: 120, category: "Burger", image: "" },
  { id: 2, name: "Margherita Pizza", price: 250, category: "Pizza", image: "" },
  { id: 3, name: "French Fries", price: 90, category: "Snacks", image: "" }
];

let foods = JSON.parse(localStorage.getItem("cravekartFoods")) || defaultFoods;

function saveFoods() {
  localStorage.setItem("cravekartFoods", JSON.stringify(foods));
}

function displayFoods() {
  const foodList = document.getElementById("foodList");
  document.getElementById("totalItems").textContent = foods.length;

  foodList.innerHTML = "";

  foods.forEach(food => {
    const card = document.createElement("div");
    card.className = "food-card";

    const image = document.createElement("img");
    image.alt = food.name;
    image.src = food.image || "https://placehold.co/300x180?text=Food";
    card.appendChild(image);

    const title = document.createElement("h3");
    title.textContent = food.name;
    card.appendChild(title);

    const category = document.createElement("p");
    category.textContent = food.category;
    card.appendChild(category);

    const price = document.createElement("p");
    price.textContent = "₹" + food.price;
    card.appendChild(price);

    const editButton = document.createElement("button");
    editButton.textContent = "Edit Price";
    editButton.onclick = () => editPrice(food.id);
    card.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = () => deleteFood(food.id);
    card.appendChild(deleteButton);

    foodList.appendChild(card);
  });
}

document.getElementById("foodForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const newFood = {
    id: Date.now(),
    name: document.getElementById("foodName").value.trim(),
    price: Number(document.getElementById("foodPrice").value),
    category: document.getElementById("foodCategory").value.trim(),
    image: document.getElementById("foodImage").value.trim()
  };

  if (!newFood.name || !newFood.category || newFood.price <= 0) {
    alert("Please enter valid food details.");
    return;
  }

  foods.push(newFood);
  saveFoods();
  displayFoods();
  this.reset();
});

function editPrice(id) {
  const food = foods.find(item => item.id === id);
  const newPrice = prompt("Enter new price:", food.price);

  if (newPrice === null) return;

  const price = Number(newPrice);

  if (!Number.isFinite(price) || price <= 0) {
    alert("Enter a valid price.");
    return;
  }

  food.price = price;
  saveFoods();
  displayFoods();
}

function deleteFood(id) {
  if (!confirm("Delete this food item?")) return;

  foods = foods.filter(item => item.id !== id);
  saveFoods();
  displayFoods();
}

saveFoods();
displayFoods();
