// // Elements
// const navWrap = document.getElementById('navWrap');
// const navHighlight = document.getElementById('navHighlight');
// const navItems = document.querySelectorAll('.nav-item');
// const autoMeter = document.getElementById('autoMeter');
// const hamburger = document.getElementById('hamburger');
// const mobileMenu = document.getElementById('mobileMenu');
// const mobileAutoToggle = document.getElementById('mobileAutoToggle');
// const mobileAutoSub = document.getElementById('mobileAutoSub');
// const scrollProgress = document.getElementById('scrollProgress');
// const themeToggle = document.getElementById('themeToggle');
// const body = document.body;

// // Smooth scroll to section
// function scrollToId(id){
//     const el = document.getElementById(id);
//     if(!el) return;
//     const rect = el.getBoundingClientRect();
//     const absoluteY = window.pageYOffset + rect.top;
//     const offset = Math.max(8, parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72);
//     window.scrollTo({ top: absoluteY - offset, behavior: 'smooth' });
//     closeMobile();
// }

// // Highlight follow
// function updateHighlight(el){
//     if(!navHighlight || !el) return;
//     const rect = el.getBoundingClientRect();
//     const navRect = document.querySelector('.nav-links').getBoundingClientRect();
//     navHighlight.style.width = rect.width + 'px';
//     navHighlight.style.left = (rect.left - navRect.left) + 'px';
//     navHighlight.style.opacity = '1';
// }
// function resetHighlight(){ navHighlight.style.opacity = '0'; }

// navItems.forEach(item=>{
//     item.addEventListener('mouseenter', ()=> updateHighlight(item));
//     item.addEventListener('mouseleave', ()=> resetHighlight());
//     // keyboard support: Enter / Space
//     item.addEventListener('keydown', (e)=>{
//         if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
//     });
// });

// // Mega menu hover behavior
// if(autoMeter){
//     autoMeter.addEventListener('mouseenter', ()=> {
//         autoMeter.classList.add('open');
//         autoMeter.setAttribute('aria-expanded','true');
//     });
//     autoMeter.addEventListener('mouseleave', ()=> {
//         autoMeter.classList.remove('open');
//         autoMeter.setAttribute('aria-expanded','false');
//     });

//     // for keyboard users: toggle on Enter/Space
//     autoMeter.addEventListener('keydown', (e)=>{
//         if(e.key === 'Enter' || e.key === ' '){
//             e.preventDefault();
//             const now = autoMeter.classList.toggle('open');
//             autoMeter.setAttribute('aria-expanded', now ? 'true' : 'false');
//         }
//     });

//     // handle clicking mega menu items
//     autoMeter.querySelectorAll('.mega-menu-item').forEach(it=>{
//         it.addEventListener('click', ()=> {
//             const t = it.getAttribute('data-target');
//             if(t) scrollToId(t);
//             autoMeter.classList.remove('open');
//             autoMeter.setAttribute('aria-expanded','false');
//         });
//     });
// }

// // Mobile menu toggle
// function openMobile(){ 
//     hamburger.classList.add('open'); 
//     hamburger.setAttribute('aria-expanded','true'); 
//     mobileMenu.classList.add('open'); 
//     mobileMenu.setAttribute('aria-hidden','false'); 
// }

// function closeMobile(){ 
//     hamburger.classList.remove('open'); 
//     hamburger.setAttribute('aria-expanded','false'); 
//     mobileMenu.classList.remove('open'); 
//     mobileMenu.setAttribute('aria-hidden','true'); 
//     mobileAutoSub.style.display = 'none'; 
//     mobileAutoSub.setAttribute('aria-hidden','true'); 
//     mobileAutoToggle.setAttribute('aria-expanded','false'); 
// }

// hamburger.addEventListener('click', ()=> mobileMenu.classList.contains('open') ? closeMobile() : openMobile() );

// mobileAutoToggle.addEventListener('click', ()=>{
//     const showing = mobileAutoSub.style.display === 'block';
//     mobileAutoSub.style.display = showing ? 'none' : 'block';
//     mobileAutoSub.setAttribute('aria-hidden', showing ? 'true' : 'false');
//     mobileAutoToggle.setAttribute('aria-expanded', showing ? 'false' : 'true');
// });

// document.querySelectorAll('[data-target]').forEach(el=>{
//     el.addEventListener('click', (e)=>{
//         const t = el.getAttribute('data-target');
//         if(t){ e.preventDefault(); scrollToId(t); }
//     });
// });

