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

    // Si on est sur la Capa ou sur le slide Final, on cache le menu de contenu
    if (slideId === 'capa') {
        headerCapa.style.display = 'flex';
        headerContent.style.display = 'none';
    } else if (slideId === 'slide-fin') {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'none'; // Cache le menu sur le slide final
    } else {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'flex';
    }

    // 3. Gérer l'allumage des boutons du menu (4 boutons)
    const btnIntro = document.getElementById('nav-btn-intro');
    const btnProb = document.getElementById('nav-btn-prob');
    const btnRes = document.getElementById('nav-btn-res');
    const btnDisc = document.getElementById('nav-btn-disc');

    // Éteindre tous les boutons
    btnIntro.classList.remove('active');
    btnProb.classList.remove('active');
    btnRes.classList.remove('active');
    btnDisc.classList.remove('active');

    // Allumer le bon bouton selon la slide
    if (slideId === 'slide-intro') {
        btnIntro.classList.add('active');
    } else if (slideId === 'slide-prob') {
        btnProb.classList.add('active');
    } else if (slideId === 'slide-res1' || slideId === 'slide-res2') {
        btnRes.classList.add('active');
    } else if (slideId === 'slide-disc') {
        btnDisc.classList.add('active');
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