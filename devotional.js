import { data } from './data.js';

document.addEventListener('DOMContentLoaded', function() {
    // Get the ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedId = urlParams.get('id');
    
    // Initial load - filter if ID is present
    if (selectedId) {
        const filteredTour = data.devotional.find(tour => tour.id === selectedId);
        if (filteredTour) {
            renderDevotional([filteredTour]);
        } else {
            renderDevotional(data.devotional);
            document.getElementById('devotional-search').value = selectedId;
            searchDevotional();
        }
    } else {
        renderDevotional(data.devotional);
    }
    
    // Search setup
    const searchInput = document.getElementById('devotional-search');
    const searchBtn = document.getElementById('search-btn');
    
    searchBtn.addEventListener('click', searchDevotional);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchDevotional();
    });
    
    function searchDevotional() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = data.devotional.filter(tour => {
            return tour.title.toLowerCase().includes(searchTerm) || 
                   tour.description.toLowerCase().includes(searchTerm) ||
                   tour.price.toLowerCase().includes(searchTerm) ||
                   tour.id.toLowerCase().includes(searchTerm);
        });
        renderDevotional(filtered);
    }
    
    function renderDevotional(tours) {
        const container = document.getElementById('devotional-container');
        container.innerHTML = '';
        
        if (!tours || tours.length === 0) {
            container.innerHTML = '<p class="no-results">No devotional tours found matching your search.</p>';
            return;
        }
        
        tours.forEach(tour => {
            const card = document.createElement('div');
            card.className = 'listing-card';
            card.innerHTML = `
                <div class="listing-image" style="background-image: url('${tour.image || ''}')"></div>
                <div class="listing-content">
                    <h3>${tour.title || 'Devotional Tour'}</h3>
                    <p>${tour.description || 'No description available'}</p>
                    <div class="listing-meta">
                        <span class="listing-price">${tour.price || 'Price not available'}</span>
                        <button class="btn-primary">Book Now</button>
                    </div>
                </div>
            `;
            
            card.querySelector('.btn-primary').addEventListener('click', () => {
                alert(`Booking ${tour.title}`);
            });
            
            container.appendChild(card);
        });
    }
});