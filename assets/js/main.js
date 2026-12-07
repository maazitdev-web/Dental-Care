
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
   2. CLICK-BASED DROPDOWNS
======================================== */

const dropdownItems = document.querySelectorAll(".nav-item.dropdown");

dropdownItems.forEach((dropdown) => {

    const dropdownLink = dropdown.querySelector(":scope > .nav-link");

    if (!dropdownLink) return;

    dropdownLink.setAttribute("aria-haspopup", "true");
    dropdownLink.setAttribute("aria-expanded", "false");

    dropdownLink.addEventListener("click", (event) => {

        event.preventDefault();

        const isAlreadyOpen = dropdown.classList.contains("open");

        // Close all dropdowns first
        dropdownItems.forEach((item) => {
            item.classList.remove("open");

            const link = item.querySelector(":scope > .nav-link");

            link?.setAttribute("aria-expanded", "false");
        });

        // Open the clicked dropdown if it was closed
        if (!isAlreadyOpen) {

            dropdown.classList.add("open");
            dropdownLink.setAttribute("aria-expanded", "true");

        }

    });

});

// Close dropdowns when clicking outside
document.addEventListener("click", (event) => {

    if (!event.target.closest(".nav-item.dropdown")) {

        dropdownItems.forEach((item) => {
            item.classList.remove("open");

            const link = item.querySelector(":scope > .nav-link");

            link?.setAttribute("aria-expanded", "false");
        });

    }

});

// Close dropdown after selecting a submenu page
dropdownItems.forEach((dropdown) => {

    dropdown.querySelectorAll(".dropdown-menu a").forEach((link) => {

        link.addEventListener("click", () => {

            dropdownItems.forEach((item) => {
                item.classList.remove("open");
            });

            navigation?.classList.remove("active");
            menuToggle?.classList.remove("active");

            menuToggle?.setAttribute("aria-expanded", "false");

        });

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
