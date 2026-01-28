// dark mode ---------------------------------------------------------------------

const darkToggleBtn = document.getElementById('theme-toggle-button');

if (darkToggleBtn) {
  darkToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
}





// settings / sidebar ------------------------------------------------------------

// بما إن HTML بتاعك مفيهوش sidebar فعلي
// هنربطهم بالهيدر مؤقتًا علشان الكود ما يضربش error

const settingsBtn = document.getElementById('theme-toggle-button');
const sidebar = document.getElementById('header');
const closeSidebarBtn = document.getElementById('theme-toggle-button');

const fontOptions = document.querySelectorAll('.portfolio-filter');
const colorOptions = document.querySelectorAll('.portfolio-filter');





// sidebar
if (settingsBtn && sidebar && closeSidebarBtn) {
  settingsBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    sidebar.setAttribute('aria-hidden', 'false');
  });

  closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    sidebar.setAttribute('aria-hidden', 'true');
  });
}



// font --------------------------------------------------------------------------

fontOptions.forEach(btn => {
  btn.addEventListener('click', () => {
    fontOptions.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    document.body.style.fontFamily = 'Arial';
  });
});





// color -------------------------------------------------------------------------

colorOptions.forEach(btn => {
  btn.addEventListener('click', () => {
    colorOptions.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');

    document.documentElement.style.setProperty('--color-primary', '#6366f1');
  });
});
