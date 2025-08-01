document.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in (redundant check for safety)
    if (localStorage.getItem('isLoggedIn') === 'true') {
        window.location.href = './Aranyu_Dashboard/side_nav_bar.html';
        return;
    }

    // Login Form Elements
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const popupOverlay = document.getElementById('popupOverlay');
    const popupMessage = document.getElementById('popupMessage');
    const closePopup = document.getElementById('closePopup');

    // Validation Regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

    // Initialize form validation
    initFormValidation();

    // Form submission handler
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }

    // Popup handlers
    if (closePopup) {
        closePopup.addEventListener('click', hidePopup);
    }
    if (popupOverlay) {
        popupOverlay.addEventListener('click', function(e) {
            if (e.target === popupOverlay) hidePopup();
        });
    }

    function initFormValidation() {
        if (emailInput) emailInput.addEventListener('input', validateEmail);
        if (passwordInput) passwordInput.addEventListener('input', validatePassword);
    }

    function validateEmail() {
        const email = emailInput.value.trim();
        if (!email) {
            emailError.textContent = 'Email is required';
            return false;
        }
        if (!emailRegex.test(email)) {
            emailError.textContent = 'Please enter a valid email address';
            return false;
        }
        emailError.textContent = '';
        return true;
    }

    function validatePassword() {
        const password = passwordInput.value;
        if (!password) {
            passwordError.textContent = 'Password is required';
            return false;
        }
        if (!passwordRegex.test(password)) {
            passwordError.textContent = 'Password must be at least 8 characters with at least one letter and one number';
            return false;
        }
        passwordError.textContent = '';
        return true;
    }

    function handleLoginSubmit(e) {
        e.preventDefault();
        
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        if (isEmailValid && isPasswordValid) {
            processLogin();
        }
    }

    function processLogin() {
        const submitBtn = loginForm.querySelector('.login-btn');
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
        
        // Simulate API call with timeout
        setTimeout(() => {
            try {
                const users = JSON.parse(localStorage.getItem('users')) || [];
                const user = users.find(u => 
                    u.email === emailInput.value.trim() && 
                    u.password === passwordInput.value
                );
                
                if (user) {
                    handleSuccessfulLogin(user);
                } else {
                    handleFailedLogin();
                }
            } catch (error) {
                handleLoginError(error);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Sign In';
            }
        }, 1000);
    }

    function handleSuccessfulLogin(user) {
        // Store user session
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify({
            email: user.email,
            name: user.name || user.email.split('@')[0]
        }));
        
        // Show success message and redirect
        showPopup('Login successful! Redirecting to dashboard...');
        
        // Send message to parent window to reload header
        if (window.opener) {
            window.opener.postMessage('reload-header', '*');
        }
        
        setTimeout(() => {
            window.location.href = "./Aranyu_Dashboard/side_nav_bar.html";
        }, 1500);
    }

    function handleFailedLogin() {
        showPopup('Invalid email or password. Please try again or sign up.');
        passwordInput.value = '';
        passwordInput.focus();
    }

    function handleLoginError(error) {
        console.error('Login error:', error);
        showPopup('An error occurred during login. Please try again.');
    }

    function showPopup(message) {
        if (popupMessage) popupMessage.textContent = message;
        if (popupOverlay) popupOverlay.style.display = 'flex';
    }

    function hidePopup() {
        if (popupOverlay) popupOverlay.style.display = 'none';
    }
});

// Password visibility toggle
function togglePassword(fieldId, iconElement) {
    const passwordInput = document.getElementById(fieldId);
    if (!passwordInput || !iconElement) return;

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        iconElement.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        passwordInput.type = "password";
        iconElement.classList.replace("fa-eye-slash", "fa-eye");
    }
}

// Make these functions available globally
window.togglePassword = togglePassword;