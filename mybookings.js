function initBookingsPage() {
    // Bookings data array
    const bookingsData = [
        {
            tripId: '#AP100001',
            packageName: 'Araku Valley Hill Station Araku hfdsjfi dieurie fhdgfd shuwey',
            date: '2025-07-11',
            status: 'Cancelled',
            paymentMode: 'Online',
            paymentStatus: 'Unpaid',
            phoneNumber: '9743567006',
            timeSlot: '9 AM',
            totalPrice: '9000',
            membersCount: '4'
        },
        {
            tripId: '#AP100002',
            packageName: 'Lambasingi Hills',
            date: '2025-07-15',
            status: 'Confirmed',
            paymentMode: 'Online',
            paymentStatus: 'Paid',
            phoneNumber: '6634258990',
            timeSlot: '10 AM',
            totalPrice: '8500',
            membersCount: '2'
        },
        {
            tripId: '#AP100003',
            packageName: 'Kakinada Beach',
            date: '2025-06-20',
            status: 'Confirmed',
            paymentMode: 'Offline',
            paymentStatus: 'Paid',
            phoneNumber: '9355672634',
            timeSlot: '11 AM',
            totalPrice: '9500',
            membersCount: '3'
        },
        {
            tripId: '#AP100004',
            packageName: 'Suryalanka Beach',
            date: '2025-08-01',
            status: 'Cancelled',
            paymentMode: 'Offline',
            paymentStatus: 'Unpaid',
            phoneNumber: '9743567260',
            timeSlot: '12 PM',
            totalPrice: '7000',
            membersCount: '4'
        },
        {
            tripId: '#AP100005',
            packageName: 'Tirumala Darshan',
            date: '2025-09-12',
            status: 'Confirmed',
            paymentMode: 'Online',
            paymentStatus: 'Paid',
            phoneNumber: '9849567006',
            timeSlot: '8 AM',
            totalPrice: '6000',
            membersCount: '5'
        },
        {
            tripId: '#AP100006',
            packageName: 'Vijayawada Temples',
            date: '2025-10-05',
            status: 'Confirmed',
            paymentMode: 'Online',
            paymentStatus: 'Paid',
            phoneNumber: '9743555436',
            timeSlot: '9 AM',
            totalPrice: '6500',
            membersCount: '3'
        },
        {
            tripId: '#AP100007',
            packageName: 'Papikondalu River Cruise',
            date: '2025-11-03',
            status: 'Cancelled',
            paymentMode: 'Offline',
            paymentStatus: 'Unpaid',
            phoneNumber: '9732157006',
            timeSlot: '10 AM',
            totalPrice: '7200',
            membersCount: '2'
        },
        {
            tripId: '#AP100008',
            packageName: 'Rajahmundry Tour',
            date: '2025-12-20',
            status: 'Confirmed',
            paymentMode: 'Online',
            paymentStatus: 'Paid',
            phoneNumber: '9753462797',
            timeSlot: '11 AM',
            totalPrice: '8700',
            membersCount: '4'
        },
        {
            tripId: '#AP100009',
            packageName: 'Amaravati Buddhist Circuit',
            date: '2025-10-19',
            status: 'Confirmed',
            paymentMode: 'Online',
            paymentStatus: 'Paid',
            phoneNumber: '8865524794',
            timeSlot: '9 AM',
            totalPrice: '8000',
            membersCount: '3'
        },
        {
            tripId: '#AP100010',
            packageName: 'Gandikota Adventure',
            date: '2025-11-27',
            status: 'Cancelled',
            paymentMode: 'Offline',
            paymentStatus: 'Unpaid',
            phoneNumber: '9934445627',
            timeSlot: '9 AM',
            totalPrice: '7500',
            membersCount: '2'
        }
    ];
    
    const bookingsList = document.getElementById('bookingsList');
    const searchInput = document.getElementById('searchBookings');
    const statCards = document.querySelectorAll('.stat-card');
    const modal = document.getElementById('bookingDetailsModal');
    const closeBtn = document.querySelector('.close-btn');
    
    let filteredBookings = [...bookingsData];
    let currentFilter = 'all';

    // Format date for display
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    }

    // Truncate long package names for table display
    function truncatePackageName(name) {
        const maxLength = 20; // Show first 20 characters
        if (name.length > maxLength) {
            return name.substring(0, maxLength) + '...';
        }
        return name;
    }

    // Render bookings to the table
    function renderBookings() {
        if (!bookingsList) return;
        
        bookingsList.innerHTML = '';

        if (filteredBookings.length === 0) {
            bookingsList.innerHTML = '<tr><td colspan="5" style="text-align:center;">No bookings found.</td></tr>';
            return;
        }

        filteredBookings.forEach(booking => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${booking.tripId}</td>
                <td title="${booking.packageName}">${truncatePackageName(booking.packageName)}</td>
                <td>${formatDate(booking.date)}</td>
                <td><span class="booking-status ${booking.status.toLowerCase()}">${booking.status}</span></td>
                <td>
                    <button class="action-btn view-btn" data-id="${booking.tripId}">View</button>
                </td>
            `;
            bookingsList.appendChild(row);
        });

        // Add event listeners to view buttons
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const tripId = this.getAttribute('data-id');
                showBookingDetails(tripId);
            });
        });
    }

    // Filter bookings based on status and update active card
    function filterBookings(filter) {
        currentFilter = filter;

        // Update active state of stat cards
        statCards.forEach(card => {
            card.classList.remove('active');
            if (card.getAttribute('data-filter') === filter) {
                card.classList.add('active');
            }
        });

        if (filter === 'all') {
            filteredBookings = [...bookingsData];
        } else if (filter === 'upcoming') {
            const now = new Date();
            filteredBookings = bookingsData.filter(b => 
                new Date(b.date) > now && b.status === 'Confirmed'
            );
        } else {
            filteredBookings = bookingsData.filter(b => 
                b.status.toLowerCase() === filter
            );
        }

        renderBookings();
    }

    // Show booking details in modal
    function showBookingDetails(tripId) {
        if (!modal) return;
        
        const booking = bookingsData.find(b => b.tripId === tripId);
        if (!booking) return;

        document.getElementById('bookingModalTitle').innerHTML = `
            ${booking.packageName} - ${booking.tripId}
            <span class="booking-status ${booking.status.toLowerCase()}">
                ${booking.status}
            </span>
        `;
        
        const detailsContent = document.getElementById('bookingDetailsContent');
        if (!detailsContent) return;
        
        detailsContent.innerHTML = `
            <div class="booking-detail-item">
                <div class="booking-detail-label">Package Name</div>
                <div class="booking-detail-value">${booking.packageName}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Trip Date</div>
                <div class="booking-detail-value">${formatDate(booking.date)}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Time Slot</div>
                <div class="booking-detail-value">${booking.timeSlot}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Payment Mode</div>
                <div class="booking-detail-value">${booking.paymentMode}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Payment Status</div>
                <div class="booking-detail-value">${booking.paymentStatus}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Contact Number</div>
                <div class="booking-detail-value">${booking.phoneNumber}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Total Members</div>
                <div class="booking-detail-value">${booking.membersCount}</div>
            </div>
            <div class="booking-detail-item">
                <div class="booking-detail-label">Total Price</div>
                <div class="booking-detail-value">₹${booking.totalPrice}</div>
            </div>
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
        if (!modal) return;
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event listeners
    if (statCards && statCards.length > 0) {
        statCards.forEach(card => {
            card.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                filterBookings(filter);
            });
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const keyword = this.value.toLowerCase().trim();

            let baseList = [...bookingsData];

            if (currentFilter === 'upcoming') {
                baseList = baseList.filter(b =>
                    new Date(b.date) > new Date() && b.status === 'Confirmed'
                );
            } else if (currentFilter && currentFilter !== 'all') {
                baseList = baseList.filter(b =>
                    b.status.toLowerCase() === currentFilter
                );
            }

            filteredBookings = baseList.filter(b =>
                b.tripId.toLowerCase().includes(keyword) ||
                b.packageName.toLowerCase().includes(keyword) ||
                b.status.toLowerCase().includes(keyword)
            );

            renderBookings();
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModal();
        }
    });

    // Initial render - highlight "All" card by default
    filterBookings('all');
}

// Add to window object for sidebar.js to access
window.initBookingsPage = initBookingsPage;