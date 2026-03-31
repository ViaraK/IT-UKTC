document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('darkTheme') === 'true';
    if (savedTheme) {
        document.body.classList.add('dark-theme');
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            localStorage.setItem('darkTheme', isDark);
        });
    }

    loadProducts();
});

let allProducts = [];

// 1. ЗАРЕЖДАНЕ СЪС СТРИКТНА ПРОВЕРКА ЗА КАТЕГОРИЯ
function loadProducts() {
    try {
        const storedProducts = JSON.parse(localStorage.getItem('products')) || [];
        
        // Филтрираме само "womens" и се уверяваме, че данните са коректни
        allProducts = storedProducts.filter(p => 
            p.category === 'womens' && 
            p.title && 
            p.id
        );
        
        renderProducts(allProducts);
    } catch (error) {
        console.error("Грешка при четене на данните:", error);
        allProducts = [];
        renderProducts([]);
    }
}

function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 50px;">
                <p>Няма намерени дамски мартеници.</p>
            </div>`;
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image || 'images/no-image.png'}" alt="${product.title}" class="card-image">
            <div class="card-content">
                <div class="card-info">
                    <span class="card-id">ID: #${product.id}</span>
                    <span class="card-price">${parseFloat(product.price).toFixed(2)} лв.</span>
                </div>
                <h3>${product.title}</h3>
                <p class="card-qty"><strong>Наличност:</strong> ${product.quantity} бр.</p>
                <div class="card-description">
                    ${product.description || 'Няма описание.'}
                </div>
            </div>
            <div class="card-actions">
                <button onclick="openEditModal(${product.id})" class="edit-btn">Редактирай</button>
                <button onclick="deleteProduct(${product.id})" class="delete-btn">Изтрий</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 2. ПРОВЕРКИ ПРИ ФИЛТРИРАНЕ
function applyFilters() {
    const nameQuery = document.getElementById('searchName').value.trim().toLowerCase();
    const idQuery = document.getElementById('searchID').value.trim();
    
    // Вземаме стойностите и се подсигуряваме, че са числа
    const minPrice = parseFloat(document.getElementById('minPrice').value) || 0;
    const maxPrice = parseFloat(document.getElementById('maxPrice').value) || Infinity;
    const minQty = parseInt(document.getElementById('minQty').value) || 0;
    const maxQty = parseInt(document.getElementById('maxQty').value) || Infinity;

    const filtered = allProducts.filter(p => {
        const matchesName = p.title.toLowerCase().includes(nameQuery);
        const matchesID = idQuery === "" || p.id.toString() === idQuery;
        const matchesPrice = p.price >= minPrice && p.price <= maxPrice;
        const matchesQty = p.quantity >= minQty && p.quantity <= maxQty;

        return matchesName && matchesID && matchesPrice && matchesQty;
    });

    renderProducts(filtered);
}

// 3. СТРИКТНИ ПРОВЕРКИ ПРИ РЕДАКТИРАНЕ
let currentEditId = null;

function openEditModal(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;

    currentEditId = id;
    document.getElementById('editTitle').value = product.title;
    document.getElementById('editPrice').value = product.price;
    document.getElementById('editQty').value = product.quantity;
    document.getElementById('editDescription').value = product.description;

    document.getElementById('editFormBackdrop').style.display = 'block';
    document.getElementById('editForm').style.display = 'block';
}

function updateProduct() {
    const title = document.getElementById('editTitle').value.trim();
    const price = parseFloat(document.getElementById('editPrice').value);
    const qty = parseInt(document.getElementById('editQty').value);
    const desc = document.getElementById('editDescription').value.trim();

    // --- ПРОВЕРКИ (Валидация) ---
    if (!title) {
        alert("Името на продукта е задължително!");
        return;
    }
    if (isNaN(price) || price <= 0) {
        alert("Моля, въведете валидна цена (по-голяма от 0)!");
        return;
    }
    if (isNaN(qty) || qty < 0) {
        alert("Количеството не може да бъде отрицателно число!");
        return;
    }

    let products = JSON.parse(localStorage.getItem('products')) || [];
    const index = products.findIndex(p => p.id === currentEditId);

    if (index !== -1) {
        // Актуализираме, но запазваме категорията 'womens'
        products[index] = {
            ...products[index],
            title: title,
            price: price,
            quantity: qty,
            description: desc,
            category: 'womens' // Гарантираме, че остава в тази категория
        };

        localStorage.setItem('products', JSON.stringify(products));
        alert('Успешно обновихте обявата!');
        cancelEdit();
        loadProducts();
    }
}

function cancelEdit() {
    document.getElementById('editFormBackdrop').style.display = 'none';
    document.getElementById('editForm').style.display = 'none';
    currentEditId = null;
}

function deleteProduct(id) {
    if (confirm('Наистина ли искате да изтриете тази дамска мартеница?')) {
        let products = JSON.parse(localStorage.getItem('products')) || [];
        const filtered = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(filtered));
        loadProducts();
    }
}

function resetFilters() {
    document.querySelectorAll('.filters-grid input').forEach(input => input.value = '');
    renderProducts(allProducts);
}