document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.navbar ul');

    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // FAQ collapsable functionality
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
});

// Hero section logo animation
document.addEventListener('DOMContentLoaded', () => {
    const heroLogo = document.querySelector('.hero-logo');
    if (heroLogo) {
        heroLogo.style.opacity = 0;
        heroLogo.style.transform = 'scale(0.8)';
        setTimeout(() => {
            heroLogo.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            heroLogo.style.opacity = 1;
            heroLogo.style.transform = 'scale(1)';
        }, 500);
    }
});