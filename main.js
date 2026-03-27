let currentUser = null;

const products = [
    { id: 1, name: 'Nike Air Max', price: 12490, img: 'картинки/Nike Air Max.png', brand: 'Nike', inStock: true, sizes: [39, 40, 41, 42, 43, 44] },
    { id: 2, name: 'Adidas Ultraboost', price: 15990, img: 'картинки/Adidas Ultraboost.png', brand: 'Adidas', inStock: true, sizes: [40, 41, 42, 43, 44, 45] },
    { id: 3, name: 'New Balance 993', price: 18790, img: 'картинки/New Balance 993.png', brand: 'New Balance', inStock: false, sizes: [40, 41, 42, 43] },
    { id: 4, name: 'Puma Suede Classic', price: 8990, img: 'картинки/PUMA Suede Classic.png', brand: 'Puma', inStock: true, sizes: [38, 39, 40, 41, 42] },
    { id: 5, name: 'Asics Gel-Kayano', price: 13290, img: 'картинки/Asics Gel-Kayano.png', brand: 'Asics', inStock: true, sizes: [41, 42, 43, 44] },
    { id: 6, name: 'Converse Chuck 70', price: 7490, img: 'картинки/Converse Chuck 70.png', brand: 'Converse', inStock: false, sizes: [36, 37, 38, 39, 40] },
    { id: 7, name: 'Reebok Club C', price: 8490, img: 'картинки/Reebok Club C.png', brand: 'Reebok', inStock: true, sizes: [39, 40, 41, 42, 43] },
    { id: 8, name: 'Vans Old Skool', price: 7900, img: 'картинки/Vans Old Skool.png', brand: 'Vans', inStock: true, sizes: [37, 38, 39, 40, 41, 42] },
    { id: 9, name: 'Nike Blazer Mid', price: 9990, img: 'картинки/Nike Blazer Mid.png', brand: 'Nike', inStock: false, sizes: [40, 41, 42, 43, 44] }
];

function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

function updateNavigationVisibility(currentPage) {
    const navItems = document.querySelectorAll('.nav-item');
    const regLink = document.getElementById('reg-link');
    
    if (currentPage === 'reg-page') {
        navItems.forEach(item => {
            if (item.id !== 'home-link-nav' && item.id !== 'reg-link') {
                item.style.display = 'none';
            }
        });
        if (regLink) regLink.style.display = 'flex';
    } else {
        navItems.forEach(item => {
            item.style.display = 'flex';
        });
    }
}

const pages = {
    home: document.getElementById('home-page'),
    catalog: document.getElementById('catalog-page'),
    support: document.getElementById('support-page'),
    profile: document.getElementById('profile-page'),
    cart: document.getElementById('cart-page'),
    reg: document.getElementById('reg-page')
};

function showPage(pageId) {
    Object.values(pages).forEach(p => p.classList.remove('active-page'));
    document.getElementById(pageId).classList.add('active-page');
    
    document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
    
    if (pageId === 'home-page') {
        document.getElementById('home-link-nav').classList.add('active');
    } else if (pageId === 'catalog-page') {
        document.getElementById('catalog-link').classList.add('active');
    } else if (pageId === 'support-page') {
        document.getElementById('support-link').classList.add('active');
    } else if (pageId === 'profile-page') {
        document.getElementById('profile-link').classList.add('active');
    } else if (pageId === 'cart-page') {
        document.getElementById('cart-link').classList.add('active');
    }

    updateNavigationVisibility(pageId);
}

document.getElementById('home-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('home-page'); 
});

document.getElementById('home-link-nav').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('home-page'); 
});

document.getElementById('catalog-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('catalog-page'); 
});

document.getElementById('support-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('support-page'); 
});

document.getElementById('profile-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('profile-page'); 
    if (window.loadProfileData) window.loadProfileData();
});

document.getElementById('cart-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('cart-page'); 
    if (window.renderCart) window.renderCart();
});

document.getElementById('reg-link').addEventListener('click', (e) => { 
    e.preventDefault(); 
    showPage('reg-page'); 
});

window.products = products;
window.saveToLocalStorage = saveToLocalStorage;
window.getFromLocalStorage = getFromLocalStorage;
window.showPage = showPage;

updateNavigationVisibility('home-page');