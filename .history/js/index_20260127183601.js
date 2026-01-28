// dark mode---------------------------------------------------------------------//
const darkToggleBtn = document.getElementById('darkModeToggle');

if (darkToggleBtn) {
  darkToggleBtn.addEventListener('click', () => {
    const body = document.body;
    body.classList.toggle('dark-mode');
  });
}






const settingsBtn = document.getElementById('settings-btn');
const sidebar = document.getElementById('sidebar');
const closeSidebarBtn = document.getElementById('close-sidebar');

const fontOptions = document.querySelectorAll('.font-option');
const colorOptions = document.querySelectorAll('.color-option');








// sidebar
if (settingsBtn && sidebar && closeSidebarBtn) {
  settingsBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
    sidebar.setAttribute('aria-hidden', 'false');
  });

  closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebar.setAttribute('aria-hidden', 'true');
  });
}

// font---------------------------------------------------------------------------------
fontOptions.forEach(btn => {
  btn.addEventListener('click', () => {
    fontOptions.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    document.body.style.fontFamily = btn.dataset.font;
  });
});






// color-------------------------------------------
colorOptions.forEach(btn => {
  btn.addEventListener('click', () => {
    colorOptions.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    document.documentElement.style.setProperty('--color-primary', btn.dataset.color);
  });
});






