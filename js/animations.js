/* ----- CURSOR ----- */
const dot  = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');

if (dot && ring) {
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    // pointermove y no mousemove: al arrastrar, Swiper bloquea los eventos de ratón
    const mover = e => {
        gsap.to(dot,  { x: e.clientX, y: e.clientY, duration: 0.08, overwrite: 'auto' });
        gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.32, ease: 'power2.out', overwrite: 'auto' });
    };
    window.addEventListener('pointermove', mover, { capture: true, passive: true });

    // Sobre un carrusel el aro muestra flechas; al arrastrar se convierte en una pastilla
    const raiz = document.documentElement;
    document.querySelectorAll('.swiper').forEach(carrusel => {
        carrusel.addEventListener('pointerenter', () => raiz.classList.add('cur-carrusel'));
        carrusel.addEventListener('pointerleave', () => raiz.classList.remove('cur-carrusel'));
        carrusel.addEventListener('pointerdown', () => raiz.classList.add('cur-arrastre'), true);
        carrusel.addEventListener('dragstart', e => e.preventDefault());
    });
    const soltar = e => {
        raiz.classList.remove('cur-arrastre');
        if (!document.querySelector('.swiper:hover')) raiz.classList.remove('cur-carrusel');
        if (e.clientX !== undefined) mover(e);
    };
    ['pointerup', 'pointercancel'].forEach(t => window.addEventListener(t, soltar, true));
    window.addEventListener('blur', soltar);

    // Delegación: vale también para lo que se crea después (selector de idioma)
    const interactivo = 'a, button, .fp-wrap, .pilares li, .futuro li, .camino li > div, .persona, .marca-card, .via, .info-btn, .swiper-pagination-bullet';
    let grande = false;
    document.addEventListener('pointerover', e => {
        const si = !!e.target.closest(interactivo) && !e.target.closest('.swiper');
        if (si === grande) return;
        grande = si;
        gsap.to(ring, { scale: si ? 2 : 1, opacity: si ? .5 : 1, duration: .25 });
    });
}


/* ----- SCROLL HORIZONTAL (solo en pantallas grandes) ----- */
gsap.registerPlugin(ScrollTrigger);

const hTrack = document.getElementById('h-track');

if (hTrack) {
    const seccion = document.getElementById('s02');
    gsap.matchMedia().add('(min-width: 992px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)', () => {
        seccion.classList.add('pinned');
        const distancia = () => hTrack.scrollWidth - document.documentElement.clientWidth;
        const tween = gsap.to(hTrack, {
            x: () => -distancia(),
            ease: 'none',
            scrollTrigger: {
                trigger: seccion,
                start: 'top top',
                end: () => '+=' + distancia(),
                pin: true,
                scrub: 0.5,
                invalidateOnRefresh: true,
            },
        });
        // Al navegar con el teclado, lleva el scroll al panel enfocado
        const enfocar = e => {
            if (!e.target.matches(':focus-visible')) return;
            const paneles = [...hTrack.children];
            const i = paneles.findIndex(p => p.contains(e.target));
            const st = tween.scrollTrigger;
            seccion.querySelector('.h-outer').scrollLeft = 0;
            window.scrollTo(0, st.start + (st.end - st.start) * i / (paneles.length - 1));
        };
        hTrack.addEventListener('focusin', enfocar);
        return () => {
            seccion.classList.remove('pinned');
            hTrack.removeEventListener('focusin', enfocar);
        };
    });
    window.addEventListener('load', () => ScrollTrigger.refresh());
}

// /* ----- REVELAR TEXTO ----- */

/* ----- REVELAR TEXTO ----- */
const textElement = document.querySelector('.reveal-text');

if (textElement) {
    textElement.innerHTML = textElement.innerHTML.replace(
        /(<strong>)(.*?)(<\/strong>)|([^<\s]+)/g,
        (match, open, inner, close, word) => {
            if (open) {
                return inner.split(' ').filter(w => w).map(w =>
                    `<span class="highlight"><strong>${w}</strong></span>`
                ).join(' ');
            }
            return `<span>${word}</span>`;
        }
    );

    gsap.from(".reveal-text span:not(.highlight)", {
        scrollTrigger: {
            trigger: ".reveal-text",
            start: "top 85%",
            end: "top 30%",
            scrub: true,
        },
        color: "rgba(255,255,255,0.1)",
        y: 30,
        filter: "blur(10px)",
        stagger: 0.1
    });

    gsap.from(".reveal-text span.highlight", {
        scrollTrigger: {
            trigger: ".reveal-text",
            start: "top 85%",
            end: "top 30%",
            scrub: true,
        },
        color: "rgba(82,113,255,0.1)",
        y: 30,
        filter: "blur(10px)",
        stagger: 0.1
    });
}

/* ----- TILT 3D ----- */
document.querySelectorAll('.ti-card').forEach(card => {
    const hl = card.querySelector('.ti-hl');

    card.addEventListener('mousemove', e => {
        const r    = card.getBoundingClientRect();
        const x    = e.clientX - r.left;
        const y    = e.clientY - r.top;
        const rotY =  ((x / r.width)  - .5) * 30;
        const rotX = -((y / r.height) - .5) * 30;

        gsap.to(card, {
            rotateX: rotX, rotateY: rotY,
            transformPerspective: 700,
            scale: 1.05, duration: .18, ease: 'power1.out'
        });
        gsap.set(hl, {
            background: `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,.15) 0%, transparent 55%)`,
            opacity: 1
        });
    });

    card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: .65, ease: 'elastic.out(1,.4)' });
        gsap.to(hl,   { opacity: 0, duration: .3 });
    });
});

/* ----- CURTAIN WIPE ----- */
document.querySelectorAll('.ct-wrap').forEach((wrap, i) => {
    gsap.to(wrap.querySelector('.ct-veil'), {
        scaleX:          0,
        transformOrigin: 'left center',
        duration:        .75,
        ease:            'power3.inOut',
        delay:           i * 0.14,
        scrollTrigger: {
            trigger:       wrap,
            start:         'top 60%',
            toggleActions: 'play none none reverse'
        }
    });
});