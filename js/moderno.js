/*
 * Comportamenti del nuovo design. Vanilla JS, nessuna libreria: sostituisce
 * jQuery + Bootstrap JS + wow.js (~110 KB) con circa 1 KB.
 */
(function () {
    'use strict';

    /* --- Menu mobile ---------------------------------------------------- */
    var toggle = document.getElementById('navToggle');
    var voci = document.getElementById('navVoci');

    if (toggle && voci) {
        toggle.addEventListener('click', function () {
            var aperto = voci.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(aperto));
            toggle.setAttribute('aria-label', aperto ? 'Chiudi il menu' : 'Apri il menu');
        });

        // Chiude il menu dopo un clic su una voce (le ancore restano nella stessa pagina)
        voci.addEventListener('click', function (e) {
            if (e.target.closest('a')) {
                voci.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* --- Ombra della navbar allo scroll --------------------------------- */
    var nav = document.getElementById('nav');
    if (nav) {
        var aggiornaNav = function () {
            nav.classList.toggle('is-scrolled', window.scrollY > 8);
        };
        aggiornaNav();
        window.addEventListener('scroll', aggiornaNav, { passive: true });
    }

    /* --- Comparsa progressiva ------------------------------------------- */
    var daRivelare = document.querySelectorAll('.rivela');

    if (!('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        daRivelare.forEach(function (el) { el.classList.add('is-visible'); });
        return;
    }

    var osservatore = new IntersectionObserver(function (voci) {
        voci.forEach(function (voce) {
            if (voce.isIntersecting) {
                voce.target.classList.add('is-visible');
                osservatore.unobserve(voce.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    daRivelare.forEach(function (el) { osservatore.observe(el); });
})();
