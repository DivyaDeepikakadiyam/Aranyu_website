function initSupportPage() {
    // Initialize FAQ toggle functionality
    function setupFAQToggle() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        if (faqQuestions.length === 0) {
            console.warn('No FAQ questions found');
            return;
        }

        faqQuestions.forEach(question => {
            // Remove any existing event listeners
            const newQuestion = question.cloneNode(true);
            question.parentNode.replaceChild(newQuestion, question);
            
            newQuestion.addEventListener('click', () => {
                const answer = newQuestion.nextElementSibling;
                const icon = newQuestion.querySelector('i');
                
                // Toggle answer visibility
                answer.classList.toggle('active');
                
                // Toggle chevron icon
                if (icon) {
                    icon.classList.toggle('fa-chevron-down');
                    icon.classList.toggle('fa-chevron-up');
                }
            });
        });
    }

    // Initialize contact form
    function setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;

        // Handle file input display
        const fileInput = contactForm.querySelector('input[type="file"]');
        const fileNameDisplay = contactForm.querySelector('.file-name');
        
        if (fileInput && fileNameDisplay) {
            fileInput.addEventListener('change', function() {
                if (this.files && this.files.length > 0) {
                    fileNameDisplay.textContent = this.files[0].name;
                } else {
                    fileNameDisplay.textContent = 'No file selected';
                }
            });
        }

        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Simple validation
            if (!data.name || !data.email || !data.message) {
                showFormMessage('Please fill in all required fields', 'error');
                return;
            }
            
            // In a real app, you would send this to a server
            console.log('Form submitted:', data);
            
            // Show success message
            showFormMessage('Your message has been sent successfully! Our team will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            if (fileNameDisplay) fileNameDisplay.textContent = 'No file selected';
        });
    }

    // Show form message (success or error)
    function showFormMessage(message, type) {
        // Remove any existing messages
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) existingMessage.remove();
        
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}`;
        messageElement.textContent = message;
        
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.parentNode.insertBefore(messageElement, contactForm.nextSibling);
            
            // Remove message after 5 seconds
            setTimeout(() => {
                messageElement.remove();
            }, 5000);
        }
    }

    // Initialize all support page functionality
    function initializeAll() {
        setupFAQToggle();
        setupContactForm();
    }

    // Check if DOM is ready
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        initializeAll();
    } else {
        document.addEventListener('DOMContentLoaded', initializeAll);
    }

    // Return initialization function in case we need to call it manually
    return {
        init: initializeAll
    };
}

// Expose the init function to window for dynamic loading
window.initSupportPage = initSupportPage;

// If this script is loaded directly (not dynamically), initialize immediately
if (!window.isDynamicLoad) {
    initSupportPage();
}document.addEventListener('DOMContentLoaded', function() {
    // FAQ Toggle Functionality
    function setupFAQToggle() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', function() {
                const answer = this.nextElementSibling;
                const icon = this.querySelector('i');
                
                // Toggle answer visibility
                answer.classList.toggle('active');
                
                // Toggle chevron icon
                if (icon) {
                    icon.classList.toggle('fa-chevron-down');
                    icon.classList.toggle('fa-chevron-up');
                }
            });
        });
    }

    // Contact Form Validation and Submission
    function setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;

        // Form elements
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        const fileInput = document.getElementById('attachment');
        const fileNameDisplay = document.querySelector('.file-name');

        // File input handling
        if (fileInput && fileNameDisplay) {
            fileInput.addEventListener('change', function() {
                if (this.files && this.files.length > 0) {
                    fileNameDisplay.textContent = this.files[0].name;
                } else {
                    fileNameDisplay.textContent = 'No file selected';
                }
            });
        }

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!validateForm()) {
                return;
            }

            // Get form data
            const formData = new FormData(this);
            
            // In a real app, you would send this to a server
            console.log('Form submitted:', Object.fromEntries(formData));
            
            // Show success message
            showFormMessage('Your message has been sent successfully!', 'success');
            
            // Reset form
            this.reset();
            if (fileNameDisplay) fileNameDisplay.textContent = 'No file selected';
        });

        // Validation function
        function validateForm() {
            let isValid = true;

            // Name validation
            if (!nameInput.value.trim()) {
                showError(nameInput, 'Name is required');
                isValid = false;
            } else {
                clearError(nameInput);
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailInput.value.trim()) {
                showError(emailInput, 'Email is required');
                isValid = false;
            } else if (!emailRegex.test(emailInput.value.trim())) {
                showError(emailInput, 'Please enter a valid email');
                isValid = false;
            } else {
                clearError(emailInput);
            }

            // Message validation
            if (!messageInput.value.trim()) {
                showError(messageInput, 'Message is required');
                isValid = false;
            } else if (messageInput.value.trim().length < 30) {
                showError(messageInput, 'Message must be at least 30 characters');
                isValid = false;
            } else {
                clearError(messageInput);
            }

            return isValid;
        }

        // Show error message
        function showError(input, message) {
            const formGroup = input.closest('.form-group');
            if (!formGroup) return;
            
            let errorElement = formGroup.querySelector('.error-message');
            if (!errorElement) {
                errorElement = document.createElement('span');
                errorElement.className = 'error-message';
                formGroup.appendChild(errorElement);
            }
            
            errorElement.textContent = message;
            input.classList.add('error');
        }

        // Clear error message
        function clearError(input) {
            const formGroup = input.closest('.form-group');
            if (!formGroup) return;
            
            const errorElement = formGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = '';
            }
            
            input.classList.remove('error');
        }

        // Show form status message
        function showFormMessage(message, type) {
            const formStatus = document.getElementById('form-status');
            if (!formStatus) return;
            
            formStatus.textContent = message;
            formStatus.className = `form-status ${type}`;
            
            setTimeout(() => {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }, 5000);
        }
    }

    // Initialize all functionality
    setupFAQToggle();
    setupContactForm();
});