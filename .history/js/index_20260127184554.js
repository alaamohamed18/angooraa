// dark mode ---------------------------------------------------------------------
const darkToggleBtn = document.getElementById('theme-toggle-button');

if (darkToggleBtn) {
  darkToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark'); // أو 'dark-mode' لو CSS بتاعتك كده
    console.log('تم تبديل الوضع الداكن'); // علشان نشوف لو الشغل وصل للزر
  });
}
