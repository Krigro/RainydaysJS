const checkoutItemsContainer = document.getElementById("checkout-items");
const subtotalElement = document.getElementById("subtotal-price");
const payButton = document.getElementById("pay-btn");


function getCart () {
    const savedCart = localStorage.getItem("rainydaysCart");
    return savedCart ? JSON.parse(savedCart) : [];
}

function renderCheckout() {
    if (!checkoutItemsContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        checkoutItemsContainer.innerHTML = `<p>Your cart is empty.</p>`;
        subtotalElement.textContent = "0€";
        payButton.textContent = "Pay 0€";
        return;
    }

    let subtotal = 0;
    checkoutItemsContainer.innerHTML = "";

    cart.forEach((item) => {
        const quantity = item.quantity ?? 1;
        const itemTotal = Number(item.price) * quantity;

        subtotal += itemTotal;

        const productItem = document.createElement("div");
        productItem.classList.add("product-item");

        productItem.innerHTML = `
            <img src="${item.image}" alt="${item.alt}">
            <div class="product-info">
                <h1>${item.title}</h1>
                <p>Size: ${item.size}</p>
                <p>Quantity: ${quantity}</p>
                <p>${itemTotal.toFixed(2)}€</p>
            </div>
        `;

        checkoutItemsContainer.appendChild(productItem);
    });

    const shipping = 5;
    const total = subtotal + shipping;

    subtotalElement.textContent = `${total.toFixed(2)}€`;
    payButton.textContent = `Pay ${total.toFixed(2)}€`;
}

function setupCheckoutButton() {
    if (!payButton) return;

    payButton.addEventListener("click", () => {
        const cart = getCart();

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        localStorage.removeItem("rainydaysCart");

        window.location.href = "../paymentcompleted/paymentcompleted.html";
    });
}

renderCheckout();
setupCheckoutButton();