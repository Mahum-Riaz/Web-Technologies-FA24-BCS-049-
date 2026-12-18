# The Brown Vanity — Assignment 3

**Course:** Web Technologies (CSC336)  
**Name:** Mahum Riaz  
**Registration number:** FA24-BCS-049  
**Reference site:** same reference site as Assignment 2 — The Brown Vanity.

## Project structure

- `index.html` — product collection; product cards are generated from `products.json`.
- `product.html` — shared product detail page; the selected product is read from the URL query string.
- `cart.html` — cart contents, quantity editing, removal and subtotal.
- `checkout.html` — checkout form and client-side validation.
- `script.js` — Fetch API, DOM rendering, cart operations, array methods and validation.
- `products.json` — product names, categories, prices, image paths and descriptions.
- `style.css` — Assignment 2 visual styling plus Assignment 3 styles.
- `images/` — product photographs and brand logo.

## Features implemented

1. **Add to Cart:** Product buttons add products to a JavaScript array. If the same product is added again, its quantity increases. The header count displays the sum of quantities.
2. **Cart page:** `map()` creates the cart rows, `filter()` removes an item, and `reduce()` calculates the item count and running total. Quantity changes update the total immediately.
3. **Checkout validation:** Name and address are checked for minimum length. Email is checked with a regular expression. Phone validation accepts Pakistani mobile formats beginning with `03` or `+923`. Invalid fields display messages and prevent submission.
4. **Dynamic products:** `fetch()` loads `products.json`; `async/await`, `response.json()` and `try...catch` handle asynchronous loading and errors. Product cards are created using DOM methods.

## Cart storage note

The cart is maintained in a JavaScript array and synchronised with `sessionStorage`. This allows the cart to remain available while navigating between the pages in the same browser tab. It is a front-end demonstration; there is no backend or real payment processing.

## How to run

1. Open this folder in Visual Studio Code.
2. Start `index.html` with Live Server (or another local HTTP server). Do not open it directly with `file://`, because browsers commonly block Fetch requests to local JSON files.
3. Add products to the bag, open `cart.html`, change quantities, remove items and proceed to checkout.
4. Test invalid email and phone formats, then submit valid details. Check the browser Developer Tools Console for errors.


