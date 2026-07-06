let cart = [];
let total = 0;
function addToCart(productName, price) {

    cart.push({
        name: productName,
        price: price
    });
total += price;

document.getElementById("cart-total").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;

    alert(productName + " added to cart!");

    console.log(cart);
    localStorage.setItem("cart", JSON.stringify(cart));
}
function viewCart() {

    document.getElementById("cart-panel").classList.add("active");

    let cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        cartItems.innerHTML += `
<div class="cart-item">
    <span>${cart[i].name}</span>
    <span>₹${cart[i].price}</span>
    <button onclick="removeItem(${i})">❌</button>
</div>
`;

    }

    document.getElementById("panel-total").innerText = total;
}
function removeItem(index) {

    total -= cart[index].price;

    cart.splice(index, 1);

    document.getElementById("cart-total").innerText = total;
    document.getElementById("cart-count").innerText = cart.length;
    localStorage.setItem("cart", JSON.stringify(cart));
    viewCart();
}
function clearCart() {

    cart = [];
    total = 0;

    document.getElementById("cart-count").innerText = 0;
    document.getElementById("cart-total").innerText = 0;
    localStorage.setItem("cart", JSON.stringify(cart));
    viewCart();
}
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("🎉 Thank you for choosing RentEase!\n\nYour rental request has been placed successfully.");

    clearCart();

}
// Load saved cart when page opens
let savedCart = JSON.parse(localStorage.getItem("cart"));

if (savedCart) {

    cart = savedCart;

    total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price;
    }

    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("cart-total").innerText = total;
}
function closeCart() {
    document.getElementById("cart-panel").classList.remove("active");
}