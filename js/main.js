'use strict';

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('nav-open');

        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';
    });
}


// SMOOTH SCROLL AND MOBILE MENU
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
        const targetId = link.getAttribute('href');
        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar
            ? navbar.offsetHeight
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            navbarHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });

        if (navLinks && navLinks.classList.contains('nav-open')) {
            navLinks.classList.remove('nav-open');

            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});


// ACTIVE NAVBAR LINK
const sections = document.querySelectorAll('section[id]');
const navigationLinks = document.querySelectorAll('.nav-links a');

function updateActiveNavigation() {
    const scrollPosition = window.scrollY + 150;

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute('id');
        }
    });

    navigationLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveNavigation);
window.addEventListener('load', updateActiveNavigation);


// REVEAL ANIMATION
const observerOptions = {
    threshold: 0.12
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll(
    '.skill-card, .project-card, .certificate-card, .contact-card'
).forEach(element => {
    element.classList.add('reveal');
    observer.observe(element);
});