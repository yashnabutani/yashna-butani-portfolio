/* ================= TYPING EFFECT ================= */

const typingText = [
    "Computer Science Engineer",
    "AI & ML Enthusiast",
    "Web Developer",
    "Data Science Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement =
    document.getElementById("typing");


function typeEffect() {

    const currentText =
        typingText[textIndex];


    if (!deleting) {

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex + 1
            );

        charIndex++;


        if (
            charIndex ===
            currentText.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1500
            );

            return;
        }

    }

    else {

        typingElement.textContent =
            currentText.substring(
                0,
                charIndex - 1
            );

        charIndex--;


        if (charIndex === 0) {

            deleting = false;

            textIndex++;

            if (
                textIndex >=
                typingText.length
            ) {

                textIndex = 0;

            }

        }

    }


    setTimeout(
        typeEffect,
        deleting ? 50 : 100
    );

}


typeEffect();



/* ================= E-COMMERCE ================= */

function openEcommerce() {
    window.location.href = "projects/ecommerce/index.html";
}

/* ================= AI STUDY BUDDY ================= */
function openStudyBuddy() {
    window.location.href = "projects/study-buddy/index.html";
}