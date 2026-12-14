/* =========================================
   Mealora - Global JavaScript
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const header = document.getElementById("header");
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const backToTop = document.getElementById("backToTop");
    const navLinks = document.querySelectorAll(".nav-link");


    /* =====================================
       Mobile Navigation
    ===================================== */

    function closeMenu() {

        if (!navbar || !menuToggle) return;

        navbar.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    }


    if (menuToggle && navbar) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navbar.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon = menuToggle.querySelector("i");

            if (icon) {

                icon.classList.toggle("fa-bars", !isOpen);

                icon.classList.toggle("fa-xmark", isOpen);
            }

        });
    }


    /* =====================================
       Close Menu After Clicking Link
    ===================================== */

    navLinks.forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });


    /* =====================================
       Close Menu When Clicking Outside
    ===================================== */

    document.addEventListener("click", function (event) {

        if (!navbar || !menuToggle) return;

        if (
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });


    /* =====================================
       Close Menu With Escape Key
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navbar &&
            navbar.classList.contains("active")
        ) {
            closeMenu();
            menuToggle?.focus();
        }

    });


    /* =====================================
       Sticky Header & Back To Top
    ===================================== */

    function handleScroll() {

        const scrollPosition = window.scrollY;

        if (header) {

            header.classList.toggle(
                "scrolled",
                scrollPosition > 30
            );

        }

        if (backToTop) {

            backToTop.classList.toggle(
                "show",
                scrollPosition > 350
            );

        }

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    handleScroll();


    /* =====================================
       Back To Top Button
    ===================================== */

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });

        });

    }


    /* =====================================
       Active Navigation Link
    ===================================== */

    function normalizePath(path) {

        return path.replace(/\/+$/, "") || "/";

    }

    const currentPath = normalizePath(
        window.location.pathname
    );

    navLinks.forEach(function (link) {

        const linkPath = normalizePath(
            new URL(link.href, window.location.origin).pathname
        );

        const isActive = currentPath === linkPath;

        link.classList.toggle("active", isActive);

        if (isActive) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });


    /* =====================================
       Reset Menu On Desktop
    ===================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 1024) {

            closeMenu();

        }

    });

});