// Мобильное меню
const burger = document.querySelector('.header__burger');
const navigation = document.querySelector('.header__navigation');

if (burger && navigation) {
    // Функция открытия и закрытия меню
    const closeMenu = (returnFocus = false) => {
        const isOpen = navigation.classList.contains('is-open');

        navigation.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        burger.setAttribute('aria-label', 'Открыть меню');

        // Возвращаем фокус на кнопку, если меню было открыто
        if (returnFocus && isOpen) {
            burger.focus();
        }
    };

    const openMenu = () => {
        navigation.classList.add('is-open');
        burger.setAttribute('aria-expanded', 'true');
        burger.setAttribute('aria-label', 'Закрыть меню');
    };

    // Открытие и закрытие по кнопке
    burger.addEventListener('click', () => {
        const isOpen = navigation.classList.contains('is-open');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Закрытие после выбора пункта меню
    navigation.querySelectorAll('.header__link').forEach((link) => {
        link.addEventListener('click', () => {
            closeMenu(true);
        });
    });

    // Закрытие по клавише Escape
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu(true);
        }
    });

    // Закрытие при клике за пределами меню
    document.addEventListener('click', (event) => {
        const isOpen = navigation.classList.contains('is-open');

        if (
            isOpen &&
            !navigation.contains(event.target) &&
            !burger.contains(event.target)
        ) {
            closeMenu();
        }
    });

    // Закрытие мобильного меню при переходе на широкий экран
    const desktopMediaQuery = window.matchMedia('(min-width: 901px)');

    desktopMediaQuery.addEventListener('change', (event) => {
        if (event.matches) {
            closeMenu();
        }
    });
}
