
const products = [
    { id: 1, name: "Wireless Headphones", price: 999, emoji: "🎧" },
    { id: 2, name: "Smart Watch", price: 1499, emoji: "⌚" },
    { id: 3, name: "Shoes", price: 799, emoji: "👟" },
    { id: 4, name: "Backpack", price: 599, emoji: "🎒" }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product">
            <div style="font-size:50px">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const total = document.getElementById("total");

    cartItems.innerHTML = cart.map((item, index) => `
        <p>
            ${item.name} - ₹${item.price}
            <button onclick="removeFromCart(${index})">
                Remove
            </button>
        </p>
    `).join("");

    const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

    total.innerText = `Total: ₹${totalPrice}`;
}

displayProducts();
