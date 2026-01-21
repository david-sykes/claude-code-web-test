// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    init();
});

function init() {
    setupEventListeners();
}

function setupEventListeners() {
    // CTA Button click handler
    const ctaButton = document.getElementById('cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', handleCtaClick);
    }

    // Smooth scrolling for nav links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
}

function handleCtaClick() {
    alert('Welcome! Thanks for clicking.');
}

function handleNavClick(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}
