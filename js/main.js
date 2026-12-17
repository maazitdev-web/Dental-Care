
/* =========================================
   DENTAL CARE - OPTIMIZED MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =========================================
// LENIS - SMOOTH INERTIA SCROLLING
// =========================================

if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        lerp: 0.1,
        infinite: false
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    window.lenis = lenis;
}

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");
    const header = document.getElementById("main-header");

    // ========================================
    // 1. MOBILE MENU
    // ========================================

    if (menuToggle && navigation) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        document.addEventListener("click", event => {

            if (
                !navigation.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navigation.classList.remove("active");
                menuToggle.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
            }

        });

        navigation.querySelectorAll("a").forEach(link => {

            if (!link.nextElementSibling?.classList.contains("dropdown-menu")) {

                link.addEventListener("click", () => {

                    navigation.classList.remove("active");
                    menuToggle.classList.remove("active");
                    menuToggle.setAttribute("aria-expanded", "false");

                });

            }

        });

    }

    // ========================================
    // 2. CLICK-BASED DROPDOWNS
    // ========================================

    const dropdownItems = document.querySelectorAll(
        ".nav-item.dropdown"
    );

// =========================================
// AUTOMATIC ACTIVE PAGE HIGHLIGHTING
// =========================================

const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

document.querySelectorAll(".nav-list a[href]").forEach(link => {
    const href = link.getAttribute("href");

    if (!href || href === "#" || href.startsWith("tel:")) {
        return;
    }

    const linkPage = href.split("/").pop().split("?")[0];

    if (linkPage === currentPage) {
        link.classList.add("active");

        const parentDropdown = link.closest(".nav-item.dropdown");

        if (parentDropdown) {
            parentDropdown.querySelector(":scope > .nav-link")
                ?.classList.add("active");
        }
    }
});


    dropdownItems.forEach(dropdown => {

        const dropdownLink = dropdown.querySelector(
            ":scope > .nav-link"
        );

        if (!dropdownLink) return;

        dropdownLink.setAttribute("aria-haspopup", "true");
        dropdownLink.setAttribute("aria-expanded", "false");

        dropdownLink.addEventListener("click", event => {

            event.preventDefault();

            const isAlreadyOpen = dropdown.classList.contains("open");

            dropdownItems.forEach(item => {

                item.classList.remove("open");

                item.querySelector(":scope > .nav-link")
                    ?.setAttribute("aria-expanded", "false");

            });

            if (!isAlreadyOpen) {

                dropdown.classList.add("open");
                dropdownLink.setAttribute("aria-expanded", "true");

            }

        });

        dropdown.querySelectorAll(".dropdown-menu a").forEach(link => {

            link.addEventListener("click", () => {

                dropdownItems.forEach(item => {
                    item.classList.remove("open");

                    item.querySelector(":scope > .nav-link")
                        ?.setAttribute("aria-expanded", "false");
                });

                navigation?.classList.remove("active");
                menuToggle?.classList.remove("active");
                menuToggle?.setAttribute("aria-expanded", "false");

            });

        });

    });

    document.addEventListener("click", event => {

        if (!event.target.closest(".nav-item.dropdown")) {

            dropdownItems.forEach(item => {

                item.classList.remove("open");

                item.querySelector(":scope > .nav-link")
                    ?.setAttribute("aria-expanded", "false");

            });

        }

    });

    // ========================================
    // 3. OPTIMIZED HEADER SCROLL EFFECT
    // ========================================

    function handleHeaderScroll() {

        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );

    }

    let headerScrollPending = false;

    window.addEventListener("scroll", () => {

        if (headerScrollPending) return;

        headerScrollPending = true;

        requestAnimationFrame(() => {

            handleHeaderScroll();
            headerScrollPending = false;

        });

    }, { passive: true });

    handleHeaderScroll();

    // ========================================
    // 4. RESET MOBILE MENU ON RESIZE
    // ========================================

    window.addEventListener("resize", () => {

        if (window.innerWidth > 991) {

            navigation?.classList.remove("active");
            menuToggle?.classList.remove("active");

            menuToggle?.setAttribute("aria-expanded", "false");

            dropdownItems.forEach(item => {

                item.classList.remove("open");

                item.querySelector(":scope > .nav-link")
                    ?.setAttribute("aria-expanded", "false");

            });

        }

    });

    // ========================================
    // 5. DRAGGABLE INFINITE IMAGE GALLERY
    // ========================================

    const gallery = document.getElementById("dental-gallery");

    if (gallery) {

        const track = gallery.querySelector(".sm-gallery-track");

        if (track && track.children.length) {

            const originalItems = [...track.children];

            originalItems.forEach(item => {

                const clone = item.cloneNode(true);
                clone.setAttribute("aria-hidden", "true");
                track.appendChild(clone);

            });

            track.querySelectorAll("img").forEach(img => {
                img.draggable = false;
            });

            let position = 0;
            let groupWidth = 0;
            let dragging = false;
            let hovering = false;
            let startX = 0;
            let startPosition = 0;
            let moved = false;

            const speed = 0.45;

            function measure() {

                groupWidth = track.scrollWidth / 2;

            }

            function render() {

                track.style.transform =
                    `translate3d(${-position}px, 0, 0)`;

            }

            function normalize() {

                if (!groupWidth) return;

                position =
                    ((position % groupWidth) + groupWidth) % groupWidth;

            }

            // Automatic movement
            function animateGallery() {

                if (!dragging && !hovering && groupWidth > 0) {

                    position += speed;
                    normalize();
                    render();

                }

                requestAnimationFrame(animateGallery);

            }

            // Pause on hover
            gallery.addEventListener("mouseenter", () => {
                hovering = true;
            });

            gallery.addEventListener("mouseleave", () => {
                hovering = false;
            });

            // Mouse drag
            gallery.addEventListener("mousedown", event => {

                if (event.button !== 0) return;

                dragging = true;
                moved = false;
                startX = event.clientX;
                startPosition = position;

                gallery.classList.add("is-dragging");

                event.preventDefault();

            });

            document.addEventListener("mousemove", event => {

                if (!dragging) return;

                const distance = event.clientX - startX;

                if (Math.abs(distance) > 4) moved = true;

                position = startPosition - distance;

                normalize();
                render();

            });

            document.addEventListener("mouseup", () => {

                dragging = false;
                gallery.classList.remove("is-dragging");

            });

            // Touch drag
            gallery.addEventListener("touchstart", event => {

                const touch = event.touches[0];

                dragging = true;
                moved = false;
                startX = touch.clientX;
                startPosition = position;

            }, { passive: true });

            gallery.addEventListener("touchmove", event => {

                if (!dragging) return;

                const distance = event.touches[0].clientX - startX;

                if (Math.abs(distance) > 4) moved = true;

                position = startPosition - distance;

                normalize();
                render();

            }, { passive: true });

            gallery.addEventListener("touchend", () => {
                dragging = false;
            });

            // Prevent link opening after dragging
            gallery.addEventListener("click", event => {

                if (moved) {

                    event.preventDefault();
                    event.stopPropagation();
                    moved = false;

                }

            }, true);

            // Recalculate gallery dimensions
            window.addEventListener("resize", measure);

            track.querySelectorAll("img").forEach(img => {

                if (!img.complete) {
                    img.addEventListener("load", measure, { once: true });
                }

            });

            measure();
            requestAnimationFrame(animateGallery);

        }

    }

});
