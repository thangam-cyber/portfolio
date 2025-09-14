// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Function to scroll to contact section
function scrollToContact() {
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
}

// Function to scroll to projects section
function scrollToProjects() {
    const projectsSection = document.getElementById('projects');
    projectsSection.scrollIntoView({ behavior: 'smooth' });
}

// Parallax effect for background elements
function handleParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-sphere, .wireframe-dna, .security-icon');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.2 + (index * 0.1);
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
}

// Throttle function for performance
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply parallax effect on scroll
window.addEventListener('scroll', throttle(handleParallax, 16));

// Dynamic particle generation
function createParticles() {
    const particlesContainer = document.querySelector('.particles-container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--primary-cyan);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particle-float ${3 + Math.random() * 4}s linear infinite;
            animation-delay: ${Math.random() * 2}s;
            opacity: ${0.3 + Math.random() * 0.7};
        `;
        particlesContainer.appendChild(particle);
    }
}

// CSS animation for particles
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particle-float {
        0% {
            transform: translateY(100vh) translateX(0);
        }
        100% {
            transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px);
        }
    }
`;
document.head.appendChild(particleStyle);

// Initialize particles
createParticles();

// Glowing cursor effect
// Custom cursor removed as requested

// Matrix rain effect enhancement
function enhanceMatrixRain() {
    const matrixRain = document.querySelector('.matrix-rain');
    const binaryChars = ['0', '1', '01', '10', '101', '010', '110', '001'];
    let matrixContent = '';
    
    for (let i = 0; i < 100; i++) {
        const char = binaryChars[Math.floor(Math.random() * binaryChars.length)];
        matrixContent += `<span style="
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            color: var(--primary-gold);
            opacity: ${0.1 + Math.random() * 0.3};
            font-family: monospace;
            font-size: ${0.8 + Math.random() * 0.4}rem;
            animation: matrix-fall ${10 + Math.random() * 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        ">${char}</span>`;
    }
    
    matrixRain.innerHTML = matrixContent;
}

// Enhanced matrix effect
enhanceMatrixRain();

// Contact form handling
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Simple validation
    if (name && email && message) {
        // Create success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--glass-bg);
            border: 1px solid var(--primary-cyan);
            border-radius: 15px;
            padding: 2rem;
            text-align: center;
            z-index: 10000;
            backdrop-filter: blur(10px);
            animation: fadeIn 0.5s ease-out;
        `;
        successMsg.innerHTML = `
            <h3 style="color: var(--primary-gold); margin-bottom: 1rem;">Message Sent!</h3>
            <p style="color: var(--text-secondary);">Thank you for reaching out. I'll get back to you soon!</p>
        `;
        
        document.body.appendChild(successMsg);
        
        // Remove message after 3 seconds
        setTimeout(() => {
            successMsg.remove();
        }, 3000);
        
        // Clear form
        this.reset();
    } else {
        alert('Please fill in all fields.');
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.8s ease-out forwards';
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.glass-panel, .project-card, .platform-card, .skill-badge').forEach(element => {
    observer.observe(element);
});

// Active navigation link highlighting
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.pageYOffset >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styles
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-link.active {
        color: var(--primary-cyan) !important;
        text-shadow: 0 0 10px var(--glow-cyan) !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(activeStyle);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or overlays
        const overlays = document.querySelectorAll('.overlay');
        overlays.forEach(overlay => overlay.remove());
    }
});

// Performance optimization: Lazy load background effects
const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (reduceMotionQuery.matches) {
    // Disable animations for users who prefer reduced motion
    const style = document.createElement('style');
    style.textContent = `
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

// Initialize all enhanced features
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔐 M. Thangamani Cybersecurity Portfolio Loaded');
    console.log('🚀 All systems operational');
});

// Add typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Apply typing effect on page load
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});