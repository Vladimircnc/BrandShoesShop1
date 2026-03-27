function createProductCard(product) {
    const sizeOptions = product.sizes.map(size => 
        `<option value="${size}">${size}</option>`
    ).join('');
    
    const stockStatus = product.inStock 
        ? `<div class="stock-status in-stock">✓ В наличии</div>`
        : `<div class="stock-status out-of-stock">✗ Нет в наличии</div>`;
    
    return `
        <div class="sneaker-card" data-product-id="${product.id}">
            <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/280x200?text=No+Image'">
            <h3>${product.name}</h3>
            <p>${product.brand}</p>
            <div class="price">${product.price.toLocaleString()} ₽</div>
            ${stockStatus}
            <div class="size-selector">
                <label>Выберите размер:</label>
                <select class="size-select" ${!product.inStock ? 'disabled' : ''}>
                    <option value="">Выбрать размер</option>
                    ${sizeOptions}
                </select>
            </div>
            <button class="add-to-cart-btn" data-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? 'В корзину' : 'Нет в наличии'}
            </button>
        </div>
    `;
}

function renderProducts() {
    const homeGrid = document.getElementById('home-sneakers');
    const catalogGrid = document.getElementById('catalog-sneakers');
    
    if (homeGrid) {
        homeGrid.innerHTML = window.products.slice(0, 4).map(p => createProductCard(p)).join('');
        attachAddToCartEvents(homeGrid);
    }
    if (catalogGrid) {
        catalogGrid.innerHTML = window.products.map(p => createProductCard(p)).join('');
        attachAddToCartEvents(catalogGrid);
    }
}

function attachAddToCartEvents(container) {
    // Находим все кнопки добавления в корзину внутри указанного контейнера
    const buttons = container.querySelectorAll('.add-to-cart-btn');
    
    buttons.forEach(btn => {
        // Убираем старые обработчики, если они были
        btn.removeEventListener('click', handleAddToCart);
        // Добавляем новый обработчик
        btn.addEventListener('click', handleAddToCart);
    });
}

function handleAddToCart(event) {
    const button = event.currentTarget;
    const productId = parseInt(button.getAttribute('data-id'));
    const product = window.products.find(p => p.id === productId);
    
    // Проверяем наличие товара
    if (!product.inStock) {
        alert('Товар временно отсутствует в наличии!');
        return;
    }
    
    // Находим карточку товара (родительский элемент с классом sneaker-card)
    const card = button.closest('.sneaker-card');
    // Находим select с размером внутри этой карточки
    const sizeSelect = card.querySelector('.size-select');
    const selectedSize = sizeSelect ? sizeSelect.value : null;
    
    // Проверяем, выбран ли размер
    if (!selectedSize || selectedSize === '') {
        alert('Пожалуйста, выберите размер перед добавлением в корзину!');
        // Добавляем визуальное выделение для селекта размера
        sizeSelect.style.borderColor = '#ff4444';
        sizeSelect.style.backgroundColor = '#fff0f0';
        setTimeout(() => {
            sizeSelect.style.borderColor = '#ddd';
            sizeSelect.style.backgroundColor = 'white';
        }, 2000);
        return;
    }
    
    // Добавляем товар в корзину
    if (window.addToCart) {
        window.addToCart(productId, parseInt(selectedSize));
    }
}

// Экспортируем функции для глобального доступа
window.renderProducts = renderProducts;

// Инициализация при загрузке страницы
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderProducts);
} else {
    renderProducts();
}