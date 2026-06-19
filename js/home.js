/**
 * Home Page JavaScript
 * Handles animations and interactive effects for the home page
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Typing animation for hero title
    initTypingAnimation();
    
    // Counter animation for stats
    initCounterAnimation();
    
    // Scroll animations
    initScrollAnimations('.card', 'fade-in');
    initScrollAnimations('.stat-card', 'slide-up');
    initScrollAnimations('.testimonial-card', 'slide-up');
    
    // Console message to confirm script loaded
    console.log('Home JavaScript loaded successfully');
});

/**
 * Typing animation for hero text
 */
function initTypingAnimation() {
    const typingElement = document.querySelector('.typing-text');
    if (!typingElement) return;
    
    const text = typingElement.textContent;
    typingElement.textContent = '';
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

/**
 * Counter animation for stats
 */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

/**
 * Animate counter from 0 to target
 * @param {HTMLElement} element - The counter element
 * @param {number} target - The target number
 */
function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 2000;
    const stepTime = duration / 50;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

/**
 * Initialize scroll animations
 * @param {string} selector - CSS selector for elements to animate
 * @param {string} animationClass - Class to add when element is visible
 */
function initScrollAnimations(selector = '.card', animationClass = 'fade-in') {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add(animationClass);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll(selector).forEach(element => {
        observer.observe(element);
    });
}
