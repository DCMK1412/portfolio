/**
 * Contact Form Page JavaScript
 * Handles form validation and submission
 */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the contact form
    const contactForm = document.getElementById('contactForm');
    
    // Get success and error message elements
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    // Add form submit event listener
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate the form
            if (validateForm()) {
                // If validation passes, simulate form submission
                submitForm();
            } else {
                // If validation fails, show error
                showErrorMessage();
            }
        });
        
        // Add real-time validation on input
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                validateField(this);
            });
            
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }
    
    // Console message to confirm script loaded
    console.log('Form JavaScript loaded successfully');
});

/**
 * Validate the entire form
 * @returns {boolean} - True if form is valid, false otherwise
 */
function validateForm() {
    const contactForm = document.getElementById('contactForm');
    let isValid = true;
    
    if (!contactForm) return false;
    
    // Get all required fields
    const requiredFields = contactForm.querySelectorAll('[required]');
    
    // Validate each required field
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

/**
 * Validate a single form field
 * @param {HTMLElement} field - The field to validate
 * @returns {boolean} - True if field is valid, false otherwise
 */
function validateField(field) {
    let isValid = true;
    
    // Check if field is required and empty
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
    }
    
    // Check email format
    if (field.type === 'email' && field.value.trim()) {
        if (!isValidEmail(field.value.trim())) {
            isValid = false;
        }
    }
    
    // Check minimum length for message
    if (field.id === 'message' && field.value.trim().length < 10) {
        isValid = false;
        // Update error message for message field
        const feedback = field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = 'Please enter at least 10 characters.';
        }
    } else if (field.id === 'message' && field.nextElementSibling) {
        // Reset error message for message field
        const feedback = field.nextElementSibling;
        if (feedback && feedback.classList.contains('invalid-feedback')) {
            feedback.textContent = 'Please enter your message.';
        }
    }
    
    // Update field validation state
    if (isValid) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    } else {
        field.classList.remove('is-valid');
        field.classList.add('is-invalid');
    }
    
    return isValid;
}

/**
 * Simulate form submission
 */
function submitForm() {
    const contactForm = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };
    
    // Simulate API call with setTimeout
    const submitButton = contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="bi bi-hourglass-split"></i> Sending...';
    
    setTimeout(() => {
        // Log form data for debugging
        console.log('Form submitted successfully:', formData);
        
        // Show success message
        if (successMessage) {
            successMessage.style.display = 'block';
            successMessage.classList.add('fade-in');
        }
        
        // Hide error message if visible
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
        
        // Reset form
        contactForm.reset();
        
        // Remove validation classes
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
        
        // Reset submit button
        submitButton.disabled = false;
        submitButton.innerHTML = '<i class="bi bi-send"></i> Send Message';
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            if (successMessage) {
                successMessage.style.display = 'none';
            }
        }, 5000);
        
    }, 1500); // Simulate 1.5 second delay
}

/**
 * Show error message
 */
function showErrorMessage() {
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    // Hide success message if visible
    if (successMessage) {
        successMessage.style.display = 'none';
    }
    
    // Show error message
    if (errorMessage) {
        errorMessage.style.display = 'block';
        errorMessage.classList.add('fade-in');
        
        // Hide error message after 5 seconds
        setTimeout(() => {
            errorMessage.style.display = 'none';
        }, 5000);
    }
    
    console.log('Form validation failed');
}

/**
 * Reset form validation state
 */
function resetFormValidation() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
    }
}

/**
 * Get form data as object
 * @returns {Object} - Form data object
 */
function getFormData() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return null;
    
    const formData = new FormData(contactForm);
    const data = {};
    
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    return data;
}

/**
 * Clear all validation messages
 */
function clearValidationMessages() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.classList.remove('is-invalid', 'is-valid');
        });
    }
    
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    
    if (successMessage) {
        successMessage.style.display = 'none';
    }
    
    if (errorMessage) {
        errorMessage.style.display = 'none';
    }
}
