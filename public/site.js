// Mobile menu toggle
const menuButton = document.getElementById('mobile-menu-button');
const menu = document.getElementById('mobile-menu');

function setMenu(open) {
    menu.classList.toggle('hidden', !open);
    menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
        setMenu(false);
        menuButton.focus();
    }
});
