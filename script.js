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
    const nextBtn = document.getElementById('next-btn');

    if (slideId === 'capa') {
        headerCapa.style.display = 'flex';
        headerContent.style.display = 'none';
    } else if (slideId === 'slide-fin') {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'none'; 
    } else {
        headerCapa.style.display = 'none';
        headerContent.style.display = 'flex';
    }

    // Réinitialiser le bouton flottant si on n'est pas sur le dernier slide
    if (slideId !== 'slide-fin') {
        nextBtn.style.display = 'flex';
        nextBtn.classList.remove('btn-explode');
    }

    // 3. Gérer l'allumage des boutons du menu
    const btnIntro = document.getElementById('nav-btn-intro');
    const btnProb = document.getElementById('nav-btn-prob');
    const btnRes = document.getElementById('nav-btn-res');
    const btnDisc = document.getElementById('nav-btn-disc');

    btnIntro.classList.remove('active');
    btnProb.classList.remove('active');
    btnRes.classList.remove('active');
    btnDisc.classList.remove('active');

    if (slideId === 'slide-intro') {
        btnIntro.classList.add('active');
    } else if (slideId === 'slide-prob') {
        btnProb.classList.add('active');
    } else if (slideId === 'slide-res1' || slideId === 'slide-res2') {
        btnRes.classList.add('active');
    } else if (slideId === 'slide-disc') {
        btnDisc.classList.add('active');
    }

    // 4. DÉCLENCHEMENT AUTOMATIQUE DE L'EXPLOSION SUR LE DERNIER SLIDE
    if (slideId === 'slide-fin') {
        // On attend 4,5 secondes (le temps que le message de remerciement apparaisse)
        setTimeout(() => {
            // On vérifie qu'on est toujours sur le dernier slide au cas où on aurait changé de page entre temps
            if (document.getElementById('slide-fin').classList.contains('active')) {
                nextBtn.classList.add('btn-explode');
                createConfetti(nextBtn);
                
                setTimeout(() => {
                    nextBtn.style.display = 'none';
                }, 400);
            }
        }, 4500); // Délai en millisecondes (4500 = 4.5 secondes)
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('header-content').style.display = 'none';
});

// Fonction pour le bouton flottant (si on clique dessus avant la fin du minuteur)
function handleNextBtn() {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = slides.indexOf(currentSlide);
    const nextBtn = document.getElementById('next-btn');

    if (currentSlide.id === 'slide-fin') {
        // Si on clique manuellement, on déclenche l'explosion tout de suite
        nextBtn.classList.add('btn-explode');
        createConfetti(nextBtn);
        setTimeout(() => {
            nextBtn.style.display = 'none';
        }, 400);
    } 
    else if (currentIndex < slides.length - 1) {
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
        handleNextBtn();
    } 
    else if (event.key === 'ArrowLeft' && currentIndex > 0) {
        changeSlide(slides[currentIndex - 1].id);
    }
});

// --- FONCTION DE CRÉATION DES CONFETTIS ---
function createConfetti(element) {
    const colors = ['#7A1F2B', '#14213D', '#E7E3DC', '#ffffff'];
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = `${centerX}px`;
        confetti.style.top = `${centerY}px`;
        
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }

        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 150;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity - 50;

        confetti.animate([
            { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 1000,
            easing: 'cubic-bezier(0.25, 1, 0.5, 1)'
        });

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 2500);
    }
}