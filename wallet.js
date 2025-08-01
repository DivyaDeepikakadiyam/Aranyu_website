function initWalletPage() {
    // Sample wallet and refund data
    const walletData = {
        balance: "₹12,450.00",
       refunds : [
  {
    id: 1,
    title: "Flight cancellation - Mumbai to Delhi",
    amount: "+₹4,500.00",
    date: "Today, 10:45 AM",
    type: "refund",
    status: "completed"
  },
  {
    id: 2,
    title: "Hotel booking - Goa Resort",
    amount: "+₹7,200.00",
    date: "Yesterday, 3:30 PM",
    type: "refund",
    status: "completed"
  },
  {
    id: 3,
    title: "Train ticket - Rajdhani Express",
    amount: "-₹2,300.00",
    date: "2 days ago",
    type: "payment",
    status: "processing"
  },
  {
    id: 4,
    title: "Bus booking - Bangalore to Chennai",
    amount: "-₹1,200.00",
    date: "3 days ago",
    type: "payment",
    status: "completed"
  },
  {
    id: 5,
    title: "Cab refund - Pune city ride",
    amount: "+₹350.00",
    date: "4 days ago",
    type: "refund",
    status: "completed"
  },
  {
    id: 6,
    title: "Flight cancellation - Delhi to Jaipur",
    amount: "+₹2,800.00",
    date: "5 days ago",
    type: "refund",
    status: "processing"
  },
  {
    id: 7,
    title: "Hotel booking - Ooty Hilltop",
    amount: "-₹5,000.00",
    date: "1 week ago",
    type: "payment",
    status: "completed"
  },
  {
    id: 8,
    title: "Train ticket - Hyderabad to Vizag",
    amount: "-₹1,750.00",
    date: "1 week ago",
    type: "payment",
    status: "processing"
  }
]

    };

    // Initialize wallet balance
    const walletBalance = document.getElementById('walletBalance');
    if (walletBalance) {
        walletBalance.textContent = walletData.balance;
    }

    // Initialize transactions list
    const transactionsList = document.getElementById('transactionsList');
    if (transactionsList) {
        walletData.transactions.forEach(transaction => {
            const transactionItem = document.createElement('div');
            transactionItem.className = `transaction-item ${transaction.type}`;
            
            transactionItem.innerHTML = `
                <div class="transaction-icon ${transaction.type}">
                    <i class="fas fa-${transaction.type === 'refund' ? 'arrow-down' : 'arrow-up'}"></i>
                </div>
                <div class="transaction-details">
                    <h4>${transaction.title}</h4>
                    <div class="date">
                        <i class="far fa-clock"></i> ${transaction.date}
                    </div>
                    ${transaction.type === 'refund' ? `<div class="refund-status ${transaction.status}"></div>` : ''}
                </div>
                <div class="transaction-amount ${transaction.type}">${transaction.amount}</div>
            `;
            
            transactionsList.appendChild(transactionItem);
        });
    }

    // Initialize refunds list if on refunds page
    const refundsList = document.getElementById('refundsList');
    if (refundsList) {
        walletData.refunds.forEach(refund => {
            const refundItem = document.createElement('div');
            refundItem.className = `refund-item ${refund.status}`;
            
            refundItem.innerHTML = `
                <div class="refund-icon ${refund.status}">
                    <i class="fas fa-${refund.status === 'completed' ? 'check-circle' : 'sync-alt'}"></i>
                </div>
                <div class="refund-details">
                    <h4>${refund.title}</h4>
                    <div class="date">
                        <i class="far fa-clock"></i> ${refund.date}
                    </div>
                </div>
                <div class="refund-amount">${refund.amount}</div>
                <div class="refund-status ${refund.status}"></div>
            `;
            
            refundsList.appendChild(refundItem);
        });

        // Initialize pagination for refunds
        setupRefundsPagination(walletData.refunds);
    }

    // Initialize wallet buttons
    const addMoneyBtn = document.getElementById('addMoneyBtn');
    if (addMoneyBtn) {
        addMoneyBtn.addEventListener('click', function() {
            alert('Add money functionality will be implemented here');
        });
    }

    const withdrawMoneyBtn = document.getElementById('withdrawMoneyBtn');
    if (withdrawMoneyBtn) {
        withdrawMoneyBtn.addEventListener('click', function() {
            alert('Withdraw money functionality will be implemented here');
        });
    }
}

function setupRefundsPagination(refunds) {
    // Pagination variables
    const itemsPerPage = 3;
    let currentPage = 1;
    const totalPages = Math.ceil(refunds.length / itemsPerPage);

    // DOM elements
    const refundsList = document.getElementById('refundsList');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const pageNumbers = document.getElementById('pageNumbers');

    // Display refunds
    function displayRefunds(page) {
        refundsList.innerHTML = '';
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const paginatedRefunds = refunds.slice(startIndex, endIndex);

        paginatedRefunds.forEach(refund => {
            const refundItem = document.createElement('div');
            refundItem.className = `refund-item ${refund.status}`;
            
            refundItem.innerHTML = `
                <div class="refund-icon ${refund.status}">
                    <i class="fas fa-${refund.status === 'completed' ? 'check-circle' : 'sync-alt'}"></i>
                </div>
                <div class="refund-details">
                    <h4>${refund.title}</h4>
                    <div class="date">
                        <i class="far fa-clock"></i> ${refund.date}
                    </div>
                </div>
                <div class="refund-amount">${refund.amount}</div>
                <div class="refund-status ${refund.status}"></div>
            `;
            
            refundsList.appendChild(refundItem);
        });

        // Update pagination buttons
        if (prevPageBtn) prevPageBtn.disabled = page === 1;
        if (nextPageBtn) nextPageBtn.disabled = page === totalPages;

        // Update page numbers
        if (pageNumbers) {
            pageNumbers.innerHTML = '';
            for (let i = 1; i <= totalPages; i++) {
                const pageNumber = document.createElement('button');
                pageNumber.className = `page-number ${i === page ? 'active' : ''}`;
                pageNumber.textContent = i;
                pageNumber.addEventListener('click', () => {
                    currentPage = i;
                    displayRefunds(currentPage);
                });
                pageNumbers.appendChild(pageNumber);
            }
        }
    }

    // Event listeners for pagination
    if (prevPageBtn) {
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayRefunds(currentPage);
            }
        });
    }

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage++;
                displayRefunds(currentPage);
            }
        });
    }

    // Initial display
    displayRefunds(currentPage);
}

// Make the function available globally
window.initWalletPage = initWalletPage;