
/* =========================================
   DENTAL CARE - CONTACT FORM
   FRONTEND DEMO VALIDATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");

    if (!contactForm || !formMessage) return;

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        // Honest message: no email is sent by this demo form
        formMessage.textContent =
            "Thank you for completing the form. This demo does not send messages yet. Please contact the clinic directly using the details above.";

        formMessage.style.color = "#168A96";

        // Keep entered information so it is not lost
    });

});
