// Immediately create and style the header container
(function() {
    // 1. Get or create header container
    let headerContainer = document.getElementById('header-container');
    if (!headerContainer) {
        headerContainer = document.createElement('div');
        headerContainer.id = 'header-container';
        document.body.insertBefore(headerContainer, document.body.firstChild);
    }
    
    // 2. Inject critical CSS immediately
    const criticalCSS = `
        :root {
            --primary: #007994;
            --primary-dark: #006a80;
            --white: #ffffff;
            --dark: #34495e;
            --text: #2c3e50;
            --radius: 8px;
            --shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            --header-height: 70px;
        }
        
        #header-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: var(--header-height);
            background: var(--white);
            box-shadow: var(--shadow);
            z-index: 1000;
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        
        .header-loading {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100%;
        }
        
        .header-loading .logo-text {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--primary);
        }
    `;
    
    const styleElement = document.createElement('style');
    styleElement.textContent = criticalCSS;
    document.head.appendChild(styleElement);
    
    // 3. Show loading state immediately
    headerContainer.innerHTML = `
        <div class="header-loading">
            <div class="logo-text">Aranyu</div>
        </div>
    `;
    
    // 4. Load full header asynchronously
    async function loadFullHeader() {
        try {
            // Try to load from cache first
            const cachedHeader = localStorage.getItem('cachedHeader');
            if (cachedHeader) {
                headerContainer.innerHTML = cachedHeader;
                initializeHeaderComponents();
            }
            
            // Always fetch fresh version
            const response = await fetch('./header.html');
            if (!response.ok) throw new Error('Failed to load header');
            
            const html = await response.text();
            headerContainer.innerHTML = html;
            localStorage.setItem('cachedHeader', html);
            initializeHeaderComponents();
            
            // Load full CSS if not already loaded
            if (!document.querySelector('link[href="./header.css"]')) {
                const link = document.createElement('link');
                link.rel = 'stylesheet';
                link.href = './header.css';
                document.head.appendChild(link);
            }
            
        } catch (error) {
            console.error('Header load error:', error);
            showFallbackHeader();
        }
    }
    
    // 5. Fallback header
    function showFallbackHeader() {
        headerContainer.innerHTML = `
            <div class="fallback-header">
                <div class="logo-section">
                    <div class="logo-text">Aranyu</div>
                </div>
                <nav>
                    <a href="home.html">Home</a>
                    ${localStorage.getItem('isLoggedIn') === 'true' ? 
                        `<a href="#" id="fallback-logout-btn">Logout</a>` : 
                        `<a href="login.html">Login</a>`}
                </nav>
            </div>
        `;
        
        const logoutBtn = document.getElementById('fallback-logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                logout();
            });
        }
    }
    
    // 6. Initialize header components
    function initializeHeaderComponents() {
        // Mobile menu toggle
        const hamburger = document.querySelector('.hamburger');
        if (hamburger) {
            hamburger.addEventListener('click', () => {
                document.querySelector('.nav-section').classList.toggle('active');
                hamburger.classList.toggle('active');
            });
        }
        
        // User dropdown
        const userBtn = document.querySelector('.user-btn');
        if (userBtn) {
            userBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                document.querySelector('.user-dropdown').classList.toggle('active');
            });
            
            // Close when clicking outside
            document.addEventListener('click', () => {
                document.querySelector('.user-dropdown').classList.remove('active');
            });
        }
        
        // Logout modal
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('logout-modal').classList.add('active');
            });
            
            document.getElementById('confirmLogout')?.addEventListener('click', logout);
            document.getElementById('cancelLogout')?.addEventListener('click', () => {
                document.getElementById('logout-modal').classList.remove('active');
            });
        }
        
        // Update auth state
        updateAuthUI();
    }
    
    // 7. Auth state management
    function updateAuthUI() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const loginBtn = document.getElementById('login-btn');
        const userDropdown = document.getElementById('user-dropdown');
        
        if (loginBtn) loginBtn.style.display = isLoggedIn ? 'none' : 'block';
        if (userDropdown) userDropdown.style.display = isLoggedIn ? 'block' : 'none';
    }
    
    // 8. Logout function
    window.logout = function() {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('cachedHeader'); // Clear cached header
        window.location.href = 'login.html';
    };
    
    // 9. Global update function
    window.updateHeaderAuth = updateAuthUI;
    
    // Listen for header reload messages
    window.addEventListener('message', function(event) {
        if (event.data === 'reload-header') {
            updateAuthUI();
        }
    });
    
    // Start loading
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        loadFullHeader();
    } else {
        document.addEventListener('DOMContentLoaded', loadFullHeader);
    }
})();