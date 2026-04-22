let editingProductId = null;

function getProducts() {
  return StorageUtil.read(StorageUtil.KEYS.products, []);
}

function saveProducts(products) {
  StorageUtil.write(StorageUtil.KEYS.products, products);
}

function renderProductsTable() {
  const sortBy = document.getElementById("productSort").value;
  const filter = document.getElementById("productFilter").value.toLowerCase();
  let products = getProducts().filter((product) => product.name.toLowerCase().includes(filter));

  if (sortBy === "price") products = products.sort((a, b) => a.price - b.price);
  if (sortBy === "quantity") products = products.sort((a, b) => a.quantity - b.quantity);

  document.getElementById("productsTableBody").innerHTML = products
    .map(
      (product) => `
      <tr>
        <td>${product.name}</td>
        <td>PKR ${Number(product.price).toLocaleString()}</td>
        <td><span class="status-badge ${product.status.toLowerCase().replaceAll(" ", "-")}">${product.status}</span></td>
        <td><img src="${product.picture}" alt="${product.name}" width="48" height="48" style="border-radius:10px; object-fit:cover;"></td>
        <td>${product.quantity}</td>
        <td>
          <button class="btn-small" onclick="editProduct(${product.id})">Edit</button>
          <button class="btn-small btn-danger" onclick="deleteProduct(${product.id})">Delete</button>
        </td>
      </tr>`
    )
    .join("");
}

function resetProductForm() {
  editingProductId = null;
  document.getElementById("productForm").reset();
  document.getElementById("productSubmitBtn").textContent = "Add Product";
}

function editProduct(id) {
  const product = getProducts().find((item) => item.id === id);
  if (!product) return;
  editingProductId = id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productStatus").value = product.status;
  document.getElementById("productQuantity").value = product.quantity;
  document.getElementById("productPicture").value = product.picture;
  document.getElementById("productSubmitBtn").textContent = "Update Product";
}

function deleteProduct(id) {
  saveProducts(getProducts().filter((product) => product.id !== id));
  renderProductsTable();
}

function initProducts() {
  AppShell.initProtectedPage("products.html");
  renderProductsTable();

  document.getElementById("productForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const product = {
      name: document.getElementById("productName").value.trim(),
      price: Number(document.getElementById("productPrice").value),
      status: document.getElementById("productStatus").value,
      quantity: Number(document.getElementById("productQuantity").value),
      picture: document.getElementById("productPicture").value.trim() || "https://picsum.photos/60",
    };

    if (!product.name || !product.price) return;

    const products = getProducts();
    if (editingProductId) {
      const index = products.findIndex((item) => item.id === editingProductId);
      if (index !== -1) products[index] = { ...products[index], ...product };
    } else {
      products.push({ id: Date.now(), ...product });
    }

    saveProducts(products);
    renderProductsTable();
    resetProductForm();
  });

  document.getElementById("productSort").addEventListener("change", renderProductsTable);
  document.getElementById("productFilter").addEventListener("input", renderProductsTable);
  document.getElementById("resetProductBtn").addEventListener("click", resetProductForm);
}

window.editProduct = editProduct;
window.deleteProduct = deleteProduct;
window.addEventListener("DOMContentLoaded", initProducts);
