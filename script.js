let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

console.log(menuIcon);
console.log(navbar);

menuIcon.addEventListener('click', () => {
    console.log('Menu clicked!');

    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

