
/* =====================================================
   DENTAL CARE — HOMEPAGE JAVASCRIPT
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       1. STATISTICS COUNTER ANIMATION
    ================================================= */

    const counters = document.querySelectorAll(".sm-stat-item strong");

    const animateCounter = (counter) => {

        if (counter.dataset.animated === "true") return;

        counter.dataset.animated = "true";

        const target = Number(counter.dataset.count);
        const suffix = counter.dataset.suffix || "";
        const duration = 1800;
        const startTime = performance.now();

        const updateCounter = (currentTime) => {

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation
            const easedProgress = 1 - Math.pow(1 - progress, 4);

            const currentValue = Math.floor(target * easedProgress);

            let displayValue = currentValue;

            if (target === 5000 && currentValue >= 1000) {
                displayValue = (currentValue / 1000).toFixed(1) + "K";
            }

            counter.textContent = displayValue + suffix;

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent =
                    (target === 5000 ? "5K" : target) + suffix;
            }
        };

        requestAnimationFrame(updateCounter);
    };


    if ("IntersectionObserver" in window) {

        const counterObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    animateCounter(entry.target);

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.5
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(animateCounter);

    }


    /* =================================================
       2. TESTIMONIAL CAROUSEL
    ================================================= */

    const testimonialSlider = document.querySelector("#testimonial-slider");

    if (testimonialSlider) {

        const track = testimonialSlider.querySelector(".sm-testimonial-track");
        const cards = Array.from(
            testimonialSlider.querySelectorAll(".sm-testimonial-card")
        );

        const previousButton = testimonialSlider.querySelector(".testimonial-prev");
        const nextButton = testimonialSlider.querySelector(".testimonial-next");

        let currentIndex = 0;
        let visibleCards = 3;
        let cardGap = 20;
        let autoPlayInterval;

        if (track && cards.length > 0 && previousButton && nextButton) {

            // Set up the carousel layout
            testimonialSlider.style.overflow = "hidden";

            track.style.display = "flex";
            track.style.gap = cardGap + "px";
            track.style.transition = "transform .5s ease";
            track.style.willChange = "transform";

            cards.forEach(card => {
                card.style.flexShrink = "0";
                card.style.minWidth = "0";
            });


            const updateVisibleCards = () => {

                const width = window.innerWidth;

                if (width <= 576) {
                    visibleCards = 1;
                } else if (width <= 1100) {
                    visibleCards = 2;
                } else {
                    visibleCards = 3;
                }

                cards.forEach(card => {
                    card.style.flexBasis =
                        `calc((100% - ${(visibleCards - 1) * cardGap}px) / ${visibleCards})`;
                });

                currentIndex = Math.min(
                    currentIndex,
                    Math.max(0, cards.length - visibleCards)
                );

                updateCarousel();
            };


            const updateCarousel = () => {

                const cardWidth = cards[0].getBoundingClientRect().width;

                const movement = currentIndex * (cardWidth + cardGap);

                track.style.transform = `translateX(-${movement}px)`;

                previousButton.disabled = currentIndex === 0;

                nextButton.disabled =
                    currentIndex >= cards.length - visibleCards;

                previousButton.style.opacity =
                    previousButton.disabled ? ".45" : "1";

                nextButton.style.opacity =
                    nextButton.disabled ? ".45" : "1";

                previousButton.style.cursor =
                    previousButton.disabled ? "not-allowed" : "pointer";

                nextButton.style.cursor =
                    nextButton.disabled ? "not-allowed" : "pointer";
            };


            const nextSlide = () => {

                const maximumIndex = Math.max(
                    0,
                    cards.length - visibleCards
                );

                currentIndex =
                    currentIndex >= maximumIndex
                        ? 0
                        : currentIndex + 1;

                updateCarousel();
            };


            const previousSlide = () => {

                const maximumIndex = Math.max(
                    0,
                    cards.length - visibleCards
                );

                currentIndex =
                    currentIndex <= 0
                        ? maximumIndex
                        : currentIndex - 1;

                updateCarousel();
            };


            nextButton.addEventListener("click", () => {
                nextSlide();
                restartAutoplay();
            });

            previousButton.addEventListener("click", () => {
                previousSlide();
                restartAutoplay();
            });


            // Automatic movement
            const startAutoplay = () => {

                stopAutoplay();

                autoPlayInterval = setInterval(() => {

                    if (!document.hidden) {
                        nextSlide();
                    }

                }, 5000);
            };


            const stopAutoplay = () => {

                if (autoPlayInterval) {
                    clearInterval(autoPlayInterval);
                }

            };


            const restartAutoplay = () => {
                stopAutoplay();
                startAutoplay();
            };


            testimonialSlider.addEventListener("mouseenter", stopAutoplay);
            testimonialSlider.addEventListener("mouseleave", startAutoplay);

            testimonialSlider.addEventListener("focusin", stopAutoplay);
            testimonialSlider.addEventListener("focusout", startAutoplay);

            document.addEventListener("visibilitychange", () => {

                if (document.hidden) {
                    stopAutoplay();
                } else {
                    startAutoplay();
                }

            });


            // Recalculate carousel on screen resize
            let resizeTimeout;

            window.addEventListener("resize", () => {

                clearTimeout(resizeTimeout);

                resizeTimeout = setTimeout(() => {
                    updateVisibleCards();
                }, 150);

            });


            updateVisibleCards();

            // Respect reduced-motion preferences
            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (!reducedMotion) {
                startAutoplay();
            }

        }

    }


    /* =================================================
       3. APPOINTMENT FORM
    ================================================= */

    const appointmentForm = document.querySelector("#home-appointment-form");

    if (appointmentForm) {

        const dateInput = appointmentForm.querySelector("#appointment-date");
        const message = appointmentForm.querySelector("#appointment-message");

        // Prevent selecting dates in the past
        if (dateInput) {

            const today = new Date();

            const year = today.getFullYear();
            const month = String(today.getMonth() + 1).padStart(2, "0");
            const day = String(today.getDate()).padStart(2, "0");

            const todayString = `${year}-${month}-${day}`;

            dateInput.min = todayString;

        }


        appointmentForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!appointmentForm.checkValidity()) {

                appointmentForm.reportValidity();

                return;
            }

            if (dateInput && dateInput.value < dateInput.min) {

                message.textContent =
                    "Please select today or a future appointment date.";

                message.style.color = "#D64545";

                dateInput.focus();

                return;
            }

            message.textContent =
                "Your details are ready. Please call our clinic to confirm your appointment.";

            message.style.color = "#168A96";

            appointmentForm.reset();

            // Reapply the minimum date after resetting
            if (dateInput) {
                dateInput.min = todayString;
            }

        });

    }


    /* =================================================
       4. HOMEPAGE INITIALIZATION
    ================================================= */

    document.documentElement.classList.add("home-page-ready");

});
