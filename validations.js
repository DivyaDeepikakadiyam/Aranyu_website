// Validation patterns
export const VALIDATION_PATTERNS = {
    name: /^[a-zA-Z\u00C0-\u017F\s'-]{2,50}$/, // Allows letters, accents, spaces, apostrophes, hyphens
    address: /^[a-zA-Z0-9\s,.'-]{5,100}$/, // Basic address validation
    dob: /^\d{4}-\d{2}-\d{2}$/ // YYYY-MM-DD format
};

// Error messages
export const ERROR_MESSAGES = {
    name: 'Name must be 2-50 characters (letters only)',
    address: 'Address must be 5-100 characters',
    dob: 'Date of birth must be in YYYY-MM-DD format',
    required: 'This field is required'
};

/**
 * Validates a field based on its type
 * @param {HTMLElement} field - The field to validate
 * @param {string} fieldType - Type of field ('name', 'address', 'dob')
 * @returns {Object} {isValid: boolean, errorMessage: string}
 */
export function validateField(field, fieldType) {
    const value = field.textContent.trim();
    let isValid = true;
    let errorMessage = '';
    
    if (!value) {
        isValid = false;
        errorMessage = ERROR_MESSAGES.required;
    } else {
        switch(fieldType) {
            case 'name':
                isValid = VALIDATION_PATTERNS.name.test(value);
                errorMessage = isValid ? '' : ERROR_MESSAGES.name;
                break;
            case 'address':
                isValid = VALIDATION_PATTERNS.address.test(value);
                errorMessage = isValid ? '' : ERROR_MESSAGES.address;
                break;
            case 'dob':
                isValid = VALIDATION_PATTERNS.dob.test(value);
                errorMessage = isValid ? '' : ERROR_MESSAGES.dob;
                break;
        }
    }
    
    return { isValid, errorMessage };
}

/**
 * Sets up error container for a field
 * @param {HTMLElement} field - The input field
 * @returns {HTMLElement} The error container element
 */
export function setupErrorContainer(field) {
    const fieldContainer = field.closest('.detail-item') || field.parentNode;
    let errorContainer = fieldContainer.querySelector('.error-container');
    
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.className = 'error-container';
        fieldContainer.appendChild(errorContainer);
    }
    
    return errorContainer;
}

/**
 * Shows or hides validation error
 * @param {HTMLElement} field - The input field
 * @param {HTMLElement} errorContainer - The error container element
 * @param {boolean} isValid - Whether the field is valid
 * @param {string} errorMessage - Error message to display
 */
export function showValidationError(field, errorContainer, isValid, errorMessage) {
    if (!errorContainer) return;
    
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

/**
 * Validates all fields of specified types
 * @param {NodeList} fields - List of fields to validate
 * @param {string[]} typesToValidate - Field types to validate
 * @returns {boolean} True if all fields are valid
 */
export function validateAllFields(fields, typesToValidate) {
    let allValid = true;
    
    fields.forEach(field => {
        const fieldType = field.getAttribute('data-field');
        if (typesToValidate.includes(fieldType)) {
            const errorContainer = setupErrorContainer(field);
            const { isValid, errorMessage } = validateField(field, fieldType);
            showValidationError(field, errorContainer, isValid, errorMessage);
            
            if (!isValid) {
                allValid = false;
            }
        }
    });
    
    return allValid;
}