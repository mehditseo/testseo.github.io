// Gestion du scroll smooth et des animations
document.addEventListener('DOMContentLoaded', function() {
    
    // Animation des éléments lors du scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer tous les cards et features
    document.querySelectorAll('.card, .feature').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });

    // Smooth scroll pour les liens internes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Suivi du scroll pour la navigation
    updateNavigation();
    window.addEventListener('scroll', updateNavigation);
});

// Fonction pour mettre à jour l'état actif de la navigation
function updateNavigation() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.removeAttribute('aria-current');
        if (link.getAttribute('href') === '#' + current || (current === '' && link.getAttribute('href') === '/')) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

// Optimisation des performances
if ('loading' in HTMLImageElement.prototype) {
    // Le navigateur supporte le lazy loading
    document.querySelectorAll('img').forEach(img => {
        img.loading = 'lazy';
    });
} else {
    // Fallback pour les anciens navigateurs
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Analytics - Remplacer par votre code Google Analytics ou autre
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'event_category': category,
            'event_label': label
        });
    }
}

// Suivi des clics sur les boutons CTA
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        trackEvent('engagement', 'cta_click', this.textContent);
    });
});

// Suivi des clics sur les liens des tutoriels
document.querySelectorAll('.card a').forEach(link => {
    link.addEventListener('click', function() {
        trackEvent('tutorial', 'tutorial_click', this.textContent);
    });
});

console.log('Site SEO chargé avec succès!');
