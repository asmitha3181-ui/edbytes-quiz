
// Quiz questions
const questions = [
    {
        question: "What is the capital of India?",
        answers: ["Chennai", "Mumbai", "New Delhi", "Kolkata"],
        correct: "New Delhi"
    },
    {
        question: "Which language is used for web development?",
        answers: ["HTML", "Python", "C", "Java"],
        correct: "HTML"
    },
    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        correct: "Cascading Style Sheets"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const questionNumber = document.getElementById("question-number");
const answerButtons = document.getElementById("answer-buttons");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");
const result = document.getElementById("result");

// Display question
function showQuestion() {
    answered = false;

    feedback.textContent = "";
    nextButton.hidden = true;
    answerButtons.innerHTML = "";

    const current = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionElement.textContent = current.question;

    current.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => {
            checkAnswer(answer);
        });

        answerButtons.appendChild(button);
    });
}

// Check answer
function checkAnswer(selectedAnswer) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    if (selectedAnswer === correctAnswer) {
        score++;
        feedback.textContent = "Correct answer! 🎉";
        feedback.style.color = "green";
    } else {
        feedback.textContent =
            "Incorrect! Correct answer: " + correctAnswer;
        feedback.style.color = "red";
    }

    // Disable all answer buttons
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    nextButton.hidden = false;

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Show Result";
    }
}

// Next question
nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Display final score
function showResult() {
    questionElement.textContent = "Quiz Completed!";
    questionNumber.textContent = "Your Final Result";

    answerButtons.innerHTML = "";
    feedback.textContent = "";

    nextButton.hidden = true;

    result.hidden = false;
    result.textContent =
        `Your Score: ${score} / ${questions.length}`;
}

// Start quiz
showQuestion();
