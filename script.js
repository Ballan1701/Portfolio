/* ================================================
   PERSONAL PORTFOLIO WEBSITE - JAVASCRIPT
   Project ID: 26T-A-WD01
   Author: BALLAN S
   Version: 1.0
   ================================================ */

// ================================================
// DOM ELEMENT REFERENCES
// ================================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const backToTopBtn = document.getElementById('backToTop');
const body = document.body;

// ================================================
// HAMBURGER MENU FUNCTIONALITY
// ================================================

/**
 * Toggle mobile menu visibility
 */
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

/**
 * Close mobile menu
 */
function closeMenu() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}

// Event listener for hamburger menu button
if (hamburger) {
    hamburger.addEventListener('click', toggleMenu);
}

// ================================================
// SMOOTH SCROLLING & ACTIVE LINK HIGHLIGHTING
// ================================================

/**
 * Handle smooth scrolling for navigation links
 * Add smooth scroll behavior with offset for fixed navbar
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Close mobile menu
        closeMenu();
        
        // Get the target section
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            // Calculate offset (navbar height)
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navHeight;
            
            // Smooth scroll to target
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/**
 * Update active navigation link based on current scroll position
 */
function updateActiveLink() {
    const scrollPosition = window.scrollY + 100;
    
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// Update active link on scroll
window.addEventListener('scroll', updateActiveLink);

// Set initial active link
updateActiveLink();

// ================================================
// SCROLL REVEAL ANIMATIONS
// ================================================

/**
 * Observe elements and trigger animation when they come into view
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

/**
 * Add scroll reveal class to elements
 * Elements with this class will animate when scrolled into view
 */
const revealElements = document.querySelectorAll(
    '.skill-card, .project-card, .cert-card, .achievement-item, .stat-card'
);

revealElements.forEach(element => {
    element.classList.add('scroll-reveal');
    observer.observe(element);
});

// ================================================
// CERTIFICATION CARD DETAILS

const certModal = document.getElementById('certModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalContent = document.getElementById('modalContent');

const certCards = document.querySelectorAll('.cert-card.interactive');
certCards.forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-modal-title') || card.querySelector('h3')?.textContent || '';
        const description = card.getAttribute('data-modal-description') || card.querySelector('p')?.textContent || '';

        modalTitle.textContent = title;
        modalDescription.textContent = description;
        modalContent.innerHTML = '';

        const details = card.querySelectorAll('.detail-item');
        if (details.length > 0) {
            details.forEach(detail => {
                const label = detail.querySelector('.detail-label')?.textContent || '';
                const value = detail.querySelector('.detail-value')?.textContent || '';
                if (label && value) {
                    const row = document.createElement('div');
                    row.className = 'modal-detail';
                    row.innerHTML = `<span class="modal-detail-label">${label}</span><span class="modal-detail-value">${value}</span>`;
                    modalContent.appendChild(row);
                }
            });
        } else {
            const fallback = document.createElement('p');
            fallback.textContent = 'No details available.';
            modalContent.appendChild(fallback);
        }

        certModal.classList.add('active');
    });
});

if (modalClose) {
    modalClose.addEventListener('click', () => {
        certModal.classList.remove('active');
    });
}

if (certModal) {
    certModal.addEventListener('click', (event) => {
        if (event.target === certModal) {
            certModal.classList.remove('active');
        }
    });
}

// ================================================
// BACK TO TOP BUTTON
// ================================================

/**
 * Show/hide back to top button based on scroll position
 */
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = 'block';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

/**
 * Scroll to top smoothly
 */
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ================================================
// CONTACT FORM HANDLING
// ================================================

/**
 * Handle form submission
 * Validates form data and displays success/error message
 */
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validate form
        if (!validateForm(name, email, subject, message)) {
            showFormMessage('Please fill in all fields correctly.', 'error');
            return;
        }
        
        // Create form data object
        const formData = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        // In a real application, you would send this data to a server
        // For now, we'll just show a success message and log the data
        console.log('Form Data:', formData);
        
        // Save to localStorage for demonstration
        saveContactData(formData);
        
        // Show success message
        showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

/**
 * Validate form inputs
 * @param {string} name - User's name
 * @param {string} email - User's email
 * @param {string} subject - Message subject
 * @param {string} message - Message content
 * @returns {boolean} - True if form is valid
 */
function validateForm(name, email, subject, message) {
    // Validate name (at least 2 characters)
    if (name.length < 2) {
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return false;
    }
    
    // Validate subject (at least 3 characters)
    if (subject.length < 3) {
        return false;
    }
    
    // Validate message (at least 10 characters)
    if (message.length < 10) {
        return false;
    }
    
    return true;
}

