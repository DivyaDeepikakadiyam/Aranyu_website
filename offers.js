function initOffersPage() {

    const checkReady = (callback) => {
        const check = () => {
            
            const stylesLoaded = Array.from(document.styleSheets).some(sheet => 
                sheet.href && sheet.href.includes('offers.css'));
            
            if (document.readyState === 'complete' && stylesLoaded) {
                callback();
            } else {
                setTimeout(check, 50);
            }
        };
        check();
    };

    // Add scroll to limited offers functionality with heading visibility
    function setupLimitedOffersButton() {
        const limitedOffersBtn = document.getElementById('limited-offers-btn');
        if (limitedOffersBtn) {
            limitedOffersBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const limitedSection = document.getElementById('limited-offers');
                if (limitedSection) {
                    const headerOffset = 100;
                    const elementPosition = limitedSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    limitedSection.style.animation = 'highlight 2s';
                    limitedSection.style.scrollMarginTop = headerOffset + 'px';
                    
                    setTimeout(() => {
                        limitedSection.style.scrollMarginTop = '';
                        limitedSection.style.animation = '';
                    }, 2000);
                }
            });
        }
    }

    // Countdown timer
    function updateCountdown() {
        const now = new Date();
        const endDate = new Date();
        endDate.setDate(now.getDate() + 3);
        endDate.setHours(12, 45, 30);
        
        const diff = endDate - now;
        
        if (diff <= 0) {
            const timerElement = document.querySelector('.offer-timer');
            if (timerElement) {
                timerElement.innerHTML = '<div class="timer-ended">Offer Expired</div>';
            }
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        const daysElement = document.getElementById('days');
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        if (daysElement) daysElement.textContent = days.toString().padStart(2, '0');
        if (hoursElement) hoursElement.textContent = hours.toString().padStart(2, '0');
        if (minutesElement) minutesElement.textContent = minutes.toString().padStart(2, '0');
        if (secondsElement) secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    
    function startCountdown() {
        updateCountdown();
        return setInterval(updateCountdown, 1000);
    }
    
    // Coupon copy functionality
    function setupCouponButtons() {
        document.querySelectorAll('.coupon-cta').forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const couponCode = this.closest('.coupon-body')?.querySelector('strong')?.textContent;
                if (!couponCode) return;
                
                navigator.clipboard.writeText(couponCode).then(() => {
                    const originalText = this.textContent;
                    this.textContent = 'Copied!';
                    this.style.backgroundColor = '#27ae60';
                    setTimeout(() => {
                        this.textContent = originalText;
                        this.style.backgroundColor = '';
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy:', err);
                });
            });
        });
    }
    
    // Initialize all functionality
    function initializeAll() {
        setupLimitedOffersButton();
        const timerInterval = startCountdown();
        setupCouponButtons();
        
        // Cleanup function
        return () => {
            clearInterval(timerInterval);
        };
    }
    
    // Wait for everything to be ready before initializing
    checkReady(() => {
        const cleanup = initializeAll();
        
        // Cleanup when page changes
        window.addEventListener('beforeunload', cleanup);
    });
    
    // Expose the init function
    return {
        init: () => checkReady(initializeAll)
    };
}

// Initialize immediately if this is the main page
if (document.getElementById('offers-container')) {
    initOffersPage();
}

// Export for dynamic loading
window.initOffersPage = initOffersPage;