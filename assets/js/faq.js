
/* =========================================
   DENTAL CARE - FAQ ACCORDION
   ACCESSIBLE MULTIPLE-OPEN BEHAVIOUR
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        // Skip incomplete FAQ items
        if (!question || !answer) return;

        // Connect question and answer for accessibility
        if (!answer.id) {
            answer.id = `faq-answer-${Math.random().toString(36).slice(2, 9)}`;
        }

        question.setAttribute("aria-controls", answer.id);

        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("active");
            const shouldOpen = !isOpen;

            // Allow multiple FAQ answers to remain open
            item.classList.toggle("active", shouldOpen);

            // Update accessibility state
            question.setAttribute(
                "aria-expanded",
                String(shouldOpen)
            );

        });

    });

});
