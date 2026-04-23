// ===== Header transparente no scroll =====
window.addEventListener("scroll", function () {
    document.querySelector('#header').classList.toggle('rol', window.scrollY > 0);
});

// ===== Fade-in das seções ao scrollar =====
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    },
    { threshold: 0.12 }
);
sections.forEach(section => observer.observe(section));

// ===== Efeito digitando na Home =====
const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan    = document.querySelector(".cursor");
const textArray     = [" Cultura", " Estudo", " Desenvolvimento", " Sustentabilidade"];
const typingDelay   = 150;
const erasingDelay  = 80;
const newTextDelay  = 1800;
let textArrayIndex  = 0;
let charIndex       = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if (!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex = (textArrayIndex + 1) % textArray.length;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (textArray.length) setTimeout(type, newTextDelay + 250);
});

// ===== Menu Mobile =====
function toggleMenu() {
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.querySelector('.menu-overlay');
    const btn     = document.querySelector('.menu-btn');
    const isOpen  = navMenu.classList.toggle("open");
    overlay.classList.toggle("open", isOpen);
    btn.classList.toggle("open", isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
}

function closeMenu() {
    const navMenu = document.getElementById('nav-menu');
    const overlay = document.querySelector('.menu-overlay');
    const btn     = document.querySelector('.menu-btn');
    navMenu.classList.remove("open");
    overlay.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute('aria-expanded', 'false');
}

// Fecha menu ao pressionar ESC
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
});

// ===== Zoom nas imagens da seção Sobre Nós =====
document.querySelectorAll(".about2-images div").forEach(imgDiv => {
    imgDiv.addEventListener("click", () => imgDiv.classList.toggle("expandido"));
});

// Fecha imagem expandida ao clicar fora
document.addEventListener("click", e => {
    const expanded = document.querySelector(".about2-images div.expandido");
    if (expanded && !expanded.contains(e.target)) {
        expanded.classList.remove("expandido");
    }
});

// ===== Carrossel – Nossa História =====
const carouselItems = document.querySelectorAll('.carousel-item');
const mainCaption   = document.getElementById('main-caption');
const dotsContainer = document.querySelector('.carousel-dots');
let currentIndex    = 0;
let autoTimer;

// Cria os dots dinamicamente
carouselItems.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dot.setAttribute('aria-label', `Ver imagem ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
});

function updateCarousel() {
    const total = carouselItems.length;
    carouselItems.forEach(item => item.classList.remove('left', 'center', 'right'));

    const leftIndex  = (currentIndex - 1 + total) % total;
    const rightIndex = (currentIndex + 1) % total;

    carouselItems[leftIndex].classList.add('left');
    carouselItems[currentIndex].classList.add('center');
    carouselItems[rightIndex].classList.add('right');

    // Atualiza legenda
    if (mainCaption) {
        mainCaption.textContent = carouselItems[currentIndex].dataset.caption || '';
    }

    // Atualiza dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
    });
}

function goTo(index) {
    currentIndex = index;
    updateCarousel();
    resetAuto();
}

carouselItems.forEach(item => {
    item.addEventListener('click', () => {
        if (item.classList.contains('left')) {
            currentIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
        } else if (item.classList.contains('right')) {
            currentIndex = (currentIndex + 1) % carouselItems.length;
        }
        updateCarousel();
        resetAuto();
    });
});

function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
        currentIndex = (currentIndex + 1) % carouselItems.length;
        updateCarousel();
    }, 4500);
}

updateCarousel();
resetAuto();
