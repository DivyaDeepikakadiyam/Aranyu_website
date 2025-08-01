// Wait for the page to fully load before running JavaScript
document.addEventListener('DOMContentLoaded', function() {
  
  // ======================
  // IMPACT STATS COUNTER
  // ======================
  function setupImpactStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    // Check if any counters exist on the page
    if (statNumbers) {
      statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const duration = 2000; // How long the animation should take (2 seconds)
        const step = target / (duration / 16); // Calculate how much to increment each frame
        
        let current = 0; // Start counting from 0
        
        // Function to update the number display
        const updateCount = () => {
          current += step; // Add the step amount
          if (current < target) {
            stat.textContent = Math.floor(current); // Show current number
            requestAnimationFrame(updateCount); // Continue animation
          } else {
            stat.textContent = target; // When we reach the target, show exact number
          }
        };
        
        // Only start counting when the element is visible on screen
        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            updateCount(); // Start counting
            observer.unobserve(stat); // Stop observing once started
          }
        });
        
        observer.observe(stat); // Start watching the element
      });
    }
  }
  
  // ======================
  // TESTIMONIAL SLIDER
  // ======================
  function setupTestimonialSlider() {
    // Get all slider elements
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0; // Track which slide is currently showing
    
    // Function to show a specific slide
    function showSlide(index) {
      // Hide all slides and deactivate all dots
      slides.forEach(slide => slide.classList.remove('active'));
      dots.forEach(dot => dot.classList.remove('active'));
      
      // Show the selected slide and activate its dot
      slides[index].classList.add('active');
      dots[index].classList.add('active');
      currentSlide = index;
    }
    
    // Go to next slide
    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length; // Loop back to first slide if at end
      showSlide(currentSlide);
    }
    
    // Go to previous slide
    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length; // Loop to last slide if at start
      showSlide(currentSlide);
    }
    
    // Auto-advance every 3 seconds
    let slideInterval = setInterval(nextSlide, 3000);
    
    // Pause auto-slide when user hovers over slider
    const slider = document.querySelector('.testimonials-slider');
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', () => {
      slideInterval = setInterval(nextSlide, 3000);
    });
    
    // Button controls
    nextBtn.addEventListener('click', () => {
      clearInterval(slideInterval); // Stop auto-slide when user clicks
      nextSlide();
    });
    
    prevBtn.addEventListener('click', () => {
      clearInterval(slideInterval); // Stop auto-slide when user clicks
      prevSlide();
    });
    
    // Dot controls - click a dot to go to that slide
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        clearInterval(slideInterval); // Stop auto-slide when user clicks
        showSlide(index);
      });
    });
    
    // Show first slide when page loads
    showSlide(0);
  }
  
  // ======================
  // FAQ TOGGLE
  // ======================
  function setupFAQs() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
        // First close all other open FAQs
        faqQuestions.forEach(otherQuestion => {
          if (otherQuestion !== question) {
            const otherAnswer = otherQuestion.nextElementSibling;
            otherQuestion.classList.remove('active');
            otherAnswer.style.maxHeight = null;
            otherQuestion.querySelector('i').classList.remove('fa-chevron-up');
            otherQuestion.querySelector('i').classList.add('fa-chevron-down');
          }
        });
        
        // Then toggle the clicked FAQ
        const answer = question.nextElementSibling;
        const icon = question.querySelector('i');
        
        question.classList.toggle('active');
        
        if (question.classList.contains('active')) {
          answer.style.maxHeight = answer.scrollHeight + 'px'; // Expand answer
          icon.classList.remove('fa-chevron-down');
          icon.classList.add('fa-chevron-up'); // Change icon
        } else {
          answer.style.maxHeight = null; // Collapse answer
          icon.classList.remove('fa-chevron-up');
          icon.classList.add('fa-chevron-down'); // Change icon
        }
      });
    });
  } 
  // Initialize all functionality
  setupImpactStats();
  setupTestimonialSlider();
  setupFAQs();
  setupSmoothScrolling();
  setupMobileMenu();
});

//partners

// In your about.js file
document.addEventListener('DOMContentLoaded', function() {
  // Continuous scrolling for travel partners
  const initPartnerScroll = function() {
    const collabScrollContainer = document.querySelector('.collab-scroll-container');
    const collabScrollTrack = document.querySelector('.collab-scroll-track');
    const collabCards = document.querySelectorAll('.collab-card');
    
    if (!collabScrollTrack || collabCards.length === 0) return;
    
    // Clone all cards for seamless looping
    collabCards.forEach(card => {
      const clone = card.cloneNode(true);
      collabScrollTrack.appendChild(clone);
    });
    
    let animationId;
    let scrollPosition = 0;
    let scrollSpeed = 1;
    let isPaused = false;
    
    const scrollPartners = function() {
      if (isPaused) return;
      
      const trackWidth = collabScrollTrack.scrollWidth / 2;
      scrollPosition -= scrollSpeed;
      
      // Reset position when scrolled halfway
      if (Math.abs(scrollPosition) >= trackWidth) {
        scrollPosition = 0;
      }
      
      collabScrollTrack.style.transform = `translateX(${scrollPosition}px)`;
      animationId = requestAnimationFrame(scrollPartners);
    };
    
    // Start scrolling
    scrollPartners();
    
    // Pause on hover
    collabScrollContainer.addEventListener('mouseenter', function() {
      isPaused = true;
    });
    
    collabScrollContainer.addEventListener('mouseleave', function() {
      isPaused = false;
      scrollPartners();
    });
    
    // Touch support for mobile
    let touchStartX = 0;
    let isDragging = false;
    
    collabScrollContainer.addEventListener('touchstart', function(e) {
      touchStartX = e.touches[0].clientX;
      isDragging = true;
      isPaused = true;
    });
    
    collabScrollContainer.addEventListener('touchmove', function(e) {
      if (!isDragging) return;
      const touchX = e.touches[0].clientX;
      const diff = touchStartX - touchX;
      
      scrollPosition -= diff;
      collabScrollTrack.style.transform = `translateX(${scrollPosition}px)`;
      touchStartX = touchX;
    });
    
    collabScrollContainer.addEventListener('touchend', function() {
      isDragging = false;
      isPaused = false;
      scrollPartners();
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
      cancelAnimationFrame(animationId);
      scrollPosition = 0;
      collabScrollTrack.style.transform = 'translateX(0)';
      scrollPartners();
    });
  };
  
  // Initialize when partners are loaded
  if (document.querySelector('#collab-partners')) {
    initPartnerScroll();
  }
});