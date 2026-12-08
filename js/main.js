'use strict';

// ── DOM Elements ──────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const navbar = document.getElementById('navbar');

// ── Hamburger Menu Toggle ─────────────────────────────────────
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('nav-open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
}

// ── Smooth Scroll for Navigation Links ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    if (!href || href === '#') return;

    const target = document.getElementById(href.substring(1));

    if (!target) return;

    e.preventDefault();

    // Scroll to the selected section
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;

    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });

    // Update URL without jumping
    history.replaceState(null, '', href);

    // Close mobile menu
    if (navLinks && navLinks.classList.contains('nav-open')) {
      navLinks.classList.remove('nav-open');

      if (hamburger) {
        hamburger.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// ── Contact Form Validation ───────────────────────────────────
function validateForm(form) {
  const errors = [];

  ['name', 'email', 'message'].forEach(field => {
    const errorEl = document.getElementById(field + '-error');

    if (errorEl) {
      errorEl.textContent = '';
    }

    const el = form.elements[field];

    if (!el || !el.value.trim()) {
      const label =
        field.charAt(0).toUpperCase() + field.slice(1);

      errors.push({
        fieldId: field,
        msg: `${label} is required.`
      });
    }
  });

  return errors;
}

const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const errors = validateForm(contactForm);

    if (errors.length === 0) {
      contactForm.reset();

      if (formSuccess) {
        formSuccess.hidden = false;
      }
    } else {
      if (formSuccess) {
        formSuccess.hidden = true;
      }

      errors.forEach(({ fieldId, msg }) => {
        const errorEl =
          document.getElementById(fieldId + '-error');

        if (errorEl) {
          errorEl.textContent = msg;
        }
      });
    }
  });
}

// ── AOS: Animate On Scroll ────────────────────────────────────
(function initAOS() {
  const aosElements = document.querySelectorAll('[data-aos]');

  if (
    !aosElements.length ||
    !('IntersectionObserver' in window)
  ) {
    aosElements.forEach(el => {
      el.classList.add('aos-animate');
    });

    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  aosElements.forEach(el => observer.observe(el));
})();

// ── Scroll Spy: Active Navbar Link ────────────────────────────
(function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  function onScroll() {
    let current = '';

    const navbarHeight = navbar ? navbar.offsetHeight : 0;

    sections.forEach(section => {
      if (
        window.scrollY >=
        section.offsetTop - navbarHeight - 10
      ) {
        current = section.id;
      }
    });

    navItems.forEach(link => {
      const isActive =
        link.getAttribute('href') === `#${current}`;

      link.classList.toggle('active', isActive);
    });
  }

  window.addEventListener('scroll', onScroll, {
    passive: true
  });

  window.addEventListener('resize', onScroll);

  onScroll();
})();