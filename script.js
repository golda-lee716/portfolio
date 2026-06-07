// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
    });
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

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

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.skill-category, .project-card, .stat-item, .experience-item, .contact-info, .contact-form');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Typing animation for hero title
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

// Initialize typing animation when page loads
window.addEventListener('load', () => {
    const titleLines = document.querySelectorAll('.title-line');
    const texts = ['Hello, I\'m', 'Kevin Ming', 'Senior Full Stack & AI Engineer'];
    
    titleLines.forEach((line, index) => {
        if (texts[index]) {
            setTimeout(() => {
                typeWriter(line, texts[index], 150);
            }, index * 500);
        }
    });
});

// Parallax effect for floating cards
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const floatingCards = document.querySelectorAll('.floating-card');
    
    floatingCards.forEach((card, index) => {
        const speed = 0.5 + (index * 0.1);
        card.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Skill items hover effect
document.querySelectorAll('.skill-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(10px) scale(1.05)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
    });
});

// Project cards 3D tilt effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        this.reset();
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Cursor trail effect with 5 persistent points
let mouseX = 0, mouseY = 0;
const trailPoints = [];
const trailCount = 5;

// Create 5 persistent trail points
for (let i = 0; i < trailCount; i++) {
    const trail = document.createElement('div');
    trail.style.cssText = `
        position: fixed;
        left: 0px;
        top: 0px;
        width: 16px;
        height: 16px;
        background: #6366f1;
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: ${0.8 - (i * 0.15)};
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(trail);
    trailPoints.push({
        element: trail,
        x: 0,
        y: 0
    });
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    // First point follows cursor
    trailPoints[0].x += (mouseX - trailPoints[0].x) * 0.2;
    trailPoints[0].y += (mouseY - trailPoints[0].y) * 0.2;
    trailPoints[0].element.style.left = trailPoints[0].x + 'px';
    trailPoints[0].element.style.top = trailPoints[0].y + 'px';
    
    // Other points follow the point in front of them
    for (let i = 1; i < trailCount; i++) {
        trailPoints[i].x += (trailPoints[i - 1].x - trailPoints[i].x) * 0.15;
        trailPoints[i].y += (trailPoints[i - 1].y - trailPoints[i].y) * 0.15;
        trailPoints[i].element.style.left = trailPoints[i].x + 'px';
        trailPoints[i].element.style.top = trailPoints[i].y + 'px';
    }
    
    requestAnimationFrame(animate);
}

// Start cursor trail animation
animate();

// Scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(45deg, #6366f1, #8b5cf6);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize scroll progress
createScrollProgress();

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Binary (0/1) background — pink & purple
function createParticles() {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'binary-bg';
    particleContainer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(particleContainer);

    const colors = [
        '236, 72, 153',
        '244, 114, 182',
        '219, 39, 119',
        '168, 85, 247',
        '192, 132, 252',
        '147, 51, 234',
    ];

    for (let i = 0; i < 120; i++) {
        const particle = document.createElement('span');
        const rgb = colors[Math.floor(Math.random() * colors.length)];
        const opacity = (Math.random() * 0.45 + 0.35).toFixed(2);
        const fontSize = (Math.random() * 5 + 7).toFixed(1);
        const duration = 3 + Math.random() * 5;
        const delay = Math.random() * 5;
        const glow = Math.min(parseFloat(opacity) + 0.25, 1).toFixed(2);

        particle.textContent = Math.random() < 0.5 ? '0' : '1';
        particle.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            font-family: Consolas, 'Courier New', monospace;
            font-size: ${fontSize}px;
            font-weight: 700;
            line-height: 1;
            color: rgba(${rgb}, ${opacity});
            text-shadow: 0 0 6px rgba(${rgb}, ${glow});
            animation: binaryFloat ${duration}s ease-in-out ${delay}s infinite;
            user-select: none;
        `;
        particleContainer.appendChild(particle);
    }
}

// Initialize particles
createParticles();
