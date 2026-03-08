let cart = [];

function addToCartWithSize(btn, name, price) {
    const size = btn.parentElement.querySelector(".size-select").value;

    if (!size) {
        alert("Please select a size");
        return;
    }

    cart.push({ name, price, size });
    updateCart();
}

function buyNowWithSize(btn, name, price) {
    const size = btn.parentElement.querySelector(".size-select").value;

    if (!size) {
        alert("Please select a size");
        return;
    }

    cart = [{ name, price, size }];
    updateCart();
    showCheckout();
}

function updateCart() {
    document.getElementById("cart-count").innerText = cart.length;

    let list = document.getElementById("cart-items");
    let total = 0;
    list.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.name} | Size: ${item.size} | ₹${item.price}`;
        list.appendChild(li);
        total += item.price;
    });

    document.getElementById("total").innerText = total;
}
function showCheckout() {
    document.getElementById("checkout").style.display = "block";
    updateOrderSummary();
}

function closeCheckout() {
    document.getElementById("checkout").style.display = "none";
}

function updateOrderSummary() {
    const summary = document.getElementById("order-summary");
    const totalEl = document.getElementById("order-total");
    summary.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.name} | Size: ${item.size} | ₹${item.price}`;
        summary.appendChild(li);
        total += item.price;
    });

    totalEl.innerText = total;
}

document.getElementById("checkout-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const address = document.getElementById("address").value;
    const city = document.getElementById("city").value;
    const state = document.getElementById("state").value;
    const pincode = document.getElementById("pincode").value;

    if (!name || !address || !city || !state || !pincode) {
        alert("Please fill all fields!");
        return;
    }

    alert(`Thank you ${name}! Your order has been placed.\nDelivery Address:\n${address}, ${city}, ${state} - ${pincode}\nTotal: ₹${cart.reduce((a, b) => a + b.price, 0)}`);

    cart = [];
    updateCart();
    closeCheckout();
});

