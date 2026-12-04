const menuButton = document.querySelector('#menu-icon');
const navbar = document.querySelector('#primary-navigation');
const menuIcon = menuButton?.querySelector('i');

if (menuButton && navbar && menuIcon) {
    const setMenuOpen = (isOpen) => {
        navbar.classList.toggle('active', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
        menuIcon.classList.toggle('bx-menu', !isOpen);
        menuIcon.classList.toggle('bx-x', isOpen);
    };

    // Keep the menu closed until the menu icon is clicked.
    setMenuOpen(false);

    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    navbar.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navbar.classList.contains('active')) {
            setMenuOpen(false);
            menuButton.focus();
        }
    });
}
