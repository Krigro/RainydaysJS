

const productsPageContainer = document.getElementById("products");
const productsPagefilterSection = document.getElementById("filter-section");

function renderProductsPage(products) {
    if (!productsPageContainer) return;

    productsPageContainer.innerHTML = "";

    products.forEach((product) => {
        const article = document.createElement("article");
        article.classList.add("product");

        const imageUrl = product.image?.url || "";
        const imageAlt = product.image?.alt || product.title;
        const price = product.onSale ? product.discountedPrice : product.price;

        article.innerHTML = `
        <img src="${imageUrl}" alt="${imageAlt}">
        <div class="product-content">
        <h2>${product.title}</h2>
        <p>${price}€</p>
        <a href="../productdetail/productdetail.html?id=${product.id}" class="btn">See more</a>
        </div>
        `;

        productsPageContainer.appendChild(article);
    });
}

function renderProductFilters(products) {
    if (!productsPagefilterSection) return;

    const genders = [...new Set(products.map(p => p.gender).filter(Boolean))];

    productsPagefilterSection.innerHTML = "";

    genders.forEach((gender) => {
        const label = document.createElement("label");

        label.innerHTML = `
        <input type="checkbox" value="${gender}">
        ${gender}
        `;

        productsPagefilterSection.appendChild(label);
    });
}

function setupProductFilters(products) {
    if (!productsPagefilterSection || !productsPageContainer) return;

    productsPagefilterSection.addEventListener("change", () => {
        const checked = productsPagefilterSection.querySelectorAll("input[type='checkbox']:checked");
        const selected = Array.from(checked).map((checkbox) => checkbox.value);

        if (selected.length === 0) {
            renderProductsPage(products);
            return;
        }

        const filtered = products.filter((product) =>
            selected.includes(product.gender)
    );

    renderProductsPage(filtered);
    });
}


async function initProductsPage () {
    if (!productsPageContainer) return;

    showLoading(productsPageContainer);
    showLoading(productsPagefilterSection, "Loading filters...");

    try {
        const products = await fetchAllProducts();

        renderProductsPage(products);
        renderProductFilters(products);
        setupProductFilters(products);
    } catch (error) {
        showError(productsPageContainer, "Could not load products.");
        showError(productsPagefilterSection, "Could not load filters.");
    }
}

initProductsPage();