/**
 * Display form message
 * @param {string} text - Message text
 * @param {string} type - Message type ('success' or 'error')
 */
function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

/**
 * Save contact form data to localStorage
 * @param {object} data - Form data object
 */
function saveContactData(data) {
    try {
        // Get existing messages or create new array
        let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];
        
        // Add new message
        messages.push(data);
        
        // Save back to localStorage (limit to last 50 messages)
        if (messages.length > 50) {
            messages = messages.slice(-50);
        }
        
        localStorage.setItem('contactMessages', JSON.stringify(messages));
    } catch (error) {
        console.error('Error saving contact data:', error);
    }
}

// ================================================
// PROGRESS BAR ANIMATION
// ================================================

/**
 * Animate progress bars when they come into view
 */
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                
                // Trigger animation
                setTimeout(() => {
                    entry.target.style.transition = 'width 0.6s ease';
                    entry.target.style.width = width;
                }, 100);
                
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Animate progress bars on page load
animateProgressBars();

// ================================================
// UTILITY FUNCTIONS
// ================================================

/**
 * Debounce function to optimize scroll event listeners
 * @param {function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {function} - Debounced function
 */
function debounce(func, wait) {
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

/**
 * Add click animation to buttons
 */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        ripple.style.position = 'absolute';
        ripple.style.width = ripple.style.height = '1px';
        ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
        ripple.style.borderRadius = '50%';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.pointerEvents = 'none';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        // Add ripple animation to stylesheet if not present
        if (!document.getElementById('ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple {
                    to {
                        width: 100px;
                        height: 100px;
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
        
        // this.style.position = 'relative';
        // this.style.overflow = 'hidden';
        // this.appendChild(ripple);
    });
});

// ================================================
// PAGE LOAD OPTIMIZATION
// ================================================

/**
 * Initialize animations on page load
 */
document.addEventListener('DOMContentLoaded', () => {
    // Trigger scroll animations for elements already in view
    updateActiveLink();
    
    // Log page load
    console.log('%cPortfolio Website Loaded', 'color: #1e3c72; font-size: 16px; font-weight: bold;');
    console.log('%cVersion: 1.0 | Author: BALLAN S', 'color: #00d4ff; font-size: 12px;');
});

// ================================================
// PERFORMANCE OPTIMIZATION
// ================================================

/**
 * Throttle scroll events for better performance
 */
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateActiveLink();
            ticking = false;
        });
        ticking = true;
    }
});

// ================================================
// ERROR HANDLING
// ================================================

/**
 * Global error handler
 */
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
    // You can send error logs to a server here
});

// ================================================
// KEYBOARD SHORTCUTS
// ================================================

/**
 * Handle keyboard shortcuts
 * - ESC: Close mobile menu
 * - Home: Go to top
 * - End: Go to bottom
 */
document.addEventListener('keydown', (e) => {
    switch(e.key) {
        case 'Escape':
            closeMenu();
            break;
        case 'Home':
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        case 'End':
            e.preventDefault();
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
            break;
    }
});

// ================================================
// EXTERNAL LINK HANDLING
// ================================================

/**
 * Open external links in new tab
 */
document.querySelectorAll('a[href^="http"], a[href^="https"]').forEach(link => {
    if (!link.hostname.includes(window.location.hostname)) {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    }
});

// ================================================
// RESPONSIVE MENU CLOSE ON RESIZE
// ================================================

/**
 * Close mobile menu when window is resized above tablet size
 */
const mediaQuery = window.matchMedia('(min-width: 768px)');

function handleMediaChange(e) {
    if (e.matches) {
        closeMenu();
    }
}

mediaQuery.addEventListener('change', handleMediaChange);

// ================================================
// INTERSECTION OBSERVER FOR LAZY LOADING
// ================================================

/**
 * Lazy load images when they come into view
 */
const lazyLoadObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                lazyLoadObserver.unobserve(img);
            }
        }
    });
}, { rootMargin: '50px' });

document.querySelectorAll('img[data-src]').forEach(img => {
    lazyLoadObserver.observe(img);
});

// ================================================
// EXPORT FUNCTIONS (for accessibility)
// ================================================

// Make functions available globally if needed
window.portfolioFunctions = {
    toggleMenu,
    closeMenu,
    updateActiveLink,
    validateForm,
    showFormMessage,
    debounce
};

console.log('%cPortfolio Functions Available', 'color: #00d4ff; font-weight: bold;');
