// Add preloader to prevent FOUC (Flash of Unstyled Content)
document.addEventListener('DOMContentLoaded', function() {
  const preloader = document.createElement('div');
  preloader.id = 'header-preloader';
  preloader.innerHTML = '<div class="loader"></div>';
  document.body.prepend(preloader);
  
  // Load header after a small delay to ensure CSS is loaded
  setTimeout(loadHeader, 100);
});

async function loadHeader() {
  const headerContainer = document.getElementById('header-container');
  if (!headerContainer || headerContainer.dataset.loaded) return;

  try {
    // Load header HTML
    const response = await fetch('./header.html');
    if (!response.ok) throw new Error('Header load failed');
    headerContainer.innerHTML = await response.text();
    headerContainer.dataset.loaded = 'true';

    // Initialize components
    setupMobileMenu();
    setupUserDropdown();
    setupLogoutModal();
    updateAuthUI();
    
    // Remove preloader
    const preloader = document.getElementById('header-preloader');
    if (preloader) {
      setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => preloader.remove(), 300);
      }, 300);
    }
  } catch (error) {
    console.error('Header load error:', error);
    headerContainer.innerHTML = `
      <header class="fallback-header">
        <div class="logo">Aranyu</div>
        <nav>
          <a href="home.html">Home</a>
          ${localStorage.getItem('isLoggedIn') === 'true' ? 
            `<a href="#" onclick="logout()">Logout</a>` : 
            `<a href="login.html">Login</a>`}
        </nav>
      </header>
    `;
    
    // Remove preloader even if error occurs
    const preloader = document.getElementById('header-preloader');
    if (preloader) preloader.remove();
  }
}

// Mobile menu toggle
function setupMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navSection = document.querySelector('.nav-section');
  if (!hamburger || !navSection) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navSection.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });
}

// User dropdown functionality
function setupUserDropdown() {
  const userBtn = document.querySelector('.user-btn');
  const dropdown = document.querySelector('.user-dropdown');
  if (!userBtn || !dropdown) return;

  userBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.user-dropdown') && !e.target.closest('.user-btn')) {
      dropdown.classList.remove('active');
    }
  });
}

// Logout modal functionality
function setupLogoutModal() {
  const logoutBtn = document.getElementById('logout-btn');
  const logoutModal = document.getElementById('logout-modal');
  const confirmLogout = document.getElementById('confirmLogout');
  const cancelLogout = document.getElementById('cancelLogout');

  if (!logoutBtn || !logoutModal) return;

  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    logoutModal.classList.add('active');
  });

  if (confirmLogout) {
    confirmLogout.addEventListener('click', () => {
      logout();
      logoutModal.classList.remove('active');
    });
  }

  if (cancelLogout) {
    cancelLogout.addEventListener('click', () => {
      logoutModal.classList.remove('active');
    });
  }

  // Close modal when clicking outside
  logoutModal.addEventListener('click', (e) => {
    if (e.target === logoutModal) {
      logoutModal.classList.remove('active');
    }
  });
}

// Update auth state display
function updateAuthUI() {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  const loginBtn = document.getElementById('login-btn');
  const userDropdown = document.getElementById('user-dropdown');
  const usernameDisplay = document.getElementById('username-display');

  if (loginBtn) loginBtn.style.display = isLoggedIn ? 'none' : 'block';
  if (userDropdown) userDropdown.style.display = isLoggedIn ? 'block' : 'none';
  if (usernameDisplay && currentUser.email) {
    usernameDisplay.textContent = currentUser.email.split('@')[0];
  }
}

// Simple logout function
window.logout = function() {
  localStorage.removeItem('isLoggedIn');
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
};

// Make the function available globally for other pages to update the header
window.updateHeaderAuth = updateAuthUI;