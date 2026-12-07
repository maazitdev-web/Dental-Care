
/* =========================================
   DENTAL CARE - GLOBAL ANIMATIONS
   VANILLA JAVASCRIPT + CSS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Prepare staggered children first
    document.querySelectorAll(".reveal-stagger").forEach(group => {

        Array.from(group.children).forEach((child, index) => {

            child.classList.add("reveal-up");

            child.style.setProperty(
                "--reveal-delay",
                `${index * 120}ms`
            );

        });


    // ========================================
    // ABOUT PAGE - ANIMATED STATISTICS
    // ========================================

    const statNumbers = document.querySelectorAll(
        ".about-stat-item h3"
    );

    if (statNumbers.length) {

        const animateStat = (element) => {

            const originalText = element.textContent.trim();
            const targetNumber = parseInt(originalText, 10);
            const suffix = originalText.replace(/[0-9]/g, "");

            if (Number.isNaN(targetNumber)) return;

            const duration = 1800;
            const startTime = performance.now();

            const updateNumber = (currentTime) => {

                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const easedProgress = 1 - Math.pow(1 - progress, 4);
                const currentNumber = Math.floor(
                    targetNumber * easedProgress
                );

                element.textContent = currentNumber + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateNumber);
                } else {
                    element.textContent = originalText;
                }

            };

            requestAnimationFrame(updateNumber);

        };

        if (reducedMotion || !("IntersectionObserver" in window)) {

            // Keep original values when reduced motion is enabled
            statNumbers.forEach(element => {
                element.style.opacity = "1";
            });

        } else {

            const statsObserver = new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            animateStat(entry.target);
                            observer.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.5
                }
            );

            statNumbers.forEach(element => {
                statsObserver.observe(element);
            });

        }

    }


    });

    // Collect all reveal elements
    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale"
    );

    // Respect reduced-motion preferences
    if (reducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("is-visible");
        });

        return;
    }

    // Observe elements as they enter the viewport
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

});
