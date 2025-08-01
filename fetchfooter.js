// Fetch and load footer
fetch('./footer.html')
  .then(response => {
    if (!response.ok) throw new Error('Failed to load footer');
    return response.text();
  })
  .then(html => {
    // Insert the footer HTML into the aranyu-footer element
    document.querySelector('footer.aranyu-footer').innerHTML = html;
    
    // Initialize any footer-specific functionality
    setupFooter();
    
    // Call any app initialization that depends on the footer being loaded
    initializeApp();
  })
  .catch(error => {
    console.error('Error loading footer:', error);
    
    // Optionally insert a fallback footer
    document.querySelector('footer.aranyu-footer').innerHTML = `
      <div class="footer-fallback">
        <p>© ${new Date().getFullYear()} Aranyu. All rights reserved.</p>
      </div>
    `;
    
    // Still initialize the app even if footer fails to load
    initializeApp();
  });

// Function to set up footer-specific functionality
function setupFooter() {

  const footerLinks = document.querySelectorAll('.aranyu-footer a[href^="#"]');
  footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
  
  const socialLinks = document.querySelectorAll('.aranyu-footer .social-link');
  socialLinks.forEach(link => {
    link.addEventListener('click', function() {
    });
  });
  
  console.log('Aranyu footer setup complete');
}

function initializeApp() {
  console.log('App initialized');
}