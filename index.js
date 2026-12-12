
// Mobile Navigation
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('activeMenu');

        const isOpen = navMenu.classList.contains('activeMenu');

        menuToggle.setAttribute('aria-expanded', isOpen);

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation menu' : 'Open navigation menu'
        );
    });

    // Close menu after clicking a navigation link
    const navLinks = navMenu.querySelectorAll('a');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('activeMenu');

            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation menu');
        });
    });
}
