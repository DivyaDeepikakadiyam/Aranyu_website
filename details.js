import { data } from './data.js';

// Main initialization function
function initApp() {
  populateSelectOptions();
  setupServiceTabs();
  setupSearchForms();
  setupDropdownBehaviors();
}

// Populate all select dropdowns
function populateSelectOptions() {
  // Packages select
  const packageSelect = document.getElementById('package-select');
  if (packageSelect && data.packages) {
    data.packages.forEach(pkg => {
      const option = new Option(pkg.title, pkg.id);
      packageSelect.add(option);
    });
  }

  // Hotels select
  const hotelSelect = document.getElementById('hotel-select');
  if (hotelSelect && data.hotels) {
    data.hotels.forEach(hotel => {
      const option = new Option(hotel.name, hotel.id);
      if (hotel.rating) {
        option.text += ` (${'★'.repeat(hotel.rating)}${'☆'.repeat(5-hotel.rating)})`;
      }
      hotelSelect.add(option);
    });
  }

  // Transport select
  const transportSelect = document.getElementById('transport');
  if (transportSelect && data.transport) {
    data.transport.forEach(trans => {
      const option = new Option(`${trans.type} (${trans.capacity} people)`, trans.id);
      transportSelect.add(option);
    });
  }

  // Devotional select
  const devotionalSelect = document.getElementById('devotional-select');
  if (devotionalSelect && data.devotional) {
    data.devotional.forEach(dev => {
      const option = new Option(dev.title, dev.id);
      if (dev.city) {
        option.text += `, ${dev.city}`;
      }
      devotionalSelect.add(option);
    });
  }

  // Camping select
  const campingSelect = document.getElementById('camping-type');
  if (campingSelect && data.camping) {
    data.camping.forEach(camp => {
      const option = new Option(`${camp.name} - ${camp.location}`, camp.id);
      campingSelect.add(option);
    });
  }

  // Food options select
  const foodSelect = document.getElementById('food-option-select');
  if (foodSelect) {
    const foodOptions = [
      { value: "veg", text: "Vegetarian Only" },
      { value: "nonveg", text: "Non-Vegetarian Available" },
      { value: "jain", text: "Jain Options Available" }
    ];
    foodOptions.forEach(opt => foodSelect.add(new Option(opt.text, opt.value)));
  }
}

// Setup service tab switching
function setupServiceTabs() {
  const serviceIcons = document.querySelectorAll('.service-icon');
  
  serviceIcons.forEach(icon => {
    icon.addEventListener('click', function(e) {
      e.preventDefault();
      const service = this.dataset.service;
      
      // Update active states
      serviceIcons.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
      
      // Show correct search bar
      document.querySelectorAll('.search-bar').forEach(bar => {
        bar.classList.remove('active');
      });
      const activeBar = document.querySelector(`.search-bar[data-service="${service}"]`);
      if (activeBar) {
        activeBar.classList.add('active');
      }
    });
  });
}

// Setup search form submissions
function setupSearchForms() {
  document.querySelectorAll('.search-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const service = this.dataset.service;
      const form = this.closest('.search-form');
      if (form) {
        const searchData = collectFormData(form, service);
        
        // Here you would typically send this data to your search function
        console.log(`Searching for ${service}:`, searchData);
        const results = searchService(service, searchData);
        
        // For demo purposes, show results in console
        console.log(`Found ${results.length} results for ${service}`, results);
      }
    });
  });
}

// Collect form data into an object
function collectFormData(form, service) {
  const formData = { service };
  const inputs = form.querySelectorAll('input, select, textarea');
  
  inputs.forEach(input => {
    if (input.type === 'checkbox') {
      formData[input.id] = input.checked;
    } else {
      formData[input.id] = input.value;
    }
  });
  
  return formData;
}

// Enhanced dropdown behaviors
function setupDropdownBehaviors() {
  document.querySelectorAll('select').forEach(select => {
    const wrapper = select.closest('.select-wrapper');
    if (!wrapper) return;
    
    // Expand/collapse functionality
    select.addEventListener('focus', function() {
      this.size = Math.min(this.options.length, 5);
      wrapper.classList.add('expanded');
    });
    
    select.addEventListener('blur', function() {
      this.size = 1;
      wrapper.classList.remove('expanded');
    });
    
    // Keyboard navigation
    select.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        this.blur();
      }
    });
    
    // Better mobile experience
    if ('ontouchstart' in window) {
      select.addEventListener('touchstart', function(e) {
        if (this.size === 1) {
          this.focus();
          e.preventDefault();
        }
      }, { passive: false });
    }
  });
}

// Search function
function searchService(service, criteria) {
  if (!data[service]) return [];
  
  // Filter data based on criteria
  let results = [];
  switch(service) {
    case 'packages':
      results = data.packages.filter(pkg => 
        (!criteria['from-date'] || (pkg.availableFrom && pkg.availableFrom <= criteria['from-date'])) &&
        (!criteria['to-date'] || (pkg.availableTo && pkg.availableTo >= criteria['to-date']))
      );
      break;
    case 'hotels':
      results = data.hotels.filter(hotel => 
        (!criteria['check-in'] || hotel.available) &&
        (!criteria['food-included'] || hotel.hasRestaurant)
      );
      break;
    case 'transport':
      results = data.transport.filter(trans => 
        (!criteria['pickup-time'] || trans.available) &&
        (!criteria['overnight'] || trans.overnightService)
      );
      break;
    case 'devotional':
      results = data.devotional.filter(dev => 
        (!criteria['devotional-from'] || dev.available) &&
        (!criteria['devotional-stay'] || dev.hasAccommodation)
      );
      break;
    case 'camping':
      results = data.camping.filter(camp => 
        (!criteria['tents'] || camp.availableTents >= parseInt(criteria['tents'])) &&
        (!criteria['fire-camp'] || camp.firePitAvailable)
      );
      break;
    default:
      console.warn(`Unknown service type: ${service}`);
  }
  
  return results;
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);