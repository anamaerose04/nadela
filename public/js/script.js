/**
 * Freelancer Portfolio - Scripts
 * Frontend JavaScript for premium animations & interactivity
 * 
 * Features:
 * - Particle system (canvas)
 * - Custom cursor
 * - Parallax effect
 * - Scroll reveal animations
 * - Button ripple effect
 * - Form focus animations
 * - Navbar scroll effects
 * - Mobile menu toggle
 * - Form validation & submission
 */

// ============================================
// DOM ELEMENTS
// ============================================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const particleCanvas = document.getElementById('particle-canvas');


// ============================================
// PARTICLE SYSTEM
// ============================================
class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.isMobile = window.innerWidth <= 768;
        this.particleCount = this.isMobile ? 25 : 60;
        this.maxConnections = 3;
        this.connectionDistance = 120;
        
        this.resize();
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => {
            this.isMobile = window.innerWidth <= 768;
            this.particleCount = this.isMobile ? 25 : 60;
            this.resize();
            this.init();
        });
    }
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            // Move particle
            p.x += p.vx;
            p.y += p.vy;
            
            // Wrap around edges
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
            if (p.y < 0) p.y = this.canvas.height;
            if (p.y > this.canvas.height) p.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 212, 255, ${p.opacity})`;
            this.ctx.fill();
            
            // Draw connections
            let connections = 0;
            for (let j = i + 1; j < this.particles.length; j++) {
                if (connections >= this.maxConnections) break;
                
                const p2 = this.particles[j];
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < this.connectionDistance) {
                    const opacity = (1 - dist / this.connectionDistance) * 0.15;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                    connections++;
                }
            }
        }
        
        requestAnimationFrame(() => this.animate());
    }
}

let particles = null;

function initParticles() {
    if (particleCanvas) {
        particles = new ParticleSystem(particleCanvas);
    }
}



// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
    const blobs = document.querySelectorAll('.blob');
    
    if (blobs.length === 0) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        
        blobs.forEach((blob, index) => {
            const speed = 0.03 + (index * 0.01);
            const yPos = scrollY * speed;
            blob.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ============================================
// BUTTON RIPPLE EFFECT
// ============================================
function initRippleEffect() {
    const buttons = document.querySelectorAll('.cta-button, .project-button, .submit-button');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

function openVideoModal(videoId, modal, iframe) {
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&showinfo=0&modestbranding=1`;
    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal(modal, iframe) {
    modal.classList.remove('visible');
    iframe.src = '';
    document.body.style.overflow = '';
}

function initVideoModal() {
    const modal = document.getElementById('video-modal');
    const iframe = document.getElementById('video-modal-iframe');
    const closeButton = document.getElementById('video-modal-close');
    const backdrop = modal ? modal.querySelector('.video-modal-backdrop') : null;
    const triggers = document.querySelectorAll('.video-card');

    if (!modal || !iframe || !closeButton || !backdrop || triggers.length === 0) return;

    triggers.forEach(card => {
        card.addEventListener('click', () => {
            const videoId = card.dataset.videoId;
            if (videoId) {
                openVideoModal(videoId, modal, iframe);
            }
        });
    });

    closeButton.addEventListener('click', () => closeVideoModal(modal, iframe));
    backdrop.addEventListener('click', () => closeVideoModal(modal, iframe));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('visible')) {
            closeVideoModal(modal, iframe);
        }
    });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
    // Add scroll-reveal class to elements that should animate
    const revealSelectors = [
        '.section-title',
        '.section-subtitle',
        '.project-card',
        '.about-text p',
        '.skills-section',
        '.skill-tag',
        '.form-group',
        '.footer p',
        '.footer .social-links'
    ];
    
    revealSelectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            if (!el.classList.contains('scroll-reveal')) {
                el.classList.add('scroll-reveal');
                const delay = Math.min((index % 6) + 1, 6);
                el.classList.add(`scroll-reveal-delay-${delay}`);
            }
        });
    });
    
    // Create intersection observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// FORM FOCUS ANIMATIONS
// ============================================
function initFormFocus() {
    const formGroups = document.querySelectorAll('.form-group');
    const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.closest('.form-group').classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.closest('.form-group').classList.remove('focused');
        });
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class for glassmorphism
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// MOBILE MENU TOGGLE (Preserved)
// ============================================
function initMobileMenu() {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    navLinksItems.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ============================================
// SMOOTH SCROLLING (Preserved)
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// FORM VALIDATION (Preserved)
// ============================================
function validateForm(name, email, message) {
    const errors = [];
    
    if (!name || name.trim().length < 2) {
        errors.push('Name must be at least 2 characters long');
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('Please enter a valid email address');
    }
    
    if (!message || message.trim().length < 10) {
        errors.push('Message must be at least 10 characters long');
    }
    
    return errors;
}

// ============================================
// CONTACT FORM SUBMISSION (Preserved)
// ============================================
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const submitButton = contactForm.querySelector('.submit-button');
    
    const errors = validateForm(name, email, message);
    
    if (errors.length > 0) {
        showFormMessage(errors.join('. '), 'error');
        return;
    }
    
    // Create email body with form information
    const emailBody = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    
    // Create Gmail compose URL
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=juanmarkus.nadela@gmail.com&su=New%20Message%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(emailBody)}`;
    
    // Open Gmail compose in a new tab
    window.open(gmailUrl, '_blank');
    
    // Show success message
    showFormMessage('Redirecting to Gmail... Please fill in your recipient email and send!', 'success');
    
    // Reset form
    contactForm.reset();
}

// ============================================
// SHOW FORM MESSAGE (Preserved)
// ============================================
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = 'form-message';
    
    if (type === 'success') {
        formMessage.classList.add('success');
    } else if (type === 'error') {
        formMessage.classList.add('error');
    }
    
    setTimeout(() => {
        formMessage.className = 'form-message';
    }, 5000);
}

// ============================================
// SCROLL TO TOP BUTTON (Preserved)
// ============================================
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '↑';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background-color: var(--accent-color, #00d4ff);
        color: var(--bg-primary, #121212);
        border: none;
        border-radius: 50%;
        font-size: 24px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    document.body.appendChild(scrollBtn);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });
    
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// INITIALIZE ALL FUNCTIONS
// ============================================
function init() {
    // New animation functions
    initParticles();

    initParallax();
    initRippleEffect();
    initScrollReveal();
    initVideoModal();
    initFormFocus();
    initNavbarScroll();
    
    // Preserved functionality
    initMobileMenu();
    initSmoothScroll();
    initScrollToTop();
    
    // Form submission handler
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    console.log('Portfolio initialized with premium animations!');
}

// Run initialization when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
