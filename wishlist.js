// Sample tours data
if (typeof window.sampleTours === 'undefined') {
    window.sampleTours = [
        {
            id: 1,
            name: "Araku Valley",
            location: "Andhra Pradesh",
            image: "./images/stay2.jpg",
            description: "Beautiful hill station with coffee plantations",
            price: "₹8,499",
            duration: "3D/2N",
            saved: true
        },
        {
            id: 2,
            name: "Maredumilli",
            location: "Andhra Pradesh",
            image: "./images/stay1.jpg",
            description: "Lush green forests and waterfalls",
            price: "₹7,999",
            duration: "2D/1N",
            saved: true
        }
    ];
}

// Initialize wishlist page
function initWishlistPage() {
    console.log('Initializing wishlist page...');
    
    // Apply theme
    const currentTheme = localStorage.getItem('theme') || 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // Create toast notification element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
    
    // Get container
    const container = document.getElementById('wishlist-items');
    if (!container) {
        console.error('Wishlist container not found');
        return;
    }
    
    // Filter saved tours
    const savedTours = window.sampleTours.filter(tour => tour.saved);
    
    if (savedTours.length === 0) {
        container.innerHTML = `
            <div class="empty-wishlist">
                <i class="far fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Save your favorite tours to see them here</p>
                <button class="btn save-now-btn">
                    <i class="fas fa-plus"></i> Save Tours Now
                </button>
            </div>
        `;
        
        document.querySelector('.save-now-btn')?.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
        return;
    }
    
    // Render saved tours
    container.innerHTML = savedTours.map(tour => `
        <div class="wishlist-card" data-id="${tour.id}">
            <div class="card-image" style="background-image: url('${tour.image}')"></div>
            <div class="card-content">
                <h3>
                    ${tour.name}
                    <i class="fas fa-heart title-save-icon" data-id="${tour.id}" data-name="${tour.name}"></i>
                </h3>
                <p><i class="fas fa-map-marker-alt"></i> ${tour.location}</p>
                <p>${tour.description}</p>
                <div class="card-footer">
                    <span>${tour.price}</span>
                    <span>${tour.duration}</span>
                </div>
                <div class="card-actions">
                    
                    <button class="btn book-btn" data-id="${tour.id}">
                        <i class="fas fa-calendar-alt"></i> Book Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Function to show toast notification
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    // Add event listeners to unsave buttons and title icons
    document.querySelectorAll('.unsave-btn, .title-save-icon').forEach(element => {
        element.addEventListener('click', function(e) {
            e.stopPropagation();
            const card = this.closest('.wishlist-card');
            const tourId = parseInt(this.getAttribute('data-id'));
            const tourName = this.getAttribute('data-name');
            
            // Update data (remove from saved)
            const tourIndex = window.sampleTours.findIndex(t => t.id === tourId);
            if (tourIndex !== -1) {
                window.sampleTours[tourIndex].saved = false;
            }
            
            // Show toast notification
            showToast(`Removed "${tourName}" from wishlist`);
            
            // Remove from view
            card.style.transform = 'scale(0.95)';
            card.style.opacity = '0';
            setTimeout(() => card.remove(), 300);
            
            // Check if wishlist is now empty
            setTimeout(() => {
                if (!document.querySelector('.wishlist-card')) {
                    container.innerHTML = `
                        <div class="empty-wishlist">
                            <i class="far fa-heart"></i>
                            <h3>Your wishlist is empty</h3>
                            <p>Save your favorite tours to see them here</p>
                            <button class="btn save-now-btn">
                             Save Tours Now
                            </button>
                        </div>
                    `;
                    
                    document.querySelector('.save-now-btn')?.addEventListener('click', function() {
                        window.location.href = 'index.html';
                    });
                }
            }, 300);
        });
    });

}


window.initWishlistPage = initWishlistPage;


document.addEventListener('DOMContentLoaded', initWishlistPage);