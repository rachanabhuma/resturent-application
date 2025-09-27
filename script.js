let cart = [];
let totalPrice = 0;

function addToCart(restaurant, dish, price) {
    cart.push({ restaurant, dish, price });
    totalPrice += price;
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = ${item.dish} from ${item.restaurant} - $${item.price};
        cartItems.appendChild(li);
    });
    totalPriceElement.textContent = Total: $${totalPrice};
}