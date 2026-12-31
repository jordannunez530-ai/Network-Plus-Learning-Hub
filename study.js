"use strict";
const activity = document.getElementById("activity");
const topicList = document.getElementById("topicList");
const title = document.getElementById("topicTitle");
const area = document.getElementById("topicArea");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const storageKey = "network-study-progress-v1";
let progress = {};
try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) progress = saved;
} catch (_) {}
let topic = 0;
let mode = "lesson";
let cardIndex = 0;
let flipped = false;
let quiz = null;
let mixed = false;

function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch (_) {}
}
function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}
function action(label, handler) {
    const button = element("button", label);
    button.type = "button";
    button.addEventListener("click", handler);
    return button;
}
function updateSidebar() {
    topicList.replaceChildren();
    let practiced = 0;
    studyTopics.forEach((item, index) => {
        const entry = progress[index] || {};
        if (Number.isFinite(entry.best)) practiced++;
        const button = action(item.title, () => selectTopic(index));
        button.className = "topic-select";
        if (!mixed && index === topic) button.setAttribute("aria-current", "true");
        if (Number.isFinite(entry.best)) {
            button.append(element("small", "Best: " + entry.best + "/" + item.questions.length));
        }
        topicList.append(button);
    });
    document.getElementById("progressText").textContent = practiced + " of " + studyTopics.length + " topics practiced";
    const bar = document.getElementById("progressBar");
    bar.max = studyTopics.length;
    bar.value = practiced;
    document.getElementById("mixedButton").setAttribute("aria-pressed", String(mixed));
}
function selectTopic(index) {
    topic = index;
    mixed = false;
    mode = "lesson";
    cardIndex = 0;
    flipped = false;
    quiz = null;
    render();
    title.focus();
}
function render() {
    updateSidebar();
    title.textContent = mixed ? "Mixed practice" : studyTopics[topic].title;
    area.textContent = mixed ? "All available topics" : studyTopics[topic].area;
    modeButtons.forEach(button => {
        button.hidden = mixed;
        button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
    });
    activity.replaceChildren();
    if (mode === "lesson") renderLesson();
    if (mode === "cards") renderCard();
    if (mode === "quiz") renderQuiz();
}
function renderLesson() {
    const list = element("ul", undefined, "lesson-notes");
    studyTopics[topic].notes.forEach(note => list.append(element("li", note)));
    activity.append(list, action("Review flashcards", () => setMode("cards")), action("Take practice quiz", () => setMode("quiz")));
}
function setMode(next) {
    mode = next;
    cardIndex = 0;
    flipped = false;
    quiz = null;
    render();
}
function renderCard() {
    const cards = studyTopics[topic].cards;
    activity.append(element("p", "Card " + (cardIndex + 1) + " of " + cards.length));
    const face = element("div", flipped ? cards[cardIndex][1] : cards[cardIndex][0], "flashcard");
    face.setAttribute("aria-live", "polite");
    activity.append(face);
    const controls = element("div", undefined, "activity-controls");
    controls.append(action(flipped ? "Show question" : "Reveal answer", () => {
        flipped = !flipped;
        render();
        activity.querySelector("button").focus();
    }));
    controls.append(action("Next card", () => {
        cardIndex = (cardIndex + 1) % cards.length;
        flipped = false;
        render();
        activity.querySelectorAll("button")[1].focus();
    }));
    activity.append(controls);
}
function startQuiz(all) {
    let questions = [];
    if (all) {
        studyTopics.forEach((item, index) => item.questions.forEach(q => questions.push({q, index})));
        for (let i = questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [questions[i], questions[j]] = [questions[j], questions[i]];
        }
    } else {
        questions = studyTopics[topic].questions.map(q => ({q, index: topic}));
    }
    questions = questions.map(item => {
        const options = item.q[1].map((label, index) => ({label, correct: index === item.q[2]}));
        for (let i = options.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [options[i], options[j]] = [options[j], options[i]];
        }
        return {index: item.index, q: [item.q[0], options.map(o => o.label), options.findIndex(o => o.correct), item.q[3]]};
    });
    quiz = {questions, position: 0, answers: [], answered: false, finished: false};
}
function renderQuiz() {
    if (!quiz) startQuiz(mixed);
    if (quiz.finished) {
        const correct = quiz.answers.filter(Boolean).length;
        activity.append(element("h3", "Practice complete"), element("p", correct + " of " + quiz.questions.length + " correct (" + Math.round(correct / quiz.questions.length * 100) + "%)."));
        activity.append(element("p", "Review missed questions below, then try again."));
        quiz.questions.forEach((item, i) => {
            if (!quiz.answers[i]) activity.append(element("p", item.q[0] + " " + item.q[3], "review-miss"));
        });
        activity.append(action("Try again", () => { quiz = null; render(); }));
        if (!mixed) activity.append(action("Review lesson", () => setMode("lesson")));
        return;
    }
    const q = quiz.questions[quiz.position].q;
    activity.append(element("p", "Question " + (quiz.position + 1) + " of " + quiz.questions.length));
    activity.append(element("h3", q[0]));
    const feedback = element("p", "", "quiz-feedback");
    feedback.setAttribute("role", "status");
    const choices = element("div", undefined, "quiz-choices");
    q[1].forEach((answer, index) => {
        const button = action(answer, () => {
            if (quiz.answered) return;
            quiz.answered = true;
            const correct = index === q[2];
            quiz.answers.push(correct);
            [...choices.children].forEach(b => { b.disabled = true; });
            feedback.textContent = (correct ? "Correct. " : "Incorrect. ") + q[3];
            next.hidden = false;
            next.focus();
        });
        choices.append(button);
    });
    const next = action("Next question", () => {
        if (!quiz.answered) return;
        quiz.position++;
        quiz.answered = false;
        if (quiz.position >= quiz.questions.length) {
            quiz.finished = true;
            if (!mixed) {
                const score = quiz.answers.filter(Boolean).length;
                const old = progress[topic] || {};
                progress[topic] = {best: Math.max(Number.isFinite(old.best) ? old.best : 0, score)};
                save();
            }
        }
        render();
        title.focus();
    });
    next.hidden = true;
    activity.append(choices, feedback, next);
}
modeButtons.forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
document.getElementById("mixedButton").addEventListener("click", () => {
    mixed = true;
    setMode("quiz");
    title.focus();
});
render();
