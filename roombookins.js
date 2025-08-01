document.addEventListener('DOMContentLoaded', function() {
    // Get room ID from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const roomId = urlParams.get('id') || 1; // Default to room 1 if no ID specified
    
    // Current room data
    let currentRoom = null;
    let currentAvailability = 0;

    // Get DOM elements
    const mainImage = document.getElementById('mainRoomImage');
    const thumbnailContainer = document.getElementById('thumbnailContainer');
    const roomTitle = document.getElementById('roomTitle');
    const roomCategory = document.getElementById('roomCategory');
    const roomRating = document.getElementById('roomRating');
    const roomDescription = document.getElementById('roomDescription');
    const roomConfig = document.getElementById('roomConfig');
    const roomHighlights = document.getElementById('roomHighlights');
    const facilitiesGrid = document.getElementById('facilitiesGrid');
    const availabilityBadge = document.getElementById('currentRoomAvailability');
    const priceDetails = document.getElementById('priceDetails');
    const bookingForm = document.getElementById('bookingForm');
    const checkInInput = document.getElementById('checkIn');
    const checkOutInput = document.getElementById('checkOut');
    const roomsSelect = document.getElementById('rooms');
    const guestsSelect = document.getElementById('guests');
    const childrenSelect = document.getElementById('children');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const specialRequestsInput = document.getElementById('specialRequests');
    const modal = document.getElementById('confirmationModal');
    const bookingId = document.getElementById('bookingId');
    const confirmedRoom = document.getElementById('confirmedRoom');
    const confirmedRooms = document.getElementById('confirmedRooms');
    const confirmedCheckIn = document.getElementById('confirmedCheckIn');
    const confirmedCheckOut = document.getElementById('confirmedCheckOut');
    const confirmedGuests = document.getElementById('confirmedGuests');
    const confirmedTotal = document.getElementById('confirmedTotal');
    const offerToast = document.getElementById('offerToast');
    const closeToast = document.getElementById('closeToast');
    const offerList = document.getElementById('offerList');
    const termsCheckbox = document.getElementById('termsCheckbox');
    const termsLink = document.getElementById('termsLink');
    const termsModal = document.getElementById('termsModal');
    const formErrors = document.getElementById('formErrors');

    // 1. Load and display room data
    function loadRoomData() {
        currentRoom = window.roomData.rooms.find(room => room.id == roomId);
        
        if (!currentRoom) {
            window.location.href = 'index.html';
            return;
        }

        currentAvailability = currentRoom.availability;
        displayRoomDetails();
        setupPriceSummary();
        setupDatePickers();
        updateAvailabilityBadge();
        setupTermsAndConditions();
        setupFormValidation();
    }

    // 2. Display room details
    function displayRoomDetails() {
        mainImage.src = currentRoom.images[0];
        mainImage.alt = currentRoom.title;
        roomTitle.textContent = currentRoom.title;
        roomCategory.textContent = currentRoom.category;
        roomRating.innerHTML = `<i class="fas fa-star"></i> ${currentRoom.rating} (${currentRoom.reviewCount} reviews)`;
        roomDescription.textContent = currentRoom.description;
        
        // Set room configuration
        roomConfig.innerHTML = currentRoom.config.map(item => `<li><i class="fas fa-check-circle"></i> ${item}</li>`).join('');
        
        // Set room highlights
        roomHighlights.innerHTML = currentRoom.highlights.map(item => `<li><i class="fas fa-check"></i> ${item}</li>`).join('');
        
        // Set facilities
        facilitiesGrid.innerHTML = currentRoom.facilities.map(facility => `
            <div class="facility-item ${facility.available ? 'available' : 'not-available'}">
                <i class="fas ${facility.icon}"></i>
                <span>${facility.name}</span>
            </div>
        `).join('');

        // Set thumbnails
        thumbnailContainer.innerHTML = currentRoom.images.map((img, i) => `
            <div class="thumbnail ${i === 0 ? 'active' : ''}" data-image="${img}">
                <img src="${img}" alt="Thumbnail ${i+1}">
            </div>
        `).join('');

        // Add thumbnail click handlers
        document.querySelectorAll('.thumbnail').forEach(thumb => {
            thumb.addEventListener('click', () => {
                document.querySelector('.thumbnail.active')?.classList.remove('active');
                thumb.classList.add('active');
                mainImage.src = thumb.dataset.image;
            });
        });
    }

    // 3. Setup price summary
    function setupPriceSummary() {
        priceDetails.innerHTML = `
            <div class="price-row">
                <span>₹${currentRoom.price.toLocaleString()} x 1 night</span>
                <span>₹${currentRoom.price.toLocaleString()}</span>
            </div>
            <div class="price-row">
                <span>Taxes & Fees</span>
                <span>₹${currentRoom.tax.toLocaleString()}</span>
            </div>
            <div class="price-row total">
                <span>Total</span>
                <span>₹${(currentRoom.price + currentRoom.tax).toLocaleString()}</span>
            </div>
        `;
    }

    // 4. Setup date pickers
    function setupDatePickers() {
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        
        // Format dates as YYYY-MM-DD
        const formatDate = (date) => date.toISOString().split('T')[0];
        
        checkInInput.min = formatDate(today);
        checkInInput.value = formatDate(today);
        checkOutInput.min = formatDate(tomorrow);
        checkOutInput.value = formatDate(tomorrow);
        
        // Add change listeners
        checkInInput.addEventListener('change', function() {
            const checkInDate = new Date(this.value);
            const minCheckOut = new Date(checkInDate);
            minCheckOut.setDate(minCheckOut.getDate() + 1);
            checkOutInput.min = formatDate(minCheckOut);
            
            if (new Date(checkOutInput.value) < minCheckOut) {
                checkOutInput.value = formatDate(minCheckOut);
            }
            
            calculatePrice();
            clearError(this);
        });
        
        checkOutInput.addEventListener('change', function() {
            calculatePrice();
            clearError(this);
        });
    }

    // 5. Setup Terms and Conditions
    function setupTermsAndConditions() {
        // Open Terms modal when link is clicked
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            termsModal.style.display = 'flex';
        });

        // Show offers when checkbox is checked
        termsCheckbox.addEventListener('change', function() {
            if (this.checked) {
                showSpecialOffers();
            } else {
                offerToast.classList.remove('show');
            }
            clearError(this);
        });

        // Close terms modal
        document.querySelector('.close-modal').addEventListener('click', function() {
            termsModal.style.display = 'none';
        });
    }

    // 6. Price calculation
    function calculatePrice() {
        if (!checkInInput.value || !checkOutInput.value) return;

        const checkIn = new Date(checkInInput.value);
        const checkOut = new Date(checkOutInput.value);
        const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        const rooms = parseInt(roomsSelect.value);

        if (nights > 0) {
            const basePrice = currentRoom.price * nights * rooms;
            const taxes = currentRoom.tax * nights * rooms;
            const total = basePrice + taxes;

            priceDetails.innerHTML = `
                <div class="price-row">
                    <span>₹${currentRoom.price.toLocaleString()} x ${nights} night${nights > 1 ? 's' : ''} x ${rooms} room${rooms > 1 ? 's' : ''}</span>
                    <span>₹${basePrice.toLocaleString()}</span>
                </div>
                <div class="price-row">
                    <span>Taxes & Fees</span>
                    <span>₹${taxes.toLocaleString()}</span>
                </div>
                <div class="price-row total">
                    <span>Total</span>
                    <span>₹${total.toLocaleString()}</span>
                </div>
            `;
        }
    }

    // 7. Update availability badge
    function updateAvailabilityBadge() {
        let badgeClass, badgeText;
        
        if (currentAvailability > 2) {
            badgeClass = 'high-availability';
            badgeText = `${currentAvailability} rooms available`;
        } else if (currentAvailability === 2) {
            badgeClass = 'medium-availability';
            badgeText = '2 rooms available';
        } else if (currentAvailability === 1) {
            badgeClass = 'low-availability';
            badgeText = '1 room available';
        } else {
            badgeClass = 'no-availability';
            badgeText = 'No rooms available';
            bookingForm.style.opacity = '0.6';
            bookingForm.style.pointerEvents = 'none';
        }

        availabilityBadge.className = `availability-badge ${badgeClass}`;
        availabilityBadge.textContent = badgeText;
    }

    // 8. Show special offers
    function showSpecialOffers() {
        const roomOffers = currentRoom?.offers || [];
        const allOffers = [...roomOffers].slice(0, 4);

        offerList.innerHTML = allOffers.map(offer => `
            <div class="offer-item">
                <h4>${offer.title}</h4>
                <p>${offer.description}</p>
                <span class="offer-code">Use code: ${offer.code}</span>
            </div>
        `).join('');

        offerToast.classList.add('show');
    }

    // 9. Form validation setup
    function setupFormValidation() {
        // Real-time validation for fields
        fullNameInput.addEventListener('input', function() {
            validateName(this);
        });

        emailInput.addEventListener('input', function() {
            validateEmail(this);
        });

        phoneInput.addEventListener('input', function() {
            validatePhone(this);
        });

        roomsSelect.addEventListener('change', function() {
            clearError(this);
            calculatePrice();
        });

        guestsSelect.addEventListener('change', function() {
            clearError(this);
            calculatePrice();
        });

        childrenSelect.addEventListener('change', function() {
            clearError(this);
        });

        specialRequestsInput.addEventListener('input', function() {
            clearError(this);
        });

        // Form submission handler
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm()) {
                submitBooking();
            }
        });
    }

    function validateForm() {
        const errors = [];
        formErrors.innerHTML = '';
        formErrors.classList.remove('active');

        // Clear previous error states
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });

        // Validate all fields
        const isNameValid = validateName(fullNameInput);
        const isEmailValid = validateEmail(emailInput);
        const isPhoneValid = validatePhone(phoneInput);

        // Check-in date validation
        if (!checkInInput.value) {
            errors.push('Check-in date is required');
            checkInInput.closest('.form-group').classList.add('error');
        }

        // Check-out date validation
        if (!checkOutInput.value) {
            errors.push('Check-out date is required');
            checkOutInput.closest('.form-group').classList.add('error');
        } else if (checkInInput.value && new Date(checkOutInput.value) <= new Date(checkInInput.value)) {
            errors.push('Check-out date must be after check-in date');
            checkOutInput.closest('.form-group').classList.add('error');
        }

        // Rooms validation
        if (roomsSelect.value < 1) {
            errors.push('Please select at least 1 room');
            roomsSelect.closest('.form-group').classList.add('error');
        }

        // Guests validation
        if (guestsSelect.value < 1) {
            errors.push('Please select at least 1 guest');
            guestsSelect.closest('.form-group').classList.add('error');
        }

        // Terms checkbox validation
        if (!termsCheckbox.checked) {
            errors.push('You must agree to the Terms and Conditions');
            termsCheckbox.closest('.form-group').classList.add('error');
        }

        // Display errors
        if (errors.length > 0) {
            formErrors.innerHTML = `
                <h4>Please fix the following errors:</h4>
                <ul>${errors.map(error => `<li>${error}</li>`).join('')}</ul>
            `;
            formErrors.classList.add('active');
            return false;
        }

        return isNameValid && isEmailValid && isPhoneValid;
    }

    // 10. Validation functions with regex
    function validateName(input) {
        // Allows letters, spaces, hyphens, and apostrophes (2-50 characters)
        const nameRegex = /^[a-zA-ZÀ-ÿ\s'-]{2,50}$/;
        if (nameRegex.test(input.value.trim())) {
            clearError(input);
            return true;
        }
        showError(input, 'Please enter a valid name (2-50 letters, spaces, hyphens)');
        return false;
    }

    function validateEmail(input) {
        // Standard email regex that allows most valid email formats
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (emailRegex.test(input.value.trim())) {
            clearError(input);
            return true;
        }
        showError(input, 'Please enter a valid email (e.g., example@domain.com)');
        return false;
    }

    function validatePhone(input) {
        // International phone number regex (allows +, digits, spaces, hyphens)
        const phoneRegex = /^[6-9]\d{9}$/;
        const digitsOnly = input.value.replace(/\D/g, '');
        
        if (phoneRegex.test(input.value.trim()) && digitsOnly.length >= 8 && digitsOnly.length <= 15) {
            clearError(input);
            return true;
        }
        showError(input, 'Please enter a valid phone number (10 digits, format)');
        return false;
    }

    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        formGroup.classList.add('error');
        
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.style.color = 'red';
            formGroup.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    function clearError(input) {
        const formGroup = input.closest('.form-group');
        formGroup.classList.remove('error');
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }

    // 11. Submit booking
    function submitBooking() {
        // Calculate final price
        calculatePrice();
        
        // Get form values
        const rooms = roomsSelect.value;
        const guests = guestsSelect.value;
        const children = childrenSelect.value;
        
        // Update confirmation modal
        bookingId.textContent = `RES-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        confirmedRoom.textContent = currentRoom.title;
        confirmedRooms.textContent = rooms;
        confirmedGuests.textContent = `${guests} Adult${guests > 1 ? 's' : ''}` + 
            (children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : '');
        confirmedTotal.textContent = document.querySelector('.price-row.total span:last-child').textContent;
        
        // Format dates
        confirmedCheckIn.textContent = formatDate(checkInInput.value);
        confirmedCheckOut.textContent = formatDate(checkOutInput.value);
        
        // Show modal
        modal.style.display = 'flex';
        
        // Update availability
        currentAvailability -= parseInt(rooms);
        updateAvailabilityBadge();
    }

    // Helper function to format dates
    function formatDate(dateStr) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString('en-US', options);
    }

    // Modal close handlers
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    // Close toast handler
    closeToast.addEventListener('click', () => {
        offerToast.classList.remove('show');
    });

    // Back to home button handler
    document.getElementById('backToHome').addEventListener('click', () => {
        window.location.href = './roomdetails.html';
    });

    // Print button handler
    document.getElementById('printBooking').addEventListener('click', () => {
        window.print();
    });

    // Event listeners for dynamic price calculation
    roomsSelect.addEventListener('change', calculatePrice);
    guestsSelect.addEventListener('change', calculatePrice);

    // Initialize
    loadRoomData();
});