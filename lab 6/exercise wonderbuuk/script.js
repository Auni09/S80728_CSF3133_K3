
// 1. QUESTIONS ARRAY

const questions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["CSS", "HTML", "JavaScript", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used to style a web page?",
        options: ["HTML", "Java", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to a web page?",
        options: ["JavaScript", "HTML", "SQL", "XML"],
        answer: "JavaScript"
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<img>", "<p>", "<a>", "<h1>"],
        answer: "<a>"
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        answer: "#"
    }
];


// 2. QUIZ VARIABLES

const QUESTION_TIME = 15;

let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timeLeft = QUESTION_TIME;
let timerInterval = null;
let answerSubmitted = false;


// 3. GET HTML ELEMENTS

const questionNumberElement =
    document.getElementById("question-number");

const scoreElement =
    document.getElementById("score");

const timerElement =
    document.getElementById("timer");

const questionElement =
    document.getElementById("question");

const answerOptionsElement =
    document.getElementById("answer-options");

const feedbackElement =
    document.getElementById("feedback");

const submitButton =
    document.getElementById("submit-btn");

const nextButton =
    document.getElementById("next-btn");

const restartButton =
    document.getElementById("restart-btn");

const quizArea =
    document.getElementById("quiz-area");

const resultArea =
    document.getElementById("result-area");

const finalScoreElement =
    document.getElementById("final-score");

const resultMessageElement =
    document.getElementById("result-message");


// 4. SHUFFLE QUESTIONS

function shuffleQuestions() {

    shuffledQuestions = [...questions];

    for (let i = shuffledQuestions.length - 1; i > 0; i--) {

        const randomIndex = Math.floor(Math.random() * (i + 1));

        [shuffledQuestions[i], shuffledQuestions[randomIndex]] =
            [shuffledQuestions[randomIndex], shuffledQuestions[i]];
    }
}


// 5. START TIMER

function startTimer() {

    clearInterval(timerInterval);

    timeLeft = QUESTION_TIME;
    timerElement.textContent = timeLeft;

    timerInterval = setInterval(function () {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            checkAnswer(true);
        }

    }, 1000);
}


// 6. DISPLAY QUESTION

function displayQuestion() {

    clearInterval(timerInterval);

    selectedAnswer = null;
    answerSubmitted = false;

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    questionNumberElement.textContent =
        `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    questionElement.textContent = currentQuestion.question;

    answerOptionsElement.innerHTML = "";

    feedbackElement.textContent = "";
    feedbackElement.className = "feedback";

    submitButton.disabled = true;
    submitButton.hidden = false;

    nextButton.hidden = true;

    currentQuestion.options.forEach(function (option) {

        const optionButton = document.createElement("button");

        optionButton.textContent = option;

        optionButton.classList.add("option-button");

        optionButton.addEventListener("click", function () {

            selectAnswer(option, optionButton);

        });

        answerOptionsElement.appendChild(optionButton);

    });

    startTimer();
}


// 7. SELECT ANSWER

function selectAnswer(answer, clickedButton) {

    if (answerSubmitted) {
        return;
    }

    selectedAnswer = answer;

    const allOptionButtons =
        document.querySelectorAll(".option-button");

    allOptionButtons.forEach(function (button) {

        button.classList.remove("selected");

    });

    clickedButton.classList.add("selected");

    submitButton.disabled = false;
}


// 8. CHECK ANSWER

function checkAnswer(timeIsUp = false) {

    if (answerSubmitted) {
        return;
    }

    answerSubmitted = true;

    clearInterval(timerInterval);

    const currentQuestion =
        shuffledQuestions[currentQuestionIndex];

    const correctAnswer = currentQuestion.answer;

    if (selectedAnswer === correctAnswer) {

        score++;

        feedbackElement.textContent = "Correct! Well done.";

        feedbackElement.classList.add("correct-text");

    } else if (timeIsUp) {

        feedbackElement.textContent =
            `Time is up! The correct answer is ${correctAnswer}.`;

        feedbackElement.classList.add("incorrect-text");

    } else {

        feedbackElement.textContent =
            `Incorrect! The correct answer is ${correctAnswer}.`;

        feedbackElement.classList.add("incorrect-text");

    }

    const allOptionButtons =
        document.querySelectorAll(".option-button");

    allOptionButtons.forEach(function (button) {

        button.disabled = true;

        if (button.textContent === correctAnswer) {

            button.classList.add("correct");

        } else if (button.textContent === selectedAnswer) {

            button.classList.add("incorrect");

        }

    });

    scoreElement.textContent = `Score: ${score}`;

    submitButton.hidden = true;

    nextButton.hidden = false;
}


// 9. NEXT QUESTION

function nextQuestion() {

    currentQuestionIndex++;

    if (currentQuestionIndex < shuffledQuestions.length) {

        displayQuestion();

    } else {

        showResult();

    }
}


// 10. SHOW FINAL RESULT

function showResult() {

    clearInterval(timerInterval);

    quizArea.hidden = true;

    resultArea.hidden = false;

    finalScoreElement.textContent =
        `Your score: ${score} / ${shuffledQuestions.length}`;

    const percentage =
        (score / shuffledQuestions.length) * 100;

    if (percentage === 100) {

        resultMessageElement.textContent =
            "Excellent! You got all answers correct!";

    } else if (percentage >= 60) {

        resultMessageElement.textContent =
            "Good job! Keep practising!";

    } else {

        resultMessageElement.textContent =
            "Keep learning and try again!";

    }
}


// 11. START QUIZ

function startQuiz() {

    clearInterval(timerInterval);

    score = 0;

    currentQuestionIndex = 0;

    quizArea.hidden = false;

    resultArea.hidden = true;

    shuffleQuestions();

    displayQuestion();
}


// 12. BUTTON EVENT LISTENERS

submitButton.addEventListener("click", function () {

    checkAnswer();

});

nextButton.addEventListener("click", function () {

    nextQuestion();

});

restartButton.addEventListener("click", function () {

    startQuiz();

});


// START QUIZ WHEN PAGE LOADS

startQuiz();
