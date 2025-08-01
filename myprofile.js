(function() {
  // Validation patterns
  const VALIDATION_PATTERNS = {
    name: /^[a-zA-Z\u00C0-\u017F\s'-]{2,50}$/, 
    address: /^[a-zA-Z0-9\s,.'-]{5,100}$/, 
    dob: /^\d{4}-\d{2}-\d{2}$/ 
  };

  // Error messages
  const ERROR_MESSAGES = {
    name: 'Name must be 2-50 characters (letters only)',
    address: 'Address must be 5-100 characters',
    dob: 'Date of birth must be in YYYY-MM-DD format'
  };

  // Initialize profile page
  function initProfilePage() {
    console.log('Initializing profile page...');
    
    // Navigation functionality
    const navButtons = document.querySelectorAll('.nav-btn');
    const contentSections = document.querySelectorAll('.content-section');

    navButtons.forEach(button => {
      button.addEventListener('click', function() {
        navButtons.forEach(btn => btn.classList.remove('active'));
        contentSections.forEach(section => section.classList.remove('active'));

        this.classList.add('active');
        const sectionId = this.getAttribute('data-section');
        const targetSection = document.getElementById(sectionId);

        if (targetSection) {
          targetSection.classList.add('active');
        }
      });
    });

    // Default tab
    if (navButtons.length > 0) {
      navButtons[0].classList.add('active');
    }
    if (contentSections.length > 0) {
      contentSections[0].classList.add('active');
    }

    setupScrollIndicator();
    setupEditFunctionality();
    setupImageUpload();
  }
  // scroll mobile
  function setupScrollIndicator() {
    const nav = document.querySelector('.profile-nav');
    const indicator = document.querySelector('.scroll-indicator');
    
    if (!nav || !indicator) return;

    function checkScroll() {
      const maxScroll = nav.scrollWidth - nav.clientWidth;
      if (maxScroll > 5) {
        if (nav.scrollLeft >= maxScroll - 10) {
          indicator.classList.remove('visible');
        } else {
          indicator.classList.add('visible');
        }
      } else {
        indicator.classList.remove('visible');
      }
    }

    indicator.addEventListener('click', function() {
      const scrollAmount = nav.clientWidth * 0.8;
      const newPosition = nav.scrollLeft + scrollAmount;
      const maxScroll = nav.scrollWidth - nav.clientWidth;
      
      nav.scrollTo({
        left: Math.min(newPosition, maxScroll),
        behavior: 'smooth'
      });
    });

    nav.addEventListener('scroll', checkScroll);
    
    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(nav);
    
    const mutationObserver = new MutationObserver(checkScroll);
    mutationObserver.observe(nav, { childList: true, subtree: true });
    
    checkScroll();
  }
  // edit functionality
  function setupEditFunctionality() {
    const editProfileBtn = document.getElementById('edit-profile-btn');
    const saveChangesBtn = document.getElementById('save-changes-btn');
    const cancelChangesBtn = document.getElementById('cancel-changes-btn');
    const editableFields = document.querySelectorAll('[data-field]');
    let originalValues = {};

    
    editProfileBtn.addEventListener('click', function() {
   
      editableFields.forEach(field => {
        originalValues[field.getAttribute('data-field')] = field.textContent;
        const fieldContainer = field.closest('.detail-item') || field.parentNode;
        if (!fieldContainer.querySelector('.error-container')) {
          const errorContainer = document.createElement('div');
          errorContainer.className = 'error-container';
          fieldContainer.appendChild(errorContainer);
        }
      });

      // Store original image source
      const profileImg = document.getElementById('profile-img');
      originalValues['profile-image'] = profileImg.src;

      // Enable edit mode
      document.body.classList.add('edit-mode');
      
      // Show save/cancel buttons and hide edit button
      editProfileBtn.style.display = 'none';
      saveChangesBtn.style.display = 'flex';
      cancelChangesBtn.style.display = 'flex';
      
      // Make all editable fields contenteditable
      editableFields.forEach(field => {
        field.setAttribute('contenteditable', 'true');
        
        // Add input validation for name, address, dob fields
        const fieldType = field.getAttribute('data-field');
        if (fieldType === 'name' || fieldType === 'address' || fieldType === 'dob') {
          field.addEventListener('input', function() {
            validateField(this, fieldType);
          });
        }
      });

      // Show image edit overlay
      document.getElementById('image-overlay').style.display = 'flex';
    });

    // Save changes
    saveChangesBtn.addEventListener('click', function() {
      let isValid = true;
      
      // Validate all fields
      editableFields.forEach(field => {
        const fieldType = field.getAttribute('data-field');
        if (fieldType === 'name' || fieldType === 'address' || fieldType === 'dob') {
          if (!validateField(field, fieldType)) {
            isValid = false;
          }
        }
      });

      if (!isValid) {
        showToast('Please correct the highlighted fields', 'error');
        return;
      }

      // Exit edit mode
      document.body.classList.remove('edit-mode');
      
      // Hide save/cancel buttons and show edit button
      saveChangesBtn.style.display = 'none';
      cancelChangesBtn.style.display = 'none';
      editProfileBtn.style.display = 'flex';

      // Make all fields non-editable
      editableFields.forEach(field => {
        field.setAttribute('contenteditable', 'false');
        field.style.borderColor = ''; // Reset any error highlighting
        // Clear error messages
        const fieldContainer = field.closest('.detail-item') || field.parentNode;
        const errorContainer = fieldContainer.querySelector('.error-container');
        if (errorContainer) {
          errorContainer.textContent = '';
        }
      });

      // Hide image edit overlay
      document.getElementById('image-overlay').style.display = 'none';

      // In a real app, you would send the updated data to your server here
      const updatedData = {};
      editableFields.forEach(field => {
        updatedData[field.getAttribute('data-field')] = field.textContent.trim();
      });
      
      // Include the new image if it was changed
      const profileImg = document.getElementById('profile-img');
      if (originalValues['profile-image'] !== profileImg.src) {
        updatedData['profile-image'] = profileImg.src;
      }

      console.log('Updated profile data:', updatedData);
      showToast('Profile updated successfully', 'success');
    });

    // Cancel changes
    cancelChangesBtn.addEventListener('click', function() {
      // Restore original values for all fields
      editableFields.forEach(field => {
        field.textContent = originalValues[field.getAttribute('data-field')];
        field.style.borderColor = ''; // Reset any error highlighting
        // Clear error messages
        const fieldContainer = field.closest('.detail-item') || field.parentNode;
        const errorContainer = fieldContainer.querySelector('.error-container');
        if (errorContainer) {
          errorContainer.textContent = '';
        }
      });

      // Restore original image
      const profileImg = document.getElementById('profile-img');
      profileImg.src = originalValues['profile-image'];

      // Exit edit mode
      document.body.classList.remove('edit-mode');
      
      // Hide save/cancel buttons and show edit button
      saveChangesBtn.style.display = 'none';
      cancelChangesBtn.style.display = 'none';
      editProfileBtn.style.display = 'flex';

      // Make all fields non-editable
      editableFields.forEach(field => {
        field.setAttribute('contenteditable', 'false');
      });

      // Hide image edit overlay
      document.getElementById('image-overlay').style.display = 'none';

      showToast('Changes discarded', 'warning');
    });

    // Handle Enter key to save
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && document.body.classList.contains('edit-mode')) {
        e.preventDefault();
        saveChangesBtn.click();
      }
    });
  }

  function validateField(field, fieldType) {
    const value = field.textContent.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Check required fields
    if (!value) {
      isValid = false;
      errorMessage = 'This field is required';
    } else {
      switch(fieldType) {
        case 'name':
          isValid = VALIDATION_PATTERNS.name.test(value);
          errorMessage = ERROR_MESSAGES.name;
          break;
        case 'address':
          isValid = VALIDATION_PATTERNS.address.test(value);
          errorMessage = ERROR_MESSAGES.address;
          break;
        case 'dob':
          isValid = VALIDATION_PATTERNS.dob.test(value);
          errorMessage = ERROR_MESSAGES.dob;
          break;
      }
    }
    
    // Visual feedback
    const fieldContainer = field.closest('.detail-item') || field.parentNode;
    const errorContainer = fieldContainer.querySelector('.error-container');
    
    if (errorContainer) {
      if (!isValid) {
        field.style.borderColor = 'var(--danger-color)';
        errorContainer.textContent = errorMessage;
        errorContainer.style.display = 'block';
      } else {
        field.style.borderColor = '';
        errorContainer.textContent = '';
        errorContainer.style.display = 'none';
      }
    }
    
    return isValid;
  }

  function setupImageUpload() {
    const imageUpload = document.getElementById('image-upload');
    const profileImg = document.getElementById('profile-img');

    imageUpload.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
        if (!file.type.match('image.*')) {
          showToast('Please select an image file', 'error');
          return;
        }

        const reader = new FileReader();
        reader.onload = function(event) {
          profileImg.src = event.target.result;
          showToast('Profile image updated. Remember to save your changes.', 'success');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  function showToast(message, type) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = '';
    toast.classList.add(type);
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Initialize when DOM is loaded
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initProfilePage, 0);
  } else {
    document.addEventListener('DOMContentLoaded', initProfilePage);
  }

  // Make initProfilePage available to the main navigation script
  window.initProfilePage = initProfilePage;
})();