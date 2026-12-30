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
