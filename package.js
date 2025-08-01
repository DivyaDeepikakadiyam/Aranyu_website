import { data } from './data.js';



document.addEventListener('DOMContentLoaded', function () {
    const urlParams = new URLSearchParams(window.location.search);
    const selectedId = urlParams.get('id');

    // DOM elements
    const searchInput = document.getElementById('package-search');
    const searchBtn = document.getElementById('search-btn');
    const container = document.getElementById('packages-container');

    // Initial Load
    if (selectedId) {
        const filteredPackage = data.packages.find(pkg => pkg.id === selectedId);
        if (filteredPackage) {
            renderPackages([filteredPackage]);
        } else {
            renderPackages(data.packages);
            searchInput.value = selectedId;
            searchPackages();
        }
    } else {
        renderPackages(data.packages);
    }

    // Search Events
    searchBtn.addEventListener('click', searchPackages);
    searchInput.addEventListener('keyup', function (e) {
        if (e.key === 'Enter') searchPackages();
    });

    // Search Function
    function searchPackages() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const filtered = data.packages.filter(pkg => {
            return (
                pkg.title.toLowerCase().includes(searchTerm) ||
                pkg.description.toLowerCase().includes(searchTerm) ||
                pkg.price.toLowerCase().includes(searchTerm) ||
                pkg.id.toLowerCase().includes(searchTerm)
            );
        });
        renderPackages(filtered);
    }

    // Render Packages
    function renderPackages(packages) {
        container.innerHTML = '';

        if (!packages || packages.length === 0) {
            container.innerHTML = '<p class="no-results">No packages found matching your search.</p>';
            return;
        }

        packages.forEach(pkg => {
            const card = document.createElement('div');
            card.className = 'listing-card';
            card.innerHTML = `
                <div class="listing-image" style="background-image: url('${pkg.image || ''}')"></div>
                <div class="listing-content">
                    <h3>${pkg.title || 'Package'}</h3>
                    <p>${pkg.description || 'No description available'}</p>
                    <div class="listing-meta">
                        <span class="listing-price">${pkg.price || 'Price not available'}</span>
                        <button class="btn-primary" data-link="${pkg.link || '#'}">View Package</button>
                    </div>
                </div>
            `;

            const bookBtn = card.querySelector('.btn-primary');
            bookBtn.addEventListener('click', () => {
                const link = bookBtn.getAttribute('data-link');
                if (link && link !== '#') {
                    window.location.href = link;
                } else {
                    alert('Booking link not available.');
                }
            });

            container.appendChild(card);
        });
    }
});
