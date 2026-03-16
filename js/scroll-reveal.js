// seleciona todos os elementos com a classe reveal
const reveals = document.querySelectorAll('.reveal');

function scrollReveal() {
    reveals.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
}

// escuta o scroll da página
window.addEventListener('scroll', scrollReveal);

// executa ao carregar a página
scrollReveal();