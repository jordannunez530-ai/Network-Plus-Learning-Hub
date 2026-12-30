// WEBSITE INFORMATION

let websiteName = "CompTIA Network+ Learning Hub";
let welcomeMessage = "Welcome to your learning platform!";


// SCORE CALCULATOR

function calculateScore() {
    let score = 0;
    score = score + 10;

    console.log(score);
}

calculateScore();


// WELCOME FUNCTION

function startLearning() {
    console.log("Let's learn networking!");
}

startLearning();


// START LEARNING BUTTON

let startButton = document.getElementById("startButton");

startButton.addEventListener("click", function() {
    document.getElementById("learning").scrollIntoView({
        behavior: "smooth"
    });
});


// MODULE SYSTEM

let moduleButtons = document.querySelectorAll(".module-button");

let lessonPanel = document.getElementById("lessonPanel");

let lessonTitle = document.getElementById("lessonTitle");

let lessonDescription = document.getElementById("lessonDescription");

let lessonContent = document.getElementById("lessonContent");


moduleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let title = button.dataset.title;

        let description = button.dataset.description;

        lessonTitle.textContent = title;

        lessonDescription.textContent = description;


        // LOAD MODULE 1

        if (title === "Networking Fundamentals") {

            lessonContent.innerHTML = `
                <h3>Lesson 1: What is a Network?</h3>

                <p>
                A computer network is a group of devices
                connected together so they can communicate
                and share information.
                </p>

                <h3>Why Do We Use Networks?</h3>

                <ul>
                    <li>Share files and information.</li>
                    <li>Access the internet.</li>
                    <li>Share printers and other devices.</li>
                    <li>Communicate between computers.</li>
                </ul>

                <h3>Common Network Devices</h3>

                <p><strong>Router:</strong> Connects different networks
                and forwards traffic between them.</p>

                <p><strong>Switch:</strong> Connects devices within
                a local network.</p>

                <p><strong>Access Point:</strong> Allows wireless
                devices to connect to a network.</p>

                <h3>Real-World Example</h3>

                <p>
                Imagine your home network. Your laptop,
                phone, and Raspberry Pi connect to your
                router. The router allows them to communicate
                and access the internet.
                </p>

                <hr>

                <h3>Knowledge Check</h3>

                <p>
                Which device connects different networks
                and forwards traffic between them?
                </p>

                <button class="answer-button" data-answer="wrong">
                    A. Switch
                </button>

                <button class="answer-button" data-answer="correct">
                    B. Router
                </button>

                <button class="answer-button" data-answer="wrong">
                    C. Access Point
                </button>

                <p id="quizFeedback"></p>
            `;

            // KNOWLEDGE CHECK

            let answerButtons = document.querySelectorAll(".answer-button");

            answerButtons.forEach(function(answerButton) {

                answerButton.addEventListener("click", function() {

                    let feedback = document.getElementById("quizFeedback");

                    if (answerButton.dataset.answer === "correct") {
                        feedback.textContent = "Correct! A router connects different networks.";
                    } else {
                        feedback.textContent = "Not quite! Try again. Think about which device connects separate networks.";
                    }

                });

            });

        } else {

            lessonContent.innerHTML = `
                <h3>Lesson coming soon!</h3>
                <p>We're still building this module.</p>
            `;

        }


        // SHOW LESSON

        lessonPanel.hidden = false;

        lessonPanel.scrollIntoView({
            behavior: "smooth"
        });

    });

});
