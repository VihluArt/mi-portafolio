const year = document.querySelector('#year');
const visor = document.querySelector('.visor');

if (year){
    year.textContent = new Date().getFullYear();
}

if (visor) {
    const bigImage = visor.querySelector('img');

    document.querySelectorAll('.galeria a').forEach((enlace) => {
        enlace.addEventListener('click', (evento) => {
            evento.preventDefault();
            bigImage.src = enlace.href;
            bigImage.alt = enlace.querySelector('img').alt;
            visor.showModal();
        });
    });
}