function loadProfileData() {
    const userData = window.getFromLocalStorage('user');
    
    if (userData) {
        document.getElementById('profile-name').textContent = userData.fullname;
        document.getElementById('profile-email').textContent = userData.email;
    } else {
        // Данные по умолчанию
        document.getElementById('profile-name').textContent = 'Алексей Иванов';
        document.getElementById('profile-email').textContent = 'aleksey.ivanov@email.com';
    }
}

// Экспорт функции
window.loadProfileData = loadProfileData;