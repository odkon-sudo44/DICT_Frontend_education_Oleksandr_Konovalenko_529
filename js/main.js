console.log("Сайт кафедри завантажено успішно!");

// Бургер-меню: кнопка "Меню" показує/приховує головне меню (клас show)
document.querySelectorAll('.menu-toggle').forEach(function (button) {
    var menu = button.closest('nav').querySelector('ul');

    button.addEventListener('click', function () {
        var isOpen = menu.classList.toggle('show');
        button.setAttribute('aria-expanded', isOpen);
    });

    // Після переходу за пунктом меню закриваємо його
    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            menu.classList.remove('show');
            button.setAttribute('aria-expanded', false);
        });
    });
});
