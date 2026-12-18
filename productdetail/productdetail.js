const productDetailContainer = document.getElementById("product-detail");
const relatedProductsContainer = document.getElementById("related-products");
const cartContent = document.getElementById("cart-content");
const cartToggle = document.getElementById("cart-toggle");

function getProductIdFromUrl () {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function getCart () {
    const savedCart = localStorage.getItem("rainydaysCart");
    return savedCart ? JSON.parse(savedCart) : [];
}

function saveCart(cart) {
    localStorage.setItem("rainydaysCart", JSON.stringify(cart));
}

function addToCart(product, size) {
    const cart = getCart();

    const existingItem = cart.find((item) =>
        item.id === product.id && item.size === size
    );

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity ?? 1) + 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.onSale ? product.discountedPrice : product.price,
            image: product.image?.url || "",
            alt: product.image?.alt || product.title,
            size: size,
            quantity: 1
        });
    }

    saveCart(cart);
}

function removeFromCart(index) {
    const cart = getCart ();
    cart.splice(index, 1);
    saveCart(cart);
}

function updateQuantity(index, change) {
    const cart = getCart();

    cart[index].quantity = Math.max(
        1,
        (cart[index].quantity ?? 1) + change
    );

    saveCart(cart);
    renderCart();
}

function setupQuantityButtons() {
    const increaseButtons = document.querySelectorAll(".increase-btn");
    const decreaseButtons = document.querySelectorAll(".decrease-btn");

    increaseButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            updateQuantity(index, 1);
        });
    });

    decreaseButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            updateQuantity(index, -1);
        });
    });
}

function renderCart() {
    if (!cartContent) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartContent.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        return;
    }

    let subtotal = 0;
    cartContent.innerHTML = "";

    cart.forEach((item, index) => {
        const quantity = item.quantity ?? 1;
        const itemTotal = Number(item.price) * quantity;

        subtotal += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.alt}">

            <div>
                <p>${item.title}</p>
                <p>Size: ${item.size}</p>

                <div class="quantity-controls">
                    <button class="decrease-btn" data-index="${index}"
                        aria-label="Decrease quantity"
                        ${quantity === 1 ? "disabled" : ""}>-</button>

                    <span>${quantity}</span>

                    <button class="increase-btn" data-index="${index}"
                        aria-label="Increase quantity">+</button>
                </div>

                <button class="remove-btn" data-index="${index}">
                    Remove
                </button>
            </div>

            <p class="price">${itemTotal.toFixed(2)}€</p>
        `;

        cartContent.appendChild(cartItem);
    });

    const subtotalElement = document.createElement("div");
    subtotalElement.classList.add("subtotal");

    subtotalElement.innerHTML = `
        <span>Subtotal:</span>
        <span>${subtotal.toFixed(2)}€</span>
    `;

    const checkoutLink = document.createElement("a");
    checkoutLink.href = "../checkout/checkout.html";
    checkoutLink.classList.add("checkout-btn");
    checkoutLink.textContent = "Proceed to checkout";

    cartContent.appendChild(subtotalElement);
    cartContent.appendChild(checkoutLink);

    setupRemoveButtons();
    setupQuantityButtons();
}

function setupRemoveButtons() {
    const removeButtons = document.querySelectorAll(".remove-btn");

    removeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.index);
            removeFromCart(index);
            renderCart();
        });
    });
}

function renderProductDetail(product) {
    if (!productDetailContainer) return;

    const shownPrice = product.onSale ? product.discountedPrice : product.price;
    const imageUrl = product.image?.url || "";
    const imageAlt = product.image?.alt || product.title;
    const sizes = product.sizes || [];
    const tags = product.tags || [];

    productDetailContainer.innerHTML = `
    <div class="product-image">
    <img src="${imageUrl}" alt="${imageAlt}">
    </div>
    
    <div class="product-info">
    <h1>${product.title}</h1>
    <h2>${product.gender || "Outdoor jacket"}</h2>
    <div class="price">${shownPrice}€</div>

    <p>${product.description}</p>

    <ul> 
    <li>Base color: ${product.baseColor || "Not specified"}</li>
    <li>Gender: ${product.gender || "Not specified"}</li>
    <li>Tags: ${tags.length ? tags.join(", ") : "None"}</li>
    </ul>

    <details>
    <summary>See more details</summary>
    <p>Available sizes: ${sizes.length ? sizes.join (", ") : "no size listed"}</p>
    </details>

    <div class="actions">
    <select class="size-select" id="size-select">
    <option value="">Pick a size</option>
    ${sizes.map((size) => `<option value="${size}">${size}</option>`).join("")}
    </select>

    <button class="btn add-to-cart" id="add-to-cart-btn">
    Add to cart <i class="fa-solid fa-cart-shopping"></i>
    </button>

    <p class="cart-message" id="cart-message"></p>

    </div>
    </div>
    `;
}

function renderRelatedProducts(products, currentProduct) {
    if (!relatedProductsContainer) return;

    const related = products 
    .filter((product) => product.id !== currentProduct.id)
    .slice(0, 3);

    relatedProductsContainer.innerHTML = "";

    related.forEach((product) => {
        const article = document.createElement("article");
        const imageUrl = product.image?.url || "";
        const imageAlt = product.image?.alt || product.title;

        article.innerHTML = `
        <a href="../productdetail/productdetail.html?id=${product.id}">
        <h2 class="sr-only">${product.title}</h2>
        <img src="${imageUrl}" alt="${imageAlt}">
        </a>
        `;

        relatedProductsContainer.appendChild(article);
    });
}

function setupAddToCart(product) {
    const addToCartBtn = document.getElementById("add-to-cart-btn");
    const sizeSelect = document.getElementById("size-select");
    const cartMessage = document.getElementById("cart-message");

    if (!addToCartBtn || !sizeSelect || !cartMessage) return;

    addToCartBtn.addEventListener("click", () => {
        if (sizeSelect.value === "") {
            cartMessage.textContent = "Please choose a size first";
            return;
        }

        addToCart(product, sizeSelect.value);
        cartMessage.textContent = `${product.title} added to cart`;
        renderCart();

        if (cartToggle) {
            cartToggle.checked = true;
        }
    });
}

async function initProductDetailPage() {
    if (!productDetailContainer) return;
    const productId = getProductIdFromUrl();

    if (!productId) {
        showError(productDetailContainer, "No product ID found in the URL.");
        return;
    }

    showLoading(productDetailContainer, "Loading product...");

    try {
        const product = await fetchSingleProduct(productId);
        const allProducts = await fetchAllProducts();

        renderProductDetail(product);
        renderRelatedProducts(allProducts, product);
        renderCart();
        setupAddToCart(product);
    } catch (error) {
        showError(productDetailContainer, "Could not load product details.");
    }
}

initProductDetailPage();