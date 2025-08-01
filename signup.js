document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");
  const emailInput = document.getElementById("email");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const rememberMe = document.getElementById("rememberMe");
  
  const emailError = document.getElementById("emailError");
  const usernameError = document.getElementById("usernameError");
  const passwordError = document.getElementById("passwordError");
  const confirmPasswordError = document.getElementById("confirmPasswordError");

  // Email validation regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  
  // Username validation regex (3-20 chars, letters, numbers, underscores)
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  
  // Password validation regex (min 8 chars, at least one letter and one number)
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

  // Real-time validation
  emailInput.addEventListener("input", validateEmail);
  usernameInput.addEventListener("input", validateUsername);
  passwordInput.addEventListener("input", validatePassword);
  confirmPasswordInput.addEventListener("input", validateConfirmPassword);

  function validateEmail() {
    const email = emailInput.value.trim();
    if (!email) {
      emailError.textContent = "Email is required";
      return false;
    }
    if (!emailRegex.test(email)) {
      emailError.textContent = "Please enter a valid email address";
      return false;
    }
    emailError.textContent = "";
    return true;
  }

  function validateUsername() {
    const username = usernameInput.value.trim();
    if (!username) {
      usernameError.textContent = "Username is required";
      return false;
    }
    if (!usernameRegex.test(username)) {
      usernameError.textContent = "Username must be 3-20 chars (letters, numbers, _)";
      return false;
    }
    usernameError.textContent = "";
    return true;
  }

  function validatePassword() {
    const password = passwordInput.value;
    if (!password) {
      passwordError.textContent = "Password is required";
      return false;
    }
    if (!passwordRegex.test(password)) {
      passwordError.textContent = "Password must be at least 8 characters with at least one letter and one number";
      return false;
    }
    passwordError.textContent = "";
    return true;
  }

  function validateConfirmPassword() {
    const confirmPassword = confirmPasswordInput.value;
    const password = passwordInput.value;
    if (!confirmPassword) {
      confirmPasswordError.textContent = "Please confirm your password";
      return false;
    }
    if (confirmPassword !== password) {
      confirmPasswordError.textContent = "Passwords do not match";
      return false;
    }
    confirmPasswordError.textContent = "";
    return true;
  }

  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const isEmailValid = validateEmail();
    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if (!rememberMe.checked) {
      document.getElementById("popup").style.display = "flex";
      return;
    }

    if (isEmailValid && isUsernameValid && isPasswordValid && isConfirmPasswordValid) {
      // Show loading state
      const submitBtn = signupForm.querySelector('.signup-btn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Creating account...';
      
      // Create user object
      const user = {
        email: emailInput.value.trim(),
        username: usernameInput.value.trim(),
        password: passwordInput.value
      };
      
      // Save user data to localStorage
      let users = JSON.parse(localStorage.getItem('users')) || [];
      users.push(user);
      localStorage.setItem('users', JSON.stringify(users));
      
      // Simulate API call delay
      setTimeout(function() {
        submitBtn.disabled = false;
        submitBtn.textContent = 'SIGN UP';
        
        // Redirect to login page after successful signup
        window.location.href = "login.html";
      }, 1000);
    }
  });
});

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function togglePassword(fieldId, iconElement) {
  const passwordInput = document.getElementById(fieldId);

  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    iconElement.classList.remove("fa-eye");
    iconElement.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    iconElement.classList.remove("fa-eye-slash");
    iconElement.classList.add("fa-eye");
  }
}