// =============================================
// NAVBAR: scroll shadow & active link highlight
// =============================================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Scroll shadow
  if (window.scrollY > 20) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  // Active nav highlight
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// =============================================
// MOBILE NAV TOGGLE
// =============================================
const navToggle = document.getElementById('nav-toggle');
const navLinksContainer = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
});

// Close mobile nav when a link is clicked
navLinksContainer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksContainer.classList.remove('open');
  });
});

// =============================================
// SCROLL REVEAL ANIMATION
// =============================================
const revealElements = document.querySelectorAll(
  '.about-card, .skill-category, .timeline-item, .project-card, ' +
  '.edu-item, .cert-card, .soft-card, .contact-card, ' +
  '.about-text, .section-header'
);

revealElements.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger effect: delay each element slightly
      const siblings = entry.target.parentElement ? 
        [...entry.target.parentElement.children].filter(c => c.classList.contains('reveal')) : [];
      const index = siblings.indexOf(entry.target);
      const delay = index * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// =============================================
// SMOOTH SCROLL FOR HERO BUTTONS
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.offsetTop - 70;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// =============================================
// TYPING EFFECT FOR HERO TITLE (optional)
// =============================================
const roles = ['Aspiring Data Science Fresher', 'Power BI Enthusiast', 'Data Analyst', 'Python Developer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const heroTitle = document.querySelector('.hero-title');

function typeEffect() {
  if (!heroTitle) return;
  const currentRole = roles[roleIndex];
  if (isDeleting) {
    heroTitle.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    heroTitle.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }
  if (!isDeleting && charIndex === currentRole.length) {
    setTimeout(() => { isDeleting = true; }, 2000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  const speed = isDeleting ? 50 : 80;
  setTimeout(typeEffect, speed);
}
// Start typing after hero animations complete
setTimeout(typeEffect, 2000);
