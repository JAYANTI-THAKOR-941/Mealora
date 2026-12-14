/* =========================================
   Mealora - Homepage JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const heroContent = document.querySelector(".hero-content");
    const heroCards = document.querySelectorAll(".hero-card");
    const heroFeatures = document.querySelectorAll(".hero-feature");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;


    /* =====================================
       Main Hero Entrance Animation
    ===================================== */

    if (heroContent) {

        heroContent.classList.add("hero-reveal");

    }


    /* =====================================
       Hero Card Entrance Animation
    ===================================== */

    heroCards.forEach(function (card, index) {

        card.style.animationDelay = `${(index + 1) * 150}ms`;

        card.classList.add("hero-reveal");

    });


    /* =====================================
       Feature Scroll Animation
    ===================================== */

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("hero-reveal");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        heroFeatures.forEach(function (feature, index) {

            feature.style.animationDelay = `${index * 120}ms`;

            observer.observe(feature);

        });

    }

});