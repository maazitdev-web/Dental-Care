
/* ========================================
   DENTAL CARE - MAIN JAVASCRIPT
======================================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("navigation");
    const header = document.getElementById("main-header");

    /* ========================================
       1. MOBILE MENU
    ======================================== */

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

        /* Close menu when clicking outside */

        document.addEventListener("click", (event) => {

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

        /* Close menu after clicking a normal link */

        navigation.querySelectorAll("a").forEach((link) => {

            if (!link.nextElementSibling?.classList.contains("dropdown-menu")) {

                link.addEventListener("click", () => {

                    navigation.classList.remove("active");
                    menuToggle.classList.remove("active");

                    menuToggle.setAttribute("aria-expanded", "false");
                    menuToggle.setAttribute("aria-label", "Open navigation menu");

                });

            }

        });

    }


/* ========================================
   2. MOBILE DROPDOWNS
======================================== */

const dropdownItems = document.querySelectorAll(".nav-item.dropdown");

dropdownItems.forEach((dropdown) => {

    const dropdownLink = dropdown.querySelector(":scope > .nav-link");

    if (!dropdownLink) return;

    dropdownLink.addEventListener("click", (event) => {

        if (window.innerWidth <= 991) {

            const isAlreadyOpen = dropdown.classList.contains("open");
            const linkHref = dropdownLink.getAttribute("href");

            // First tap: open the dropdown
            if (!isAlreadyOpen) {

                event.preventDefault();

                dropdownItems.forEach((item) => {
                    item.classList.remove("open");
                });

                dropdown.classList.add("open");

            }

            // Second tap: follow the parent page link
            else if (linkHref && linkHref !== "#") {

                navigation?.classList.remove("active");
                menuToggle?.classList.remove("active");

                menuToggle?.setAttribute("aria-expanded", "false");

            }

            // For links with href="#", close the dropdown
            else {

                event.preventDefault();
                dropdown.classList.remove("open");

            }

        }

    });

});


    /* ========================================
       3. HEADER SCROLL EFFECT
    ======================================== */

    function handleHeaderScroll() {

        if (!header) return;

        header.classList.toggle("scrolled", window.scrollY > 50);

    }

    window.addEventListener("scroll", handleHeaderScroll);

    handleHeaderScroll();

    /* ========================================
       4. RESET MOBILE MENU ON RESIZE
    ======================================== */

    window.addEventListener("resize", () => {

        if (window.innerWidth > 991) {

            navigation?.classList.remove("active");
            menuToggle?.classList.remove("active");

            menuToggle?.setAttribute("aria-expanded", "false");

            dropdownItems.forEach((item) => {
                item.classList.remove("open");
            });

        }

    });

});
