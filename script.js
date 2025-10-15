// ===== NAV TOGGLE =====
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.site-nav ul');
if (navToggle) {
    navToggle.addEventListener('click', () => navMenu.classList.toggle('show'));
}

// ===== SCROLL EFFECT =====
window.addEventListener('scroll', function () {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});     