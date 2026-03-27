let cart = window.getFromLocalStorage('cart') || [];

function saveCart() {
    window.saveToLocalStorage('cart', cart);
    updateCartCount();
    renderCart();
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) cartCountElement.textContent = count;
}

function addToCart(productId, size) {
    const product = window.products.find(p => p.id === productId);
    
    if (!product.inStock) {
        alert('Извините, этот товар временно отсутствует в наличии!');
        return false;
    }
    
    // Проверяем, существует ли уже такой товар с таким же размером
    const existing = cart.find(item => item.id === productId && item.size === size);
    
    if (existing) {
        existing.quantity++;
        alert(`Товар "${product.name}" размер ${size} добавлен в корзину (теперь в корзине ${existing.quantity} шт.)`);
    } else {
        cart.push({ 
            ...product, 
            quantity: 1,
            size: size,
            addedAt: Date.now() // добавляем временную метку для уникальности
        });
        alert(`Товар "${product.name}" размер ${size} добавлен в корзину`);
    }
    
    saveCart();
    return true;
}

function renderCart() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = '<p style="padding: 40px; text-align: center; background: white; border-radius: 20px;">Корзина пуста</p>';
        document.getElementById('checkout-btn')?.remove();
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item" data-id="${item.id}" data-size="${item.size}" data-index="${index}">
                <div class="cart-item-info">
                    <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>${item.brand} / Размер: ${item.size}</p>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn minus" data-id="${item.id}" data-size="${item.size}">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}" data-size="${item.size}">+</button>
                        </div>
                    </div>
                </div>
                <div class="cart-item-price">${itemTotal.toLocaleString()} ₽</div>
                <i class="fas fa-trash remove-item" data-id="${item.id}" data-size="${item.size}"></i>
            </div>
        `;
    });

    html += `
        <div class="cart-total">
            <span>Итого:</span>
            <span>${total.toLocaleString()} ₽</span>
        </div>
        <button class="checkout-btn" id="checkout-btn">Оформить заказ</button>
    `;

    container.innerHTML = html;
    
    // Обработчики для удаления товаров
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const size = parseInt(e.target.dataset.size);
            cart = cart.filter(item => !(item.id === id && item.size === size));
            saveCart();
        });
    });
    
    // Обработчики для изменения количества
    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const size = parseInt(e.target.dataset.size);
            const item = cart.find(item => item.id === id && item.size === size);
            if (item) {
                if (item.quantity > 1) {
                    item.quantity--;
                } else {
                    cart = cart.filter(item => !(item.id === id && item.size === size));
                }
                saveCart();
            }
        });
    });
    
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const size = parseInt(e.target.dataset.size);
            const item = cart.find(item => item.id === id && item.size === size);
            if (item) {
                item.quantity++;
                saveCart();
            }
        });
    });
    
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                const modal = document.getElementById('payment-modal');
                if (modal) modal.classList.add('active');
            } else {
                alert('Корзина пуста!');
            }
        });
    }
}

const modal = document.getElementById('payment-modal');
const cancelBtn = document.getElementById('cancel-payment');
const submitBtn = document.getElementById('submit-payment');

if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
        if (modal) modal.classList.remove('active');
    });
}

if (submitBtn) {
    submitBtn.addEventListener('click', () => {
        alert('Оплата прошла успешно! Спасибо за покупку.');
        cart = [];
        saveCart();
        if (modal) modal.classList.remove('active');
        window.showPage('home-page');
        renderCart();
    });
}

// Закрытие модального окна при клике вне его
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
}

window.addToCart = addToCart;
window.renderCart = renderCart;
window.cart = cart;
window.saveCart = saveCart;
window.updateCartCount = updateCartCount;

updateCartCount();