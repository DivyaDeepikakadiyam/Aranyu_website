// Initialize theme
let currentTheme = localStorage.getItem('theme') || 
                 (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

// Global variable to track sidebar state
let sidebarInitialized = false;

// Initialize sidebar functionality
function initSidebar() {
    if (sidebarInitialized) return;
    sidebarInitialized = true;
    
    const sidebar = document.getElementById('sidebar');
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const profileIcon = document.getElementById('profile-icon');
    const dropdownMenu = document.getElementById('dropdown-menu');

    // Function to toggle sidebar
    function toggleSidebar() {
        sidebar.classList.toggle('open');
        if (dropdownMenu) dropdownMenu.classList.remove('show');
    }

    // Properly add event listeners with proper cleanup
    function setupEventListeners() {
        // Clean up any existing listeners first
        if (mobileToggle._clickListener) {
            mobileToggle.removeEventListener('click', mobileToggle._clickListener);
        }
        if (profileIcon._clickListener) {
            profileIcon.removeEventListener('click', profileIcon._clickListener);
        }
        
        // Add new listeners and store references
        mobileToggle._clickListener = toggleSidebar;
        mobileToggle.addEventListener('click', mobileToggle._clickListener);
        
        if (profileIcon && dropdownMenu) {
            profileIcon._clickListener = function(e) {
                e.stopPropagation();
                dropdownMenu.classList.toggle('show');
            };
            profileIcon.addEventListener('click', profileIcon._clickListener);
        }

        // Document click handler
        function handleDocumentClick(event) {
            if (sidebar && !sidebar.contains(event.target) && 
                !mobileToggle?.contains(event.target)) {
                sidebar.classList.remove('open');
            }
            if (dropdownMenu && !profileIcon?.contains(event.target)) {
                dropdownMenu.classList.remove('show');
            }
        }
        
        // Clean up previous document listener if exists
        if (document._clickListener) {
            document.removeEventListener('click', document._clickListener);
        }
        document._clickListener = handleDocumentClick;
        document.addEventListener('click', document._clickListener);

        // Window resize handler
        function handleWindowResize() {
            if (window.innerWidth > 992 && sidebar) {
                sidebar.classList.remove('open');
            }
        }
        
        // Clean up previous resize listener if exists
        if (window._resizeListener) {
            window.removeEventListener('resize', window._resizeListener);
        }
        window._resizeListener = handleWindowResize;
        window.addEventListener('resize', window._resizeListener);
    }

    // Initialize event listeners
    setupEventListeners();
}

// Profile dropdown functions
function goToHome() {
    loadPage('myprofile.html');
}

function logoutUser() {
    // Add your actual logout logic here
    console.log('Logging out...');
    // window.location.href = 'login.html';
}

// Theme management
function applyTheme(theme) {
    if (theme === 'system') {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    currentTheme = theme;
}

window.updateTheme = function(newTheme) {
    applyTheme(newTheme);
};

// Navigation functions
function highlightActiveMenuItem(pageUrl) {
    const navItems = document.querySelectorAll('.menu-item, .nav-item');
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageUrl) {
            item.classList.add('active');
        }
    });
}

function setupNavigation() {
    const navItems = document.querySelectorAll('.menu-item, .nav-item');
    
    document.querySelectorAll('.menu-item, .nav-item').forEach(item => {
        // Clean up previous listeners if they exist
        if (item._clickListener) {
            item.removeEventListener('click', item._clickListener);
        }
        
        item._clickListener = function(e) {
            e.preventDefault();
            const pageUrl = this.getAttribute('data-page');
            if (!pageUrl) return;
            
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            loadPage(pageUrl);
            
            if (window.innerWidth <= 992) {
                const sidebar = document.getElementById('sidebar');
                if (sidebar) sidebar.classList.remove('open');
            }
        };
        
        item.addEventListener('click', item._clickListener);
    });
}

// Improved Page loading functionality
async function loadPage(pageUrl) {
    localStorage.setItem('lastPage', pageUrl);
    showLoadingIndicator(pageUrl);
    window.scrollTo(0, 0);
    
    try {
        // Load CSS first
        await loadPageCSS(pageUrl);
        
        // Then load HTML content
        const response = await fetch(`${pageUrl}?v=${Date.now()}`);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        const html = await response.text();
        const contentContainer = document.getElementById('content-container');
        if (!contentContainer) throw new Error('Content container not found');
        
        // Create temporary container to parse HTML
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = html;
        
        // Extract the content container from the loaded page
        const newContent = tempDiv.querySelector('#content-container')?.innerHTML || html;
        
        // Apply the content
        contentContainer.innerHTML = newContent;
        
        // Load JS after content is rendered
        await loadPageJS(pageUrl);
        
        console.log(`Page ${pageUrl} loaded successfully`);
        applyTheme(currentTheme);
        highlightActiveMenuItem(pageUrl);
        initializePageFeatures(pageUrl);
    } catch (error) {
        console.error('Error loading page:', error);
        showErrorPage();
    } finally {
        hideLoadingIndicator();
    }
}

