/**
 * Portfolio Page JavaScript
 * Handles dark/light mode toggle functionality
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    
    // Check for saved theme preference or default to light mode using safe localStorage
    const currentTheme = safeLocalStorage('theme', 'light', 'get') || 'light';
    
    // Apply the saved theme on page load
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="bi bi-sun"></i> Light Mode';
    }
    
    // Theme toggle event listener
    themeToggle.addEventListener('click', function() {
        // Toggle dark mode class on body
        document.body.classList.toggle('dark-mode');
        
        // Check if dark mode is now active
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        // Update button text and icon
        if (isDarkMode) {
            themeToggle.innerHTML = '<i class="bi bi-sun"></i> Light Mode';
            safeLocalStorage('theme', 'dark', 'set');
        } else {
            themeToggle.innerHTML = '<i class="bi bi-moon"></i> Dark Mode';
            safeLocalStorage('theme', 'light', 'set');
        }
        
        // Log theme change for debugging
        console.log('Theme changed to:', isDarkMode ? 'dark' : 'light');
    });
    
    // Add animation on scroll for project cards using common utility
    initScrollAnimations('.card', 'fade-in');
    
    // Console message to confirm script loaded
    console.log('Portfolio JavaScript loaded successfully');
});

/**
 * Additional utility functions
 */

// Function to get current theme
function getCurrentTheme() {
    return document.body.classList.contains('dark-mode') ? 'dark' : 'light';
}

// Function to set theme programmatically
function setTheme(theme) {
    if (theme === 'dark' || theme === 'light') {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        safeLocalStorage('theme', theme, 'set');
        
        // Update toggle button if it exists
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.innerHTML = theme === 'dark' 
                ? '<i class="bi bi-sun"></i> Light Mode' 
                : '<i class="bi bi-moon"></i> Dark Mode';
        }
    }
}
