// Check if dark mode is enabled in localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode');
  document.getElementById('darkModeToggle').classList.add('active');  // Make the toggle active
}

// JavaScript for active menu item
document.querySelectorAll('.menu a').forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add('active');
  }
});


// Toggle Dark Mode
document.getElementById('darkModeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  document.getElementById('darkModeToggle').classList.toggle('active');

  // Save preference to localStorage
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('darkMode', 'enabled');
  } else {
    localStorage.setItem('darkMode', 'disabled');
  }
});