// // Close mega menu when clicking outside
// document.addEventListener('click', (e)=>{
//     if(!e.target.closest('.nav')) {
//         if(autoMeter){ autoMeter.classList.remove('open'); autoMeter.setAttribute('aria-expanded','false'); }
//     }
// });

// // Shrink navbar and update scroll progress
// window.addEventListener('scroll', ()=>{
//     if(window.scrollY > 40) navWrap.classList.add('shrink'); else navWrap.classList.remove('shrink');

//     const winH = window.innerHeight;
//     const docH = document.documentElement.scrollHeight;
//     const sc = window.pageYOffset;
//     const pct = (sc / (docH - winH)) * 100;
//     scrollProgress.style.width = Math.min(100, Math.max(0, pct)) + '%';
// });

// // Intersection observer for .demo (small entrance)
// const io = new IntersectionObserver((entries)=>{
//     entries.forEach(en => { if(en.isIntersecting) en.target.classList.add('in-view'); });
// }, { threshold: 0.12 });
// document.querySelectorAll('.slide-in').forEach(s => io.observe(s));

// // keyboard: ESC closes mobile and mega menu
// document.addEventListener('keydown', (e)=> {
//     if(e.key === 'Escape'){ closeMobile(); if(autoMeter){ autoMeter.classList.remove('open'); autoMeter.setAttribute('aria-expanded','false'); } }
// });

// // mobile close on resize
// window.addEventListener('resize', ()=> {
//     const navLinks = document.getElementById('navLinks');
//     if(getComputedStyle(navLinks).display !== 'none') closeMobile();
// });

// // brand click
// document.getElementById('brandBtn').addEventListener('click', (e)=> { e.preventDefault(); scrollToId('home'); });

// // Theme toggle functionality
// themeToggle.addEventListener('click', () => {
//     document.documentElement.classList.toggle('light');
//     localStorage.setItem('tm-theme', document.documentElement.classList.contains('light') ? 'light' : 'dark');
// });

// // Load saved theme
// const saved = localStorage.getItem('tm-theme');
// if(saved === 'light') { document.documentElement.classList.add('light'); }

// // make mega menu items keyboard tabbable
// document.querySelectorAll('.mega-menu-item').forEach(it => it.setAttribute('tabindex','0') );
// True Meter - Main JavaScript File
// Make sure variables are only declared once globally

// Check if variables already exist
if (typeof window.tmVariablesLoaded === 'undefined') {
    // Elements - use let instead of const for flexibility
    window.navWrap = document.getElementById('navWrap');
    window.navHighlight = document.getElementById('navHighlight');
    window.navItems = document.querySelectorAll('.nav-item');
    window.autoMeter = document.getElementById('autoMeter');
    window.hamburger = document.getElementById('hamburger');
    window.mobileMenu = document.getElementById('mobileMenu');
    window.mobileAutoToggle = document.getElementById('mobileAutoToggle');
    window.mobileAutoSub = document.getElementById('mobileAutoSub');
    window.scrollProgress = document.getElementById('scrollProgress');
    window.themeToggle = document.getElementById('themeToggle');
    window.body = document.body;
    
    // Mark as loaded
    window.tmVariablesLoaded = true;
}

// Use the window variables or local fallbacks
const navWrap = window.navWrap || document.getElementById('navWrap');
const navHighlight = window.navHighlight || document.getElementById('navHighlight');
const navItems = window.navItems || document.querySelectorAll('.nav-item');
const autoMeter = window.autoMeter || document.getElementById('autoMeter');
const hamburger = window.hamburger || document.getElementById('hamburger');
const mobileMenu = window.mobileMenu || document.getElementById('mobileMenu');
const mobileAutoToggle = window.mobileAutoToggle || document.getElementById('mobileAutoToggle');
const mobileAutoSub = window.mobileAutoSub || document.getElementById('mobileAutoSub');
const scrollProgress = window.scrollProgress || document.getElementById('scrollProgress');
const themeToggle = window.themeToggle || document.getElementById('themeToggle');
const body = window.body || document.body;

// Smooth scroll to section
function scrollToId(id){
    const el = document.getElementById(id);
    if(!el) {
        console.warn(`Element with id "${id}" not found`);
        return;
    }
    const rect = el.getBoundingClientRect();
    const absoluteY = window.pageYOffset + rect.top;
    const offset = Math.max(8, parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72);
    window.scrollTo({ top: absoluteY - offset, behavior: 'smooth' });
    closeMobile();
}

