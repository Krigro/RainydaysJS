# Rainy Days – JavaScript 1

Rainy Days is an e-commerce website for a fictional outdoor clothing brand offering jackets for different weather conditions and outdoor activities.

The website was developed as part of the JavaScript 1 assignment at Noroff, during my Frontend Development studies. The project builds upon my original HTML and CSS Project, with the main objective of implementing JavaScript functionality, API integration, dynamic product rendering and an interactive shopping cart.

## Features

- Homepage showcasing outdoor clothing and the Rainy Days brand.
- Dynamic product rendering using the Noroff Rainy Days API.
- Product listing page with filtering functionality.
- Individual product details page.
- Product size selection.
- Interactive shopping cart.
- Product quantity management.
- Dynamic price and total calculations.
- Shopping cart persistence using localStorage.
- Checkout and order confirmation pages.
- Responsive product layouts for desktop, tablet and mobile devices.

The website is an interactive e-commerce prototype using an external API for product information, with no actual payment processing.

## Built With

- HTML5
- CSS3
- JavaScript
- REST API
- localStorage

## Portfolio 1 – Project Improvement

### Cart Quantity Management

As part of my Portfolio 1 assignment, I revisited this project to make an improvement based on feedback received during the original JavaScript 1 assignment. The original shopping cart created separate entries when the same product was added multiple times, and the product quantity was displayed as a fixed value of one. I therefore chose to improve the shopping cart functionality and quantity management.

### Improvements Implemented

- Implemented dynamic quantity management within the shopping cart.
- Grouped products with the same ID and selected size into a single cart entry.
- Implemented buttons for increasing and decreasing product quantities.
- Added selected product sizes to the shopping cart display.
- Improved product price and subtotal calculations based on quantity.
- Implemented persistent quantity storage using localStorage.
- Updated checkout calculations to reflect the correct product quantities and total prices.

### Additional Improvements

- Improved product image sizing to prevent layout issues caused by changes to the images provided by the API.
- Restructured the product grids on the homepage and product listing page using CSS Grid.
- Implemented a consistent responsive product layout with four columns on desktop, two columns on tablet and one column on mobile devices.

### Outcome

These changes provide a more consistent and user-friendly shopping experience, allowing customers to manage product quantities directly within the shopping cart while ensuring accurate price calculations throughout the purchasing process.

The additional improvements create a more structured and responsive product presentation while maintaining the original visual identity of the website.


## Getting Started

### Installing

Clone the repository:

```bash
git clone https://github.com/Krigro/RainydaysJS.git
```

No additional dependencies or package installations are required.

### Running

Open the project folder in Visual Studio Code and launch index.html using Live Server, or open the file directly in a web browser.

## API Integration

The project uses the Noroff Rainy Days API to retrieve product information dynamically.

API endpoint:

```text
https://v2.api.noroff.dev/rainy-days
```

The API provides product information, including product names, descriptions, prices, images and available sizes.

No API key or environment variables are required to access the public Rainy Days endpoint.

## Live demo

- [Live Website](https://krigro.github.io/RainydaysJS/index.html)

## Author

**Kristine Grøtte** Frontend Development Student at Noroff

- [GitHub](https://github.com/Krigro)
- [LinkedIn](https://www.linkedin.com/in/kristine-gr%C3%B8tte-210834456/)