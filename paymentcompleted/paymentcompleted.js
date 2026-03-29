const confirmationMessage = document.getElementById("confirmation-message");
const orderDetails = document.getElementById("order-details");

function generateOrderNumber() {
    return Math.floor(100000 + Math.random() * 900000);
}

function initConfirmationPage() {
    if (!confirmationMessage || !orderDetails) return;

    const orderNumber = generateOrderNumber();

    confirmationMessage.textContent = 
    "Payment completed! You'll soon recieve an email from us with order confirmation and details about the shipping."

    orderDetails.innerHTML = `
    Thank you for shopping with us.<br>
    Your order number is <strong>#${orderNumber}</strong>.<br>
    Anything else you need?
    `;

    localStorage.removeItem("rainydaysCart");
}

initConfirmationPage();