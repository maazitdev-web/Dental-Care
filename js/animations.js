
/* =========================================
   DENTAL CARE - OPTIMIZED ANIMATIONS
   VANILLA JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // ========================================
    // STAGGERED ANIMATIONS
    // ========================================

    document.querySelectorAll(".reveal-stagger").forEach(group => {

        [...group.children].forEach((child, index) => {

            child.classList.add("reveal-up");

            const delay = Math.min(index * 70, 350);

            child.style.setProperty("--reveal-delay", `${delay}ms`);

        });

    });

    // ========================================
    // ANIMATED STATISTICS
    // ========================================

    const statNumbers = document.querySelectorAll(
        ".about-stat-item h3"
    );

    function animateStat(element) {

        const originalText = element.textContent.trim();
        const targetNumber = parseInt(originalText, 10);
        const suffix = originalText.replace(/[0-9]/g, "");

        if (Number.isNaN(targetNumber)) return;

        const duration = 1400;
        const startTime = performance.now();

        function updateNumber(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            element.textContent =
                Math.floor(targetNumber * eased) + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateNumber);
            } else {
                element.textContent = originalText;
            }
        }

        requestAnimationFrame(updateNumber);
    }

    // ========================================
    // REDUCED MOTION SUPPORT
    // ========================================

    if (reducedMotion) {

        document.querySelectorAll(
            ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
        ).forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    // ========================================
    // SCROLL REVEAL
    // ========================================

    if (!("IntersectionObserver" in window)) {

        document.querySelectorAll(
            ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
        ).forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);

            });

        },
        {
            threshold: 0.05,
            rootMargin: "0px 0px 30px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ========================================
    // STATISTICS OBSERVER
    // ========================================

    if (statNumbers.length) {

        const statsObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    animateStat(entry.target);
                    observer.unobserve(entry.target);

                });

            },
            { threshold: 0.3 }
        );

        statNumbers.forEach(element => {
            statsObserver.observe(element);
        });

    }

});
