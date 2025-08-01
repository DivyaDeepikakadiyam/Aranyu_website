import { data } from './data.js';


document.addEventListener('DOMContentLoaded', function() {
    // Get the ID from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const selectedId = urlParams.get('id');
    
    // Initial load - filter if ID is present
    if (selectedId) {
        const filteredTransport = data.transport.find(option => option.id === selectedId);
        if (filteredTransport) {
            renderTransport([filteredTransport]);
        } else {
            renderTransport(data.transport);
            document.getElementById('transport-search').value = selectedId;
            searchTransport();
        }
    } else {
        renderTransport(data.transport);
    }
    
    // Search setup
    const searchInput = document.getElementById('transport-search');
    const searchBtn = document.getElementById('search-btn');
    
    searchBtn.addEventListener('click', searchTransport);
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchTransport();
    });
    
    function searchTransport() {
        const searchTerm = searchInput.value.toLowerCase();
        const filtered = data.transport.filter(option => {
            return option.type.toLowerCase().includes(searchTerm) || 
                   option.description.toLowerCase().includes(searchTerm) ||
                   option.price.toLowerCase().includes(searchTerm) ||
                   option.id.toLowerCase().includes(searchTerm);
        });
        renderTransport(filtered);
    }
    
    function renderTransport(options) {
        const container = document.getElementById('transport-container');
        container.innerHTML = '';
        
        if (!options || options.length === 0) {
            container.innerHTML = '<p class="no-results">No transport options found matching your search.</p>';
            return;
        }
        
        options.forEach(option => {
            const card = document.createElement('div');
            card.className = 'listing-card transport-card';
            card.innerHTML = `
                <div class="listing-image" style="background-image: url('${option.image || ''}')"></div>
                <div class="listing-content">
                    <h3>${option.type || 'Transport'}</h3>
                    <p>${option.description || 'No description available'}</p>
                    <div class="listing-meta">
                        <span class="listing-price">${option.price || 'Price not available'}</span>
                        <button class="btn-primary">Book Now</button>
                    </div>
                </div>
            `;
            
            card.querySelector('.btn-primary').addEventListener('click', () => {
                alert(`Booking ${option.type}`);
            });
            
            container.appendChild(card);
        });
    }
});