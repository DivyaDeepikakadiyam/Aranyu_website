import { data } from './data.js';

document.addEventListener('DOMContentLoaded', function() {
    // Get the ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedId = urlParams.get('id');
    
    // Initial load - filter if ID is present
    if (selectedId) {
        const filteredCamp = data.camping.find(camp => camp.id === selectedId);
        if (filteredCamp) {
            renderCamping([filteredCamp]);
        } else {
            renderCamping(data.camping);
            document.getElementById('camping-search').value = selectedId;
            searchCamping();
        }
    } else {
        renderCamping(data.camping);
    }
    
    // Search setup
    const searchInput = document.getElementById('camping-search');
    const searchBtn = document.getElementById('search-btn');
    
    searchBtn.addEventListener('click', searchCamping);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchCamping();
    });
    
    function searchCamping() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = data.camping.filter(camp => {
            return camp.name.toLowerCase().includes(searchTerm) || 
                   camp.location.toLowerCase().includes(searchTerm) ||
                   camp.price.toLowerCase().includes(searchTerm) ||
                   camp.id.toLowerCase().includes(searchTerm);
        });
        renderCamping(filtered);
    }
    
    function renderCamping(camps) {
        const container = document.getElementById('camping-container');
        container.innerHTML = '';
        
        if (!camps || camps.length === 0) {
            container.innerHTML = '<p class="no-results">No camping options found matching your search.</p>';
            return;
        }
        
        camps.forEach(camp => {
            const card = document.createElement('div');
            card.className = 'listing-card';
            card.innerHTML = `
                <div class="listing-image" style="background-image: url('${camp.image || ''}')"></div>
                <div class="listing-content">
                    <h3>${camp.name || 'Camp Site'}</h3>
                    <p>${camp.location || 'Location not specified'} • ★${camp.rating || 'N/A'}</p>
                    <div class="listing-meta">
                        <span class="listing-price">${camp.price || 'Price not available'}</span>
                        <button class="btn-primary">Book Now</button>
                    </div>
                </div>
            `;
            
            card.querySelector('.btn-primary').addEventListener('click', () => {
                alert(`Booking ${camp.name}`);
            });
            
            container.appendChild(card);
        });
    }
});