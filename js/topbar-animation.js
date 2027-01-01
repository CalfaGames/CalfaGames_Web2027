const nav = document.querySelector('nav');
// La barra se va comprimiendo a medida que bajas: --p va de 0 (arriba) a 1 (comprimida)
const marcarNav = () => {
    const recorrido = document.querySelector('header')?.offsetHeight || 500;
    nav.style.setProperty('--p', Math.min(Math.max(window.scrollY / recorrido, 0), 1).toFixed(3));
};
window.addEventListener('scroll', marcarNav, { passive: true });
window.addEventListener('resize', marcarNav);
marcarNav();

document.querySelector('.tema')?.addEventListener('click', () => {
    const claro = document.documentElement.classList.toggle('claro');
    try { localStorage.setItem('tema', claro ? 'claro' : 'oscuro'); } catch (e) {}
});

const menu = document.querySelector('.menu-btn');
menu?.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', nav.classList.toggle('abierto'));
});
