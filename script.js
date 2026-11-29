function changeSlide(slideId) {
    // 1. Gérer l'affichage des slides
    const slides = document.querySelectorAll('.slide');
    slides.forEach(slide => slide.classList.remove('active'));

    const selectedSlide = document.getElementById(slideId);
    if (selectedSlide) {
        selectedSlide.classList.add('active');
    }

    // 2. Gérer l'affichage des en-têtes
    const headerCapa = document.getElementById('header-capa');
    const headerContent = document.getElementById('header-content');

    if (slideId === 'capa') {
        headerCapa.style.display = 'flex';
        headerContent.style.display = 'none';
    } else {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'flex';
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    // On s'assure que l'en-tête de contenu est caché au départ
    document.getElementById('header-content').style.display = 'none';
});

// Fonction pour le bouton flottant "Suivant"
function nextSlide() {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = slides.indexOf(currentSlide);

    if (currentIndex < slides.length - 1) {
        changeSlide(slides[currentIndex + 1].id);
    } else {
        changeSlide(slides[0].id);
    }
}

// Navigation avec le clavier (flèches)
document.addEventListener('keydown', function(event) {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = slides.indexOf(currentSlide);

    if (event.key === 'ArrowRight') {
        nextSlide();
    } else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        changeSlide(slides[currentIndex - 1].id);
    }
});