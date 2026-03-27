document.getElementById('register-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (fullname && email && password.length >= 6) {
        const userData = { fullname, email, password };
        window.saveToLocalStorage('user', userData);
        
        alert('Спасибо за регистрацию, ' + fullname + '!');

        window.showPage('home-page');
        e.target.reset();
    } else {
        alert('Заполните все поля корректно (пароль не менее 6 символов).');
    }
});