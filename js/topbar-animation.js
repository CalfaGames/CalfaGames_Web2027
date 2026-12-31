const nav = document.querySelector('nav');
const marcarNav = () => nav.classList.toggle('active', window.scrollY > 400);
window.addEventListener('scroll', marcarNav, { passive: true });
marcarNav();

document.querySelector('.tema')?.addEventListener('click', () => {
    const claro = document.documentElement.classList.toggle('claro');
    try { localStorage.setItem('tema', claro ? 'claro' : 'oscuro'); } catch (e) {}
});

const menu = document.querySelector('.menu-btn');
menu?.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', nav.classList.toggle('abierto'));
});
