function initSettingsPage() {
  // Load saved settings
  loadSettings();

  // Setup theme selection
  setupThemeSelection();

  // Setup notification preferences
  setupNotificationPreferences();

  // Setup account actions
  setupAccountActions();

  // Setup language selection
  setupLanguageSelection();
}

function loadSettings() {
  // Load theme preference
  const savedTheme = localStorage.getItem('theme') || 
                    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const themeRadio = document.querySelector(`input[name="theme"][value="${savedTheme}"]`);
  if (themeRadio) {
    themeRadio.checked = true;
  }

  // Load notification preferences
  document.getElementById('emailNotifications').checked = 
    localStorage.getItem('emailNotifications') === 'true';
  document.getElementById('pushNotifications').checked = 
    localStorage.getItem('pushNotifications') === 'true';
  document.getElementById('smsAlerts').checked = 
    localStorage.getItem('smsAlerts') === 'true';

  // Load language preference
  const savedLanguage = localStorage.getItem('appLanguage') || 'en';
  document.getElementById('appLanguage').value = savedLanguage;
  document.getElementById('currentLanguage').textContent = 
    getLanguageName(savedLanguage);
}

function setupThemeSelection() {
  document.querySelectorAll('input[name="theme"]').forEach(radio => {
    radio.addEventListener('change', function() {
      const selectedTheme = this.value;
      localStorage.setItem('theme', selectedTheme);
      
      // Determine the actual theme to apply
      const theme = selectedTheme === 'system' ? 
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : 
        selectedTheme;
      
      // Update theme in parent window (dashboard) or current window
      if (window.parent && window.parent.updateTheme) {
        window.parent.updateTheme(theme);
      } else {
        document.documentElement.setAttribute('data-theme', theme);
      }
    });
  });
}

function setupNotificationPreferences() {
  document.getElementById('emailNotifications').addEventListener('change', function() {
    localStorage.setItem('emailNotifications', this.checked);
  });

  document.getElementById('pushNotifications').addEventListener('change', function() {
    localStorage.setItem('pushNotifications', this.checked);
  });

  document.getElementById('smsAlerts').addEventListener('change', function() {
    localStorage.setItem('smsAlerts', this.checked);
  });
}

function setupLanguageSelection() {
  const languageDropdown = document.getElementById('appLanguage');
  languageDropdown.addEventListener('change', function() {
    const selectedLanguage = this.value;
    localStorage.setItem('appLanguage', selectedLanguage);
    document.getElementById('currentLanguage').textContent = 
      getLanguageName(selectedLanguage);
  });
}

function getLanguageName(code) {
  const languages = {
    'en': 'English',
    'hi': 'Hindi',
    'te': 'Telugu'
  };
  return languages[code] || 'English';
}

function setupAccountActions() {
  document.getElementById('changePassword').addEventListener('click', function() {
    alert('Password change functionality would be implemented here');
  });

  document.getElementById('deleteAccount').addEventListener('click', function() {
    if (confirm('Are you sure you want to delete your account? This cannot be undone.')) {
      alert('Account deletion would be implemented here');
    }
  });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initSettingsPage);