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

    // 3. Gérer l'allumage des boutons du menu (3D)
    const btnIntro = document.getElementById('nav-btn-intro');
    const btnRes1 = document.getElementById('nav-btn-res1');
    const btnRes2 = document.getElementById('nav-btn-res2');

    // Éteindre tous les boutons
    btnIntro.classList.remove('active');
    btnRes1.classList.remove('active');
    btnRes2.classList.remove('active');

    // Allumer le bon bouton selon la slide
    if (slideId === 'slide-intro') {
        btnIntro.classList.add('active');
    } else if (slideId === 'slide1' || slideId === 'slide2') {
        btnRes1.classList.add('active');
    } else if (slideId === 'slide3' || slideId === 'slide4') {
        btnRes2.classList.add('active');
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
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