// Highlight follow
function updateHighlight(el){
    if(!navHighlight || !el) return;
    const navLinks = document.querySelector('.nav-links');
    if(!navLinks) return;
    const rect = el.getBoundingClientRect();
    const navRect = navLinks.getBoundingClientRect();
    navHighlight.style.width = rect.width + 'px';
    navHighlight.style.left = (rect.left - navRect.left) + 'px';
    navHighlight.style.opacity = '1';
}

function resetHighlight(){ 
    if(navHighlight) navHighlight.style.opacity = '0'; 
}

if(navItems && navItems.length > 0){
    navItems.forEach(item=>{
        item.addEventListener('mouseenter', ()=> updateHighlight(item));
        item.addEventListener('mouseleave', ()=> resetHighlight());
        // keyboard support: Enter / Space
        item.addEventListener('keydown', (e)=>{
            if(e.key === 'Enter' || e.key === ' ') { 
                e.preventDefault(); 
                item.click(); 
            }
        });
    });
}

// Mega menu hover behavior
if(autoMeter){
    autoMeter.addEventListener('mouseenter', ()=> {
        autoMeter.classList.add('open');
        autoMeter.setAttribute('aria-expanded','true');
    });
    
    autoMeter.addEventListener('mouseleave', ()=> {
        autoMeter.classList.remove('open');
        autoMeter.setAttribute('aria-expanded','false');
    });

    // for keyboard users: toggle on Enter/Space
    autoMeter.addEventListener('keydown', (e)=>{
        if(e.key === 'Enter' || e.key === ' '){
            e.preventDefault();
            const now = autoMeter.classList.toggle('open');
            autoMeter.setAttribute('aria-expanded', now ? 'true' : 'false');
        }
    });

    // handle clicking mega menu items
    const megaMenuItems = autoMeter.querySelectorAll('.mega-menu-item');
    if(megaMenuItems.length > 0){
        megaMenuItems.forEach(it=>{
            it.addEventListener('click', ()=> {
                const t = it.getAttribute('data-target');
                if(t) scrollToId(t);
                autoMeter.classList.remove('open');
                autoMeter.setAttribute('aria-expanded','false');
            });
        });
    }
}

// Mobile menu functions
function openMobile(){ 
    if(hamburger) hamburger.classList.add('open'); 
    if(hamburger) hamburger.setAttribute('aria-expanded','true'); 
    if(mobileMenu) mobileMenu.classList.add('open'); 
    if(mobileMenu) mobileMenu.setAttribute('aria-hidden','false'); 
}

function closeMobile(){ 
    if(hamburger) hamburger.classList.remove('open'); 
    if(hamburger) hamburger.setAttribute('aria-expanded','false'); 
    if(mobileMenu) mobileMenu.classList.remove('open'); 
    if(mobileMenu) mobileMenu.setAttribute('aria-hidden','true'); 
    if(mobileAutoSub) mobileAutoSub.style.display = 'none'; 
    if(mobileAutoSub) mobileAutoSub.setAttribute('aria-hidden','true'); 
    if(mobileAutoToggle) mobileAutoToggle.setAttribute('aria-expanded','false'); 
}

// Mobile menu toggle
if(hamburger && mobileMenu){
    hamburger.addEventListener('click', ()=> {
        mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
    });
}

// Mobile auto submenu toggle
if(mobileAutoToggle && mobileAutoSub){
    mobileAutoToggle.addEventListener('click', ()=>{
        const showing = mobileAutoSub.style.display === 'block';
        mobileAutoSub.style.display = showing ? 'none' : 'block';
        mobileAutoSub.setAttribute('aria-hidden', showing ? 'true' : 'false');
        mobileAutoToggle.setAttribute('aria-expanded', showing ? 'false' : 'true');
    });
}

// Data-target click handlers
document.querySelectorAll('[data-target]').forEach(el=>{
    el.addEventListener('click', (e)=>{
        const t = el.getAttribute('data-target');
        if(t){ 
            e.preventDefault(); 
            scrollToId(t); 
        }
    });
});

// Close mega menu when clicking outside
document.addEventListener('click', (e)=>{
    if(!e.target.closest('.nav')) {
        if(autoMeter){ 
            autoMeter.classList.remove('open'); 
            autoMeter.setAttribute('aria-expanded','false'); 
        }
    }
});

