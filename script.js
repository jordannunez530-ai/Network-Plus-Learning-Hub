let websiteName = "CompTIA Network+ Learning Hub";
let welcomeMessage = "Welcome to your learning platform!";
function calculateScore() {
    let score = 0;
    score = score + 10;

    console.log(score);
}

calculateScore();
function startLearning() {
    console.log("Let's learn networking!");
}

startLearning();

let startButton = document.getElementById("startButton");

startButton.addEventListener("click", function() {
    document.getElementById("learning").scrollIntoView({
        behavior: "smooth"
    });
});

// MODULE BUTTONS

let moduleButtons = document.querySelectorAll(".module-button");

let lessonPanel = document.getElementById("lessonPanel");

let lessonTitle = document.getElementById("lessonTitle");

let lessonDescription = document.getElementById("lessonDescription");

moduleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let title = button.dataset.title;

        let description = button.dataset.description;

        lessonTitle.textContent = title;

        lessonDescription.textContent = description;

        lessonPanel.hidden = false;

        lessonPanel.scrollIntoView({
            behavior: "smooth"
        });

    });

});
