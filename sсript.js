document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
   
    // Создаем overlay для затемнения фона
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
   
    // Функция для открытия/закрытия меню
    function toggleMenu() {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }
   
    // Обработчик клика по бургеру
    burger.addEventListener('click', function(event) {
        event.stopPropagation();
        toggleMenu();
    });
   
    // Закрытие меню при клике на ссылку
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMenu();
        });
    });
   
    // Закрытие меню при клике на overlay
    overlay.addEventListener('click', function() {
        closeMenu();
    });
   
    // Закрытие меню при нажатии Escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMenu();
        }
    });
   
    function closeMenu() {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        body.style.overflow = '';
    }
});