// Shrink navbar and update scroll progress
window.addEventListener('scroll', ()=>{
    if(navWrap){
        if(window.scrollY > 40) navWrap.classList.add('shrink'); 
        else navWrap.classList.remove('shrink');
    }

    if(scrollProgress){
        const winH = window.innerHeight;
        const docH = document.documentElement.scrollHeight;
        const sc = window.pageYOffset;
        const pct = (sc / (docH - winH)) * 100;
        scrollProgress.style.width = Math.min(100, Math.max(0, pct)) + '%';
    }
});

// Intersection observer for .demo (small entrance)
const io = new IntersectionObserver((entries)=>{
    entries.forEach(en => { 
        if(en.isIntersecting) en.target.classList.add('in-view'); 
    });
}, { threshold: 0.12 });

document.querySelectorAll('.slide-in').forEach(s => io.observe(s));

// keyboard: ESC closes mobile and mega menu
document.addEventListener('keydown', (e)=> {
    if(e.key === 'Escape'){ 
        closeMobile(); 
        if(autoMeter){ 
            autoMeter.classList.remove('open'); 
            autoMeter.setAttribute('aria-expanded','false'); 
        } 
    }
});

// mobile close on resize
window.addEventListener('resize', ()=> {
    const navLinks = document.getElementById('navLinks');
    if(!navLinks) return;
    if(getComputedStyle(navLinks).display !== 'none') closeMobile();
});

// brand click
const brandBtn = document.getElementById('brandBtn');
if(brandBtn){
    brandBtn.addEventListener('click', (e)=> { 
        e.preventDefault(); 
        scrollToId('home'); 
    });
}

// Theme toggle functionality
if(themeToggle){
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('light');
        localStorage.setItem('tm-theme', 
            document.documentElement.classList.contains('light') ? 'light' : 'dark'
        );
    });
}

// Load saved theme
const saved = localStorage.getItem('tm-theme');
if(saved === 'light') { 
    document.documentElement.classList.add('light'); 
}

// make mega menu items keyboard tabbable
if(autoMeter){
    const megaItems = autoMeter.querySelectorAll('.mega-menu-item');
    megaItems.forEach(it => {
        if(it.getAttribute('tabindex') !== '0') {
            it.setAttribute('tabindex','0');
        }
    });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚕 True Meter Navigation Initialized');
    
    // Check if all required elements exist
    const requiredElements = [
        { name: 'navWrap', element: navWrap },
        { name: 'hamburger', element: hamburger },
        { name: 'themeToggle', element: themeToggle }
    ];
    
    requiredElements.forEach(item => {
        if (!item.element) {
            console.warn(`⚠️ Element "${item.name}" not found`);
        }
    });
});

