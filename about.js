// About Page JavaScript

// Initialize animations on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add scroll animations for about page elements
    const aboutCards = document.querySelectorAll('.slide-up');
    const missionCard = document.querySelector('.mission-card');
    const developerCard = document.querySelector('.developer-card');
    
    // Set initial state for animations
    aboutCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        card.style.transitionDelay = `${index * 0.2}s`;
    });
    
    if (missionCard) {
        missionCard.style.opacity = '0';
        missionCard.style.transition = 'opacity 1s ease';
    }
    
    if (developerCard) {
        developerCard.style.opacity = '0';
        developerCard.style.transition = 'opacity 1s ease';
    }
    
    // Intersection Observer for about page
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all animated elements
    aboutCards.forEach(card => aboutObserver.observe(card));
    
    // Observe mission and developer cards with delay
    setTimeout(() => {
        if (missionCard) {
            missionCard.style.opacity = '1';
        }
        if (developerCard) {
            developerCard.style.opacity = '1';
        }
    }, 500);
    
    // Add hover effects to tech stack items
    const techItems = document.querySelectorAll('.tech-item');
    techItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', () => {
            const icon = item.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1)';
            }
        });
    });
    
    // Feature highlights interactive effect
    const featureHighlights = document.querySelectorAll('.feature-highlight');
    featureHighlights.forEach(feature => {
        feature.addEventListener('click', () => {
            // Toggle active state
            featureHighlights.forEach(f => f.classList.remove('active'));
            feature.classList.add('active');
            
            // Add pulse effect
            feature.style.animation = 'pulse 0.5s ease';
            setTimeout(() => {
                feature.style.animation = '';
            }, 500);
        });
    });
    
    // Future enhancements counter animation
    const futureItems = document.querySelectorAll('.future-item');
    futureItems.forEach((item, index) => {
        item.style.setProperty('--animation-order', index);
        item.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Developer card interactive effect
    if (developerCard) {
        developerCard.addEventListener('mouseenter', () => {
            developerCard.style.transform = 'translateY(-10px)';
            developerCard.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
        });
        
        developerCard.addEventListener('mouseleave', () => {
            developerCard.style.transform = 'translateY(0)';
            developerCard.style.boxShadow = 'var(--shadow)';
        });
    }
    
    // Problem list animation
    const problemItems = document.querySelectorAll('.problem-list li');
    problemItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        item.style.transitionDelay = `${index * 0.2}s`;
        
        // Observe when in view
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, { threshold: 0.1 });
        
        itemObserver.observe(item);
    });
});

// Smooth scroll for anchor links in about page
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Theme consistency for about page
const aboutThemeToggle = document.querySelector('.theme-toggle');
if (aboutThemeToggle) {
    aboutThemeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Update localStorage
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

// Load saved theme
const savedAboutTheme = localStorage.getItem('theme');
if (savedAboutTheme === 'dark') {
    document.body.classList.add('dark-mode');
}

// Print-friendly version for project submission
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        alert('Printing optimized version for project submission...');
        window.print();
    }
});

// Easter egg for developer card
let clickCount = 0;
const developerCard = document.querySelector('.developer-card');
if (developerCard) {
    developerCard.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 3) {
            const quote = developerCard.querySelector('.developer-quote');
            if (quote) {
                const originalText = quote.textContent;
                quote.textContent = "🚀 Building the future of transparent transportation!";
                quote.style.color = 'var(--primary)';
                
                setTimeout(() => {
                    quote.textContent = originalText;
                    quote.style.color = '';
                }, 3000);
            }
            clickCount = 0;
        }
    });
}