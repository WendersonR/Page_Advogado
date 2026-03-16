const btn = document.querySelector('.menu-mobile-btn');
const menu = document.querySelector('.menu-mobile');

btn.addEventListener('click', () => {
    menu.classList.toggle('active');
});