async function fetchProducts() {
    try {
        const response = await fetch('https://dummyjson.com/products/category/beauty');
        const data = await response.json();
        displayProducts(data.products);
    } catch (error) {
        console.error('Error fetching products:', error);
    
    document.getElementById("products").innerHTML = "<p>No products found.</p>";
    }   
}
function displayProducts(products) {
    const productsContainer = document.getElementById("products");
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image"/>
            <div class="product-title">${product.title}</div>
            <div class="product-price">$${product.price}</div>
            <div class="product-rating">Rating: ${product.rating} ⭐</div>
            <div class="product-description">${product.description}</div>
            <div><strong>Brand:</strong> ${product.brand}</div>
            <div><strong>In stock:</strong> ${product.stock}
        </div>
    `).join('');
}