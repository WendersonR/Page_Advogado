const btn = document.querySelector('.menu-mobile-btn');
const menu = document.querySelector('.menu-mobile');
const overlay = document.querySelector('.menu-overlay');
const closeBtn = document.querySelector('.menu-close');
const menuLinks = document.querySelectorAll('.menu-mobile a');

function toggleMenu() {
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
}

function closeMenu() {
    menu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
}

btn.addEventListener('click', toggleMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

menuLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});