// Export functions to window if needed
window.scrollToId = scrollToId;
window.openMobile = openMobile;
window.closeMobile = closeMobile;
// Safety Tips Section Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Emergency SOS Button
    const emergencyBtn = document.querySelector('.emergency-btn');
    if (emergencyBtn) {
        emergencyBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to send an emergency alert? This will share your location with emergency contacts.')) {
                // Get current location
                if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(function(position) {
                        const lat = position.coords.latitude;
                        const lng = position.coords.longitude;
                        
                        // In a real app, this would send to server
                        alert(`Emergency alert sent!\nYour location: ${lat.toFixed(6)}, ${lng.toFixed(6)}\nAuthorities have been notified.`);
                        
                        // Visual feedback
                        emergencyBtn.innerHTML = '<i class="fas fa-check"></i> Alert Sent';
                        emergencyBtn.style.background = 'linear-gradient(135deg, #2ed573, #7bed9f)';
                        
                        // Reset after 5 seconds
                        setTimeout(() => {
                            emergencyBtn.innerHTML = '<i class="fas fa-sos"></i> Emergency SOS';
                            emergencyBtn.style.background = 'linear-gradient(135deg, #ff6b6b, #ff4757)';
                        }, 5000);
                    }, function(error) {
                        alert('Could not get your location. Please enable location services.');
                    });
                } else {
                    alert('Geolocation is not supported by your browser.');
                }
            }
        });
    }
    
    // Report Fraud Button
    const reportBtn = document.querySelector('.report-btn');
    if (reportBtn) {
        reportBtn.addEventListener('click', function() {
            // Open reporting modal or redirect
            window.open('https://transport.maharashtra.gov.in/complaint', '_blank');
        });
    }
    
    // Download Safety Guide Button
    const downloadBtn = document.querySelector('.download-btn');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            // Create and download PDF guide (simulated)
            const guideContent = `
                TRUE METER SAFETY GUIDE
                
                1. VERIFY METER
                - Check meter is reset before journey
                - Ensure display is visible
                - Note starting reading
                
                2. SAFETY TIPS
                - Share ride details with family
                - Note vehicle number
                - Sit in back seat
                - Trust your instincts
                
                3. EMERGENCY CONTACTS
                - Police: 100
                - Ambulance: 102
                - Women's Helpline: 1091
                - Fire: 101
                
                4. FRAUD REPORTING
                - Take photos of meter
                - Note driver details
                - Contact RTO: 1800-22-0110
                
                Stay Safe, Travel Smart!
            `;
            
            const blob = new Blob([guideContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'True-Meter-Safety-Guide.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            // Visual feedback
            downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded';
            downloadBtn.style.background = 'linear-gradient(135deg, #2ed573, #7bed9f)';
            
            setTimeout(() => {
                downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Safety Guide';
                downloadBtn.style.background = 'linear-gradient(135deg, var(--accent-b), #9775fa)';
            }, 3000);
        });
    }
    
    // Tips list hover effects
    const tipsItems = document.querySelectorAll('.tips-list li');
    tipsItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.tip-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.tip-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
    
    // Safety cards animation on scroll
    const safetyCards = document.querySelectorAll('.safety-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });
    
    safetyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
// Scroll animations for sections
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animation observers
    const fadeUpObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.style.animationDelay || '0s';
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, parseFloat(delay) * 1000);
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all animated elements
    document.querySelectorAll('.fade-up, .slide-in-right, .slide-in-left, .scale-in').forEach(el => {
        fadeUpObserver.observe(el);
    });
    
    // Step animation on scroll
    const stepObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.3 });
    
    document.querySelectorAll('.step-content').forEach(el => {
        el.style.opacity = '0';
        stepObserver.observe(el);
    });
    
    // CTA buttons hover effects
    const ctaButtons = document.querySelectorAll('.cta-btn');
    ctaButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click effects
        btn.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                top: ${y}px;
                left: ${x}px;
                pointer-events: none;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);
            
            // Button-specific actions
            if (this.classList.contains('primary')) {
                alert('📱 App Download - Coming Soon!\nStay tuned for mobile app release.');
            } else if (this.classList.contains('secondary')) {
                alert('▶️ Demo Video - Coming Soon!\nCheck back for video tutorials.');
            } else if (this.classList.contains('outline')) {
                // Create guide content
                const guide = document.createElement('div');
                guide.innerHTML = `
                    <div style="position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); 
                    background:var(--bg-2); padding:30px; border-radius:20px; z-index:10000;
                    border:2px solid var(--accent-a); max-width:500px; width:90%;">
                        <h3 style="margin-top:0; color:var(--gold)">📖 User Guide</h3>
                        <p style="color:var(--muted)">Learn how to use True Meter effectively:</p>
                        <ul style="text-align:left; color:var(--text)">
                            <li>Enable GPS before starting ride</li>
                            <li>Verify meter reading matches calculation</li>
                            <li>Report discrepancies using Report button</li>
                            <li>Save frequent routes for quick access</li>
                        </ul>
                        <button onclick="this.parentElement.remove()" 
                        style="margin-top:20px; padding:10px 20px; background:var(--accent-a); 
                        border:none; border-radius:8px; color:white; cursor:pointer">
                            Close Guide
                        </button>
                    </div>
                `;
                document.body.appendChild(guide);
            }
        });
    });
    
    // Benefit cards hover effect
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'rotate(10deg) scale(1.1)';
                icon.style.transition = 'transform 0.3s ease';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.benefit-icon');
            if (icon) {
                icon.style.transform = 'rotate(0) scale(1)';
            }
        });
    });
    
    // Tech progress bars animation
    const techItems = document.querySelectorAll('.tech-item');
    const techObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.progress-bar');
                if (progressBar) {
                    progressBar.style.width = progressBar.style.width; // Trigger animation
                }
            }
        });
    }, { threshold: 0.5 });
    
    techItems.forEach(item => techObserver.observe(item));
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);