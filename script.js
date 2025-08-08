const products = [
  { name: "Nike Sneakers", category: "Shoes" },
  { name: "Adidas Trainers", category: "Shoes" },
  { name: "Formal Shirt", category: "Shirts" },
  { name: "Casual Tee", category: "Shirts" },
  { name: "Smartphone", category: "Gadgets" },
  { name: "Bluetooth Headphones", category: "Gadgets" }
];

const categoryFilter = document.getElementById("categoryFilter");
const productList = document.getElementById("productList");

function renderProducts(filteredProducts) {
  productList.innerHTML = ""; // Clear existing items

  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.textContent = product.name;
    productList.appendChild(div);
  });
}

// Initial render: show all products
renderProducts(products);

categoryFilter.addEventListener("change", () => {
  const selected = categoryFilter.value;
  const filtered = selected === "All"
    ? products
    : products.filter(p => p.category === selected);
  
  renderProducts(filtered);
});
