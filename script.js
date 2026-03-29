// API
const API_BASE_URL = "https://v2.api.noroff.dev/rainy-days";

async function fetchAllProducts () {
    const response = await fetch(API_BASE_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const json = await response.json();
    return json.data;
}

async function fetchSingleProduct(productId) {
    const response = await fetch(`${API_BASE_URL}/${productId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch product");
    }

    const json = await response.json();
    return json.data;
}

// NAV
const mainNav = document.getElementById("main-nav");

const navLinks = [
    { text: "Men's", href: "./products/products.html" },
    { text: "Women's", href: "./products/products.html" },
    { text: "Kids", href: "./products/products.html" },
    { text: "Accessories", href: "./products/products.html" },
    { text: "Guide", href: "./products/products.html" },
    { text: "Our hiking club", href: "./products/products.html" },
    { text: "OUTLET", href: "./products/products.html", className: "outlet" }
]

function renderNav () {
    if (!mainNav) return;

    mainNav.innerHTML = "";

    navLinks.forEach((link) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.innerHTML = `<strong>${link.text}</strong>`;

        if (link.className) {
            a.classList.add(link.className);
        }
        
        mainNav.appendChild(a);
    });
}

// HAMBURGER

const hamburger = document.querySelector(".hamburger");

function setupHamburgerMenu() {
    if (!hamburger || !mainNav) return;

    hamburger.addEventListener("click", () => {
        mainNav.classList.toggle("active");
    });
}

function showError(target, message = "Something went wrong. Please try again") {
    if (!target) return;
    target.innerHTML = `<p>${message}</p>`;
}

function showLoading(target, message = "Loading products....") {
    if (!target) return;
    target.innerHTML = `<p>${message}</p>`;
}


// index products

const productsContainer = document.getElementById("products");
function renderHomepageProducts(products) {
    if (!productsContainer) return;

    productsContainer.innerHTML = "";

    products.forEach((product) => {
        const article = document.createElement("article");
        article.classList.add("product");

        const imageUrl = product.image?.url || "";
        const imageAlt = product.image?.alt || product.title;
        const shownPrice = product.onSale ? product.discountedPrice : product.price;

        article.innerHTML = `
        <img src="${imageUrl}" alt="${imageAlt}">
        <div class="product-content">
        <h2>${product.title}</h2>
        <p>${shownPrice}€</p>
        <a href="./products/products.html?id=${product.id}" class="btn">See more</a>
        </div>
        `;

        productsContainer.appendChild(article);
    });
}


async function initHomepage() {
    if (!productsContainer) return;

    showLoading(productsContainer);
     try {
        const products = await fetchAllProducts();
        renderHomepageProducts(products);
    } catch (error) {
        showError(productsContainer, "Could not load products.");
    }
}




// NEWSLETTER
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

function setupNewsletterForm() {
    if (!newsletterForm || !newsletterEmail || !newsletterMessage) return;
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (newsletterEmail.value.trim() === "") {
            newsletterMessage.textContent = "Please enter your Email...";
            return;
        }

        newsletterMessage.textContent = `Thanks for joining, ${newsletterEmail.value}!`;
        newsletterForm.reset();
    });
}


renderNav();
setupHamburgerMenu();
setupNewsletterForm();

if (productsContainer && !document.getElementById("filter-section")) {
    initHomepage();
}