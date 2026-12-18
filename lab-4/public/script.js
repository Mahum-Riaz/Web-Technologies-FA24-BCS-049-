const productList = document.getElementById("productList");
const statusMessage = document.getElementById("status");

async function loadProducts() {
  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("The server returned status " + response.status);
    }

    const products = await response.json();

    productList.innerHTML = "";

    products.forEach(function (product) {
      const card = document.createElement("article");
      card.className = "product";

      const name = document.createElement("h2");
      name.textContent = product.name;

      const category = document.createElement("p");
      category.textContent = "Category: " + product.category;

      const price = document.createElement("p");
      price.className = "price";
      price.textContent =
        "Price: Rs. " + product.price.toLocaleString("en-PK");

      card.appendChild(name);
      card.appendChild(category);
      card.appendChild(price);

      productList.appendChild(card);
    });

    statusMessage.textContent =
      products.length + " products loaded successfully.";

  } catch (error) {
    statusMessage.textContent =
      "Could not load products. Make sure the server is running.";

    statusMessage.className = "error";

    console.error("Error fetching products:", error);
  }
}

loadProducts();