async function loadPageCSS(pageUrl) {
    const cssUrl = pageUrl.replace('.html', '.css');
    const linkId = 'dynamic-css';
    
    return new Promise((resolve) => {
        // Remove old CSS if exists
        const oldLink = document.getElementById(linkId);
        if (oldLink) oldLink.remove();
        
        // Create new link
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = `${cssUrl}?v=${Date.now()}`;
        
        link.onload = resolve;
        link.onerror = resolve; // Resolve even if error to prevent blocking
        
        document.head.appendChild(link);
    });
}

async function loadPageJS(pageUrl) {
    const jsUrl = pageUrl.replace('.html', '.js');
    const scriptId = 'dynamic-js';
    
    return new Promise((resolve) => {
        // Remove old script if exists
        const oldScript = document.getElementById(scriptId);
        if (oldScript) oldScript.remove();
        
        // Create new script
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = `${jsUrl}?v=${Date.now()}`;
        script.async = false;
        
        script.onload = resolve;
        script.onerror = resolve; // Resolve even if error to prevent blocking
        
        document.body.appendChild(script);
    });
}

// Enhanced UI Helpers
function showLoadingIndicator(pageUrl) {
    let loader = document.getElementById('page-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'page-loader';
        loader.innerHTML = `
            <div class="loader-content">
                <div class="loader-spinner"></div>
                <p>Loading ${pageUrl.replace('.html', '')}...</p>
                <div class="loader-progress"></div>
            </div>
        `;
        document.body.appendChild(loader);
    }
    loader.style.display = 'flex';
}

function hideLoadingIndicator() {
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            loader.style.opacity = '1';
        }, 300);
    }
}

function showErrorPage() {
    const contentContainer = document.getElementById('content-container');
    if (contentContainer) {
        contentContainer.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Error Loading Content</h3>
                <p>Could not load the requested page. Please try again.</p>
                <button id="reload-page" class="btn-primary">
                    <i class="fas fa-sync-alt"></i> Reload Page
                </button>
            </div>
        `;
        
        // Clean up previous listener if exists
        const reloadButton = document.getElementById('reload-page');
        if (reloadButton._clickListener) {
            reloadButton.removeEventListener('click', reloadButton._clickListener);
        }
        
        reloadButton._clickListener = () => {
            loadPage(localStorage.getItem('lastPage') || 'myprofile.html');
        };
        reloadButton.addEventListener('click', reloadButton._clickListener);
    }
}

// Page initialization
function initializePageFeatures(pageUrl) {
    initializeCommonFeatures();
    
    const initFunctions = {
        'myprofile.html': 'initProfilePage',
        'settings.html': 'initSettingsPage',
        'history.html': 'initHistoryPage',
        'support.html': 'initSupportPage',
        'offers.html': 'initOffersPage',
        'wishlist.html': 'initWishlistPage',
        'wallet.html': 'initWalletPage',
        'mybookings.html': 'initBookingsPage'
    };
    
    const initFunctionName = initFunctions[pageUrl];
    if (initFunctionName && typeof window[initFunctionName] === 'function') {
        // Add slight delay to ensure DOM is ready
        setTimeout(() => {
            window[initFunctionName]();
        }, 50);
    }
}

function initializeCommonFeatures() {
    // Re-initialize sidebar on each page load
    sidebarInitialized = false;
    initSidebar();
}

// Main application initialization
function initApp() {
    try {
        applyTheme(currentTheme);
        const lastPage = localStorage.getItem('lastPage') || 'myprofile.html';
        setupNavigation();
        loadPage(lastPage);
        highlightActiveMenuItem(lastPage);
    } catch (error) {
        console.error('App initialization failed:', error);
        showErrorPage();
    }
}

// Start the application
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(initApp, 0);
} else {
    document.addEventListener('DOMContentLoaded', initApp);
}
function goToHome() { 
    window.location.href = "../home.html";
}
function logoutUser() {
    // Clear user session
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    
    
    window.location.href = "../home.html";
    
}