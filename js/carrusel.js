// Carruseles de imágenes.
// Sin observer/observeParents: GSAP mueve el contenedor en cada frame y eso obligaba
// a Swiper a recalcularse mientras hacías scroll. "rewind" sustituye a "loop",
// así las diapositivas no se reordenan.
document.querySelectorAll('.swiper-2').forEach(el => {
    new Swiper(el, {
        rewind: true,
        longSwipesRatio: 0.2,
        speed: 450,
        pagination: { el: el.querySelector('.pagination-2'), clickable: true },
    });
});
