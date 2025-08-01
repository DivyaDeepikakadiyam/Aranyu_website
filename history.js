// travel-history.js
(function () {
    const tripsData = [
        {
            id: 1,
            destination: "Tirupati, AP",
            imageUrl: "./images/tirupati.jpg",
            date: "2023-05-15",
            checkIn: "2023-05-15",
            checkOut: "2023-05-17",
            duration: "2 days",
            description: "Visited the famous Venkateswara Temple and enjoyed the spiritual atmosphere.",
            rating: 5,
            cost: 7500,
            members: 2,
            package: "Standard Package",
            tags: ["Temple", "Spiritual", "Pilgrimage"]
        },
        {
            id: 2,
            destination: "Araku Valley, AP",
            imageUrl: "./images/stay2.jpg",
            date: "2022-11-10",
            checkIn: "2022-11-10",
            checkOut: "2022-11-13",
            duration: "3 days",
            description: "Explored the beautiful coffee plantations and scenic valleys of Araku.",
            rating: 4,
            cost: 12000,
            members: 4,
            package: "Premium Package",
            tags: ["Hill Station", "Nature", "Coffee"]
        },
        {
            id: 3,
            destination: "Maredumilli, AP",
            imageUrl: "./images/stay1.jpg",
            date: "2022-01-20",
            checkIn: "2022-01-20",
            checkOut: "2022-01-25",
            duration: "5 days",
            description: "Relaxed on beautiful beaches and enjoyed the vibrant nightlife.",
            rating: 4,
            cost: 18000,
            members: 2,
            package: "Deluxe Package",
            tags: ["Beach", "Party", "Relaxation"]
        },
        {
            id: 4,
            destination: "Ooty, India",
            imageUrl: "./images/ooty.jpg",
            date: "2021-12-15",
            checkIn: "2021-12-15",
            checkOut: "2021-12-19",
            duration: "4 days",
            description: "Experienced snowfall and visited the historic Ridge area.",
            rating: 5,
            cost: 15000,
            members: 3,
            package: "Family Package",
            tags: ["Hill Station", "Snow", "History"]
        },
        {
            id: 5,
            destination: "Puri, India",
            imageUrl: "./images/puri2.jpg",
            date: "2021-08-10",
            checkIn: "2021-08-10",
            checkOut: "2021-08-13",
            duration: "3 days",
            description: "Explored the Pink City's magnificent forts and palaces.",
            rating: 4,
            cost: 9000,
            members: 2,
            package: "Standard Package",
            tags: ["Heritage", "Forts", "Culture"]
        }
    ];

    let currentTheme = localStorage.getItem('theme') ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    function formatDate(dateString) {
        return new Date(dateString).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    function createTripCard(trip) {
        const tripCard = document.createElement('div');
        tripCard.className = 'trip-card';
        tripCard.innerHTML = `
            <div class="trip-image" style="background-image: url('${trip.imageUrl}')"></div>
            <div class="trip-content">
                <div class="trip-header">
                    <h3>${trip.destination}</h3>
                </div>
                <div class="trip-meta">
                </div>
                <div class="trip-rating">
                    ${'★'.repeat(trip.rating)}${'☆'.repeat(5 - trip.rating)}
                </div>
                <p class="trip-description">${trip.description}</p>
                <div class="trip-tags">
                    ${trip.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="view-details-btn" data-id="${trip.id}">View Details</button>
            </div>
        `;
        return tripCard;
    }

    function createTableRow(trip) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${trip.destination}</td>
            <td class="rating">${'★'.repeat(trip.rating)}${'☆'.repeat(5 - trip.rating)}</td>
            <td class="trip-description">${trip.description}</td>
            <td class="trip-actions">
                <div class="action-buttons-container">
                    <button class="view-details-btn" data-id="${trip.id}">View Details</button>
                </div>
            </td>
        `;
        return row;
    }

    function showTripDetails(tripId) {
        const trip = tripsData.find(t => t.id === tripId);
        if (!trip) return;

        // Remove existing modal if any
        const existingModal = document.querySelector('.modal');
        if (existingModal) {
            existingModal.remove();
        }

        // Create new modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.style.display = 'flex';
        modal.style.opacity = '1';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${trip.destination}</h2>
                <div class="modal-details">
                    <div class="detail-row">
                        <span class="detail-label">Booking Date:</span>
                        <span>${formatDate(trip.date)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Check-in:</span>
                        <span>${formatDate(trip.checkIn)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Check-out:</span>
                        <span>${formatDate(trip.checkOut)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Duration:</span>
                        <span>${trip.duration}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Package:</span>
                        <span>${trip.package}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Number of Members:</span>
                        <span>${trip.members}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Total Cost:</span>
                        <span>₹${trip.cost.toLocaleString()}</span>
                    </div>
                    <div class="detail-row full-width">
                        <span class="detail-label">Description:</span>
                        <p>${trip.description}</p>
                    </div>
                    <div class="detail-row full-width">
                        <span class="detail-label">Tags:</span>
                        <div class="modal-tags">
                            ${trip.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal when clicking the X button
        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
                modal.remove();
            }, 300);
        });

        // Close modal when clicking outside the content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.opacity = '0';
                setTimeout(() => {
                    modal.style.display = 'none';
                    modal.remove();
                }, 300);
            }
        });
    }

    function renderTrips(filteredTrips = null) {
        const tripsToRender = filteredTrips || tripsData;
        const tripsContainer = document.getElementById('trips-container');
        const tripsTableBody = document.querySelector('#trips-table tbody');

        if (!tripsContainer || !tripsTableBody) return;

        tripsContainer.innerHTML = '';
        tripsTableBody.innerHTML = '';

        if (tripsToRender.length === 0) {
            const msg = '<p class="no-trips">No trips found matching your criteria.</p>';
            tripsContainer.innerHTML = msg;
            tripsTableBody.innerHTML = `<tr><td colspan="7">${msg}</td></tr>`;
            return;
        }

        tripsToRender.forEach(trip => {
            tripsContainer.appendChild(createTripCard(trip));
            tripsTableBody.appendChild(createTableRow(trip));
        });

        // Add event listeners to all view details buttons
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const tripId = parseInt(this.getAttribute('data-id'));
                showTripDetails(tripId);
            });
        });

        populateYearFilter(tripsToRender);
    }

    function populateYearFilter(trips) {
        const yearFilter = document.getElementById('year-filter');
        if (!yearFilter) return;

        while (yearFilter.options.length > 1) {
            yearFilter.remove(1);
        }

        const years = [...new Set(trips.map(trip => trip.date.split('-')[0]))]
            .sort((a, b) => b - a);

        years.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            yearFilter.appendChild(option);
        });
    }

    function setupSearch() {
        const searchInput = document.getElementById('search-input');
        if (!searchInput) return;

        searchInput.addEventListener('input', debounce(() => {
            const searchTerm = searchInput.value.toLowerCase();
            const filtered = tripsData.filter(trip =>
                trip.destination.toLowerCase().includes(searchTerm) ||
                trip.description.toLowerCase().includes(searchTerm) ||
                trip.tags.some(tag => tag.toLowerCase().includes(searchTerm))
            );
            renderTrips(filtered);
        }, 300));
    }

    function setupYearFilter() {
        const yearFilter = document.getElementById('year-filter');
        if (!yearFilter) return;

        yearFilter.addEventListener('change', () => {
            const year = yearFilter.value;
            const filtered = year === 'all' ? tripsData :
                tripsData.filter(trip => trip.date.startsWith(year));
            renderTrips(filtered);
        });
    }

    function setupViewToggle() {
        const gridViewBtn = document.getElementById('grid-view-btn');
        const tableViewBtn = document.getElementById('table-view-btn');
        const tripsContainer = document.getElementById('trips-container');
        const tripsTableContainer = document.getElementById('trips-table-container');

        if (!gridViewBtn || !tableViewBtn || !tripsContainer || !tripsTableContainer) return;

        gridViewBtn.onclick = () => {
            gridViewBtn.classList.add('active');
            tableViewBtn.classList.remove('active');
            tripsContainer.style.display = 'grid';
            tripsTableContainer.style.display = 'none';
        };

        tableViewBtn.onclick = () => {
            tableViewBtn.classList.add('active');
            gridViewBtn.classList.remove('active');
            tripsContainer.style.display = 'none';
            tripsTableContainer.style.display = 'block';
        };
    }

    function debounce(func, delay) {
        let timeout;
        return function () {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, arguments), delay);
        };
    }

    function initializeComponents() {
        renderTrips();
        applyTheme(currentTheme);
    }

    function setupEventListeners() {
        setupSearch();
        setupYearFilter();
        setupViewToggle();
    }

    window.initHistoryPage = function () {
        const contentContainer = document.getElementById('content-container');
        if (!contentContainer) return;

        initializeComponents();
        setupEventListeners();

        // Make content visible immediately
        contentContainer.style.opacity = '1';
    };

    // Call immediately if DOM is ready
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        window.initHistoryPage();
    } else {
        document.addEventListener('DOMContentLoaded', window.initHistoryPage);
    }
})();