
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. GET HTML ELEMENTS
    // =====================================

    const envelope = document.getElementById("env");
    const start = document.getElementById("start");
    const letter = document.getElementById("letter");

    // Prevent the letter from opening multiple times
    let isOpened = false;
    // replay the letter
    const replayButton = document.getElementById("replay");

        replayButton.addEventListener("click", function () {
        window.replayLetter();
    });

    // =====================================
    // 2. FLOATING HEARTS ANIMATION
    // =====================================

    function createHearts() {

        for (let i = 0; i < 18; i++) {

            const heart = document.createElement("span");

            heart.className = "heart";
            heart.textContent = "♥";

            heart.setAttribute("aria-hidden", "true");

            // Random horizontal position
            heart.style.left = Math.random() * 95 + "vw";

            // Random heart size
            heart.style.fontSize =
                (1 + Math.random()) + "rem";

            // Random animation delay
            heart.style.animationDelay =
                Math.random() * 3 + "s";

            // Random horizontal movement
            heart.style.setProperty(
                "--drift",
                (Math.random() * 100 - 50) + "px"
            );

            document.body.appendChild(heart);

            // Remove hearts after animation
            setTimeout(function () {
                heart.remove();
            }, 9000);

        }

    }


    // =====================================
    // 3. OPEN THE ENVELOPE
    // =====================================

    envelope.addEventListener("click", function () {

        // Stop repeated clicks
        if (isOpened) return;

        isOpened = true;

        // Add opening animation class
        start.classList.add("open");

        // Also add the class to body for compatibility
        document.body.classList.add("open");

        // Create floating hearts
        createHearts();


        // =================================
        // 4. REVEAL THE LETTER
        // =================================

        setTimeout(function () {

            // Hide envelope screen
            start.style.display = "none";

            // Display the letter
            letter.style.display = "block";

            // Move focus to the letter
            letter.focus({
                preventScroll: true
            });

            // Allow natural scrolling
            document.body.style.alignItems = "flex-start";

            // Scroll to the beginning of the letter
            letter.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }, 1400);

    });


    // =====================================
    // 5. REPLAY THE LETTER
    // =====================================

    // This function can be used later if you
    // decide to add a replay button.

    window.replayLetter = function () {

        letter.style.display = "none";
        start.style.display = "flex";

        start.classList.remove("open");
        document.body.classList.remove("open");

        isOpened = false;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };

});
