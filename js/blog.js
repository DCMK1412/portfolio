/**
 * Blog Page JavaScript
 * Handles "Read More" functionality for blog posts
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get all read more buttons
    const readMoreButtons = document.querySelectorAll('.read-more-btn');
    
    // Add click event listener to each button
    readMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Get the post ID from data attribute
            const postId = this.getAttribute('data-post');
            
            // Get the corresponding blog content
            const blogContent = document.getElementById(`blog-content-${postId}`);
            
            // Toggle the show class
            if (blogContent) {
                blogContent.classList.toggle('show');
                
                // Update button text based on state
                if (blogContent.classList.contains('show')) {
                    this.innerHTML = '<i class="bi bi-book-half"></i> Read Less';
                    this.classList.remove('btn-primary');
                    this.classList.add('btn-outline-primary');
                    this.setAttribute('aria-expanded', 'true');
                } else {
                    this.innerHTML = '<i class="bi bi-book"></i> Read More';
                    this.classList.remove('btn-outline-primary');
                    this.classList.add('btn-primary');
                    this.setAttribute('aria-expanded', 'false');
                }
                
                // Log action for debugging
                console.log(`Toggled content for post ${postId}`);
            }
        });
    });
    
    // Add animation on scroll for blog cards using common utility
    initScrollAnimations('.blog-post', 'fade-in');
    
    // Newsletter form handling (prevent default submission)
    const newsletterBtn = document.getElementById('newsletter-btn');
    const emailInput = document.getElementById('newsletter-email');
    
    if (newsletterBtn && emailInput) {
        newsletterBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                // Show success message using common utility
                showAlert('Thank you for subscribing! You will receive our newsletter at: ' + email, 'success');
                emailInput.value = '';
                console.log('Newsletter subscription successful for:', email);
            } else {
                // Show error message using common utility
                showAlert('Please enter a valid email address.', 'error');
                console.log('Invalid email address provided');
            }
        });
    }
    
    // Console message to confirm script loaded
    console.log('Blog JavaScript loaded successfully');
});

/**
 * Function to expand all blog posts
 */
function expandAllPosts() {
    document.querySelectorAll('.blog-content').forEach(content => {
        content.classList.add('show');
    });
    
    document.querySelectorAll('.read-more-btn').forEach(button => {
        button.innerHTML = '<i class="bi bi-book-half"></i> Read Less';
        button.classList.remove('btn-primary');
        button.classList.add('btn-outline-primary');
    });
}

/**
 * Function to collapse all blog posts
 */
function collapseAllPosts() {
    document.querySelectorAll('.blog-content').forEach(content => {
        content.classList.remove('show');
    });
    
    document.querySelectorAll('.read-more-btn').forEach(button => {
        button.innerHTML = '<i class="bi bi-book"></i> Read More';
        button.classList.remove('btn-outline-primary');
        button.classList.add('btn-primary');
    });
}
