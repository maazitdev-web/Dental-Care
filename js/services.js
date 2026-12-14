
/* ========================================
   DENTAL CARE - SERVICES PAGE JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling for internal service links
    const serviceLinks = document.querySelectorAll(
        '.service-link[href^="#"]'
    );

    serviceLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // Prevent hover-style image effects from affecting
    // users who prefer reduced motion
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) {
        document.documentElement.classList.add("reduce-motion");
    }

});
