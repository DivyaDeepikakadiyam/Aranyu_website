document.addEventListener('DOMContentLoaded', function() {
  // DOM Elements
  const bookingForm = document.getElementById('bookingForm');
  const adultsInput = document.getElementById('adults');
  const childrenInput = document.getElementById('children');
  const durationSelect = document.getElementById('packageDuration');
  const tripDateInput = document.getElementById('tripDate');
  const adultPriceEl = document.getElementById('adultPrice');
  const childPriceEl = document.getElementById('childPrice');
  const taxesEl = document.getElementById('taxes');
  const totalAmountEl = document.getElementById('totalAmount');
  const termsModal = document.getElementById('termsModal');
  const termsLink = document.getElementById('termsLink');
  const termsCheckbox = document.getElementById('termsAgreement');
  const successModal = document.getElementById('successModal');
  const closeModalBtns = document.querySelectorAll('.close-modal');
  const closeSuccessModalBtn = document.getElementById('closeSuccessModal');
  const offersToast = document.getElementById('offersToast');
  const closeToastBtn = document.querySelector('.close-toast');
  const viewAllBtn = document.getElementById('viewAllOffers');
  const tripDetailsContainer = document.getElementById('tripDetailsContainer');

  // Validation patterns
  const validationPatterns = {
    fullName: /^[a-zA-Z\s]{3,50}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[6-9]\d{9}$/
  };

  // Error messages
  const errorMessages = {
    fullName: 'Please enter a valid name (3-50 characters, letters only)',
    email: 'Please enter a valid email address',
    phone: 'Please enter a valid 10-digit mobile number'
  };

  const packageData = {
  1: {
    name: "1 Day Adventure",
    basePrice: 2500,
    tax: 300,
    offers: [
      { text: "Free upgrade to private guide", code: "DAY1GUIDE" },
      { text: "10% off for group bookings (4+ people)", code: "GROUP10" },
      { text: "Early check-in", code: "EARLYIN1" },
      { text: "Late check-out", code: "LATEOUT1" }
    ],
    details: {
      itinerary: [
        {
          title: "Araku Valley Scenic Experience",
          activities: [
            "Morning pickup from your hotel in Visakhapatnam",
            "Guided tour of the famous Borra Caves",
            "Lunch at a local restaurant (vegetarian options available)",
            "Coffee plantation exploration in Araku Valley",
            "Evening return to Visakhapatnam and hotel drop-off",
             "Traditional Andhra-style lunch",
            "Visit to Prakasam Barrage and Kanaka Durga Temple",
             "Traditional Andhra-style lunch"
          ]
        }
      ],
      inclusions: [
        "AC transportation throughout the trip",
        "Entry fees to all mentioned attractions",
        "Professional English-speaking guide",
        "1 vegetarian lunch",
        "Bottled drinking water"
      ],
      exclusions: [
        "Personal expenses",
        "Any meals not mentioned",
        "Gratuities (optional)"
      ]
    }
  },

  2: {
    name: "2 Days Explorer",
    basePrice: 4500,
    tax: 500,
    offers: [
      { text: "15% off weekend bookings", code: "WEEKEND15" },
      { text: "Free cultural show ticket", code: "CULTUREFREE" },
      { text: "Complimentary dinner", code: "DINNER2" },
      { text: "Free local tour", code: "LOCAL2" }
    ],
    details: {
      itinerary: [
        {
          title: "Vijayawada Heritage and Culture Tour",
          activities: [
            "Departure from Vijayawada in the morning",
            "Undavalli Caves and Bhavani Island visit",
            "Lunch at a riverside restaurant",
            "Evening boat ride on Krishna River",
            "Overnight stay at a 3-star hotel",
            "Next day breakfast at hotel",
            "Tour of Kondapalli Fort and toy village",
            "Traditional Andhra-style lunch",
            "Visit to Prakasam Barrage and Kanaka Durga Temple"
          
          ]
        }
      ],
      inclusions: [
        "AC transportation for 2 days",
        "1-night accommodation in 3-star hotel",
        "All entry fees",
        "2 breakfasts, 2 lunches",
        "Professional guide",
        "Boat ride ticket"
      ],
      exclusions: [
        "Dinner on first day",
        "Personal shopping",
        "Any additional activities"
      ]
    }
  },

  3: {
    name: "3 Days Premium",
    basePrice: 6500,
    tax: 700,
    offers: [
      { text: "Free spa treatment", code: "RELAX3" },
      { text: "Early bird discount (book 14+ days in advance)", code: "EARLYBIRD" },
      { text: "Free airport transfer", code: "TRANSFER3" },
      { text: "Complimentary wine", code: "WINE3" }
    ],
    details: {
      itinerary: [
        {
          title: "Spiritual Retreat and Temple Journey",
          activities: [
            "Pickup from Tirupati airport/railway station",
            "Check-in at a luxury resort",
            "Visits to Kapila Theertham and Govindaraja Swamy Temple",
            "Evening cultural show and resort dinner",
            "Next day early VIP darshan at Tirumala",
            "Breakfast at temple premises",
            "Explore Silathoranam and nearby attractions",
            "Lunch at local restaurant and free time at resort"
          ]
        }
      ],
      inclusions: [
        "2 nights luxury accommodation",
        "All meals (breakfast, lunch, dinner)",
        "VIP darshan tickets",
        "All transportation in AC vehicle",
        "Professional guide",
        "Cultural show entry"
      ],
      exclusions: [
        "Personal donations at temples",
        "Special pooja expenses",
        "Laundry services"
      ]
    }
  },

  4: {
    name: "4 Days Deluxe",
    basePrice: 8500,
    tax: 900,
    offers: [
      { text: "Free helicopter tour upgrade", code: "FLYHIGH" },
      { text: "Honeymoon package with romantic dinner", code: "LOVE4" },
      { text: "Free adventure activity", code: "ADVENTURE4" },
      { text: "Complimentary massage", code: "MASSAGE4" }
    ],
    details: {
      itinerary: [
        {
          title: "Beachfront Getaway and Araku Excursion",
          activities: [
            "Arrival in Visakhapatnam and check-in at beachfront resort",
            "Relaxation at Rushikonda Beach and sunset cruise",
            "Dinner at a seafood restaurant",
            "Tour of Kailasagiri Hill Park and Submarine Museum",
            "Lunch and evening light show at TU 142 Aircraft Museum",
            "Full-day trip to Araku Valley with Borra Caves and tribal lunch",
            "Visit Bheemili Beach and Dutch Cemetery",
             "Full-day trip to Araku Valley with Borra Caves and tribal lunch"
          ]
        }
      ],
      inclusions: [
        "3 nights luxury beachfront accommodation",
        "All meals including special dinners",
        "All entry tickets and activities",
        "Private AC transportation",
        
      ],
      exclusions: [
        "Airfare to/from Visakhapatnam",
        "Personal shopping expenses",
        "Spa treatments (unless specified in offer)"
      ]
    }
  }
};


  // Initialize
  setMinDate();
  updatePriceSummary();
  updateTripDetails();
  setupFormValidation();
  setupEventListeners();
  setupPaymentMethodToggle();

  function setupEventListeners() {
    // Input event listeners
    [adultsInput, childrenInput, durationSelect].forEach(element => {
      element.addEventListener('input', updatePriceSummary);
    });

    // Duration select change listener
    durationSelect.addEventListener('change', function() {
      updatePriceSummary();
      updateTripDetails();
    });

    // Form submission
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }
      
      if (!termsCheckbox.checked) {
        showModal(termsModal);
        return;
      }
      
      // Show success modal
      showModal(successModal);
      bookingForm.reset();
      updatePriceSummary();
    });

    // Terms modal
    termsLink.addEventListener('click', function(e) {
      e.preventDefault();
      showModal(termsModal);
    });

    termsCheckbox.addEventListener('change', function() {
      if (this.checked) {
        showOffersToast();
      }
    });

    // Close buttons
    closeModalBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        closeAllModals();
      });
    });

    if (closeSuccessModalBtn) {
      closeSuccessModalBtn.addEventListener('click', function() {
        closeAllModals();
      });
    }

    if (closeToastBtn) {
      closeToastBtn.addEventListener('click', function() {
        hideToast();
      });
    }

    if (viewAllBtn) {
      viewAllBtn.addEventListener('click', showAllOffers);
    }

    window.addEventListener('click', function(e) {
      if (e.target.classList.contains('modal')) {
        closeAllModals();
      }
    });
  }

  function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardFields = document.getElementById('cardFields');
    const upiFields = document.getElementById('upiFields');
    const netBankingFields = document.getElementById('netBankingFields');

    paymentMethods.forEach(method => {
      method.addEventListener('change', function() {
        // Hide all payment fields first
        cardFields.style.display = 'none';
        upiFields.style.display = 'none';
        netBankingFields.style.display = 'none';
        
        // Show selected payment fields
        switch(this.value) {
          case 'creditCard':
          case 'debitCard':
            cardFields.style.display = 'block';
            break;
          case 'upi':
            upiFields.style.display = 'block';
            break;
          case 'netBanking':
            netBankingFields.style.display = 'block';
            break;
        }
      });
    });

    // Format card number input
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
      cardNumberInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '');
        if (value.length > 0) {
          value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
        }
        e.target.value = value;
      });
    }

    // Format expiry date input
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
      expiryDateInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
          value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
      });
    }
  }

  function updateTripDetails() {
    const duration = parseInt(durationSelect.value) || 1;
    const package = packageData[duration];
    
    let detailsHTML = `
      <div class="trip-details-section">
        <h3>${package.name} Itinerary</h3>
    `;
    
    // Add itinerary
    package.details.itinerary.forEach(day => {
      detailsHTML += `
        <div class="itinerary-day">
          
          <ul>
      `;
      
      day.activities.forEach(activity => {
        detailsHTML += `<li>${activity}</li>`;
      });
      
      detailsHTML += `
          </ul>
        </div>
      `;
    });
    
    // Add inclusions
    detailsHTML += `
        <h3>Inclusions</h3>
        <div class="inclusions-list">
    `;
    
    package.details.inclusions.forEach(inclusion => {
      detailsHTML += `
        <div class="inclusion-item">
          <i class="fas fa-check-circle"></i>
          <span>${inclusion}</span>
        </div>
      `;
    });
    
    detailsHTML += `
        </div>
        <h3>Exclusions</h3>
        <div class="inclusions-list">
    `;
    
    package.details.exclusions.forEach(exclusion => {
      detailsHTML += `
        <div class="inclusion-item">
          <i class="fas fa-times-circle"></i>
          <span>${exclusion}</span>
        </div>
      `;
    });
    
    detailsHTML += `
        </div>
      </div>
    `;
    
    tripDetailsContainer.innerHTML = detailsHTML;
  }

  function showModal(modal) {
    closeAllModals();
    modal.style.display = 'flex';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.style.display = 'none';
    });
  }

  function showToast() {
    offersToast.classList.add('show');
  }

  function hideToast() {
    offersToast.classList.remove('show');
  }

  function setMinDate() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const yyyy = tomorrow.getFullYear();
    const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const dd = String(tomorrow.getDate()).padStart(2, '0');
    
    tripDateInput.min = `${yyyy}-${mm}-${dd}`;
    tripDateInput.value = `${yyyy}-${mm}-${dd}`;
  }

  function updatePriceSummary() {
    const adults = parseInt(adultsInput.value) || 0;
    const children = parseInt(childrenInput.value) || 0;
    const duration = parseInt(durationSelect.value) || 1;
    
    const durationMultiplier = duration === 1 ? 1 : 
                            duration === 2 ? 1.8 : 
                            duration === 3 ? 2.5 : 3.2;
    
    const adultTotal = adults * packageData[duration].basePrice * durationMultiplier;
    const childTotal = children * (packageData[duration].basePrice * 0.6) * durationMultiplier;
    const taxes = packageData[duration].tax * (adults + children) * durationMultiplier;
    const total = adultTotal + childTotal + taxes;
    
    adultPriceEl.textContent = `₹${formatNumber(adultTotal)}`;
    childPriceEl.textContent = children > 0 ? `₹${formatNumber(childTotal)}` : '₹0';
    taxesEl.textContent = `₹${formatNumber(taxes)}`;
    totalAmountEl.textContent = `₹${formatNumber(total)}`;
  }

  function formatNumber(num) {
    return num.toLocaleString('en-IN');
  }

  function showOffersToast() {
    const duration = parseInt(durationSelect.value) || 1;
    const package = packageData[duration];
    
    let offersHTML = '';
    
    package.offers.forEach((offer, index) => {
      const hiddenClass = index >= 2 ? 'hidden' : '';
      offersHTML += `
        <div class="offer-item ${hiddenClass}">
          <p><strong>${package.name}:</strong> ${offer.text}</p>
          <span class="offer-code">Code: ${offer.code}</span>
        </div>
      `;
    });
    
    document.getElementById('offerList').innerHTML = offersHTML;
    
    // Show view all button only if there are more than 2 offers
    viewAllBtn.style.display = package.offers.length > 2 ? 'block' : 'none';
    
    showToast();
  }

  function showAllOffers() {
    const offerItems = document.querySelectorAll('.offer-item.hidden');
    offerItems.forEach(item => {
      item.classList.remove('hidden');
    });
    viewAllBtn.style.display = 'none';
  }

  function setupFormValidation() {
    // Validate on input (while typing)
    const fieldsToValidate = ['fullName', 'email', 'phone'];
    
    fieldsToValidate.forEach(fieldId => {
      const field = document.getElementById(fieldId);
      if (field) {
        field.addEventListener('input', validateField);
        field.addEventListener('blur', validateField);
      }
    });
  }

  function validateField(e) {
    const field = e.target;
    const fieldId = field.id;
    const errorElement = document.getElementById(`${fieldId}Error`);
    const value = field.value.trim();
    
    if (!validationPatterns[fieldId].test(value)) {
      if (errorElement) {
        errorElement.textContent = errorMessages[fieldId] || 'Invalid input';
      }
      field.classList.add('error');
      return false;
    } else {
      if (errorElement) {
        errorElement.textContent = '';
      }
      field.classList.remove('error');
      return true;
    }
  }

  function validateForm() {
    let isValid = true;
    const requiredFields = ['fullName', 'email', 'phone'];
    
    // Validate basic fields
    requiredFields.forEach(fieldId => {
      const field = document.getElementById(fieldId);
      if (field && !validateField({ target: field })) {
        isValid = false;
      }
    });
    
    return isValid;
  }
});
