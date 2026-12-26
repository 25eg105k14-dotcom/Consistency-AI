
/* ===================================
   MOBILE NAVIGATION
=================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

/* ===================================
   HOME PAGE SIGNUP FORM
=================================== */

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!signupForm.reportValidity()) return;

        const name = document.getElementById("studentName").value.trim();
        const message = document.getElementById("formMessage");

        message.textContent =
            `Thank you, ${name}! Your interest has been registered on this demo page.`;

        signupForm.reset();
    });
}

/* ===================================
   PYTHON QUIZ QUESTIONS
=================================== */

const questions = [
    {
        question: "Which function is used to display output in Python?",
        options: ["input()", "print()", "display()", "show()"],
        answer: 1,
        explanation: "print() displays information on the screen. Example: print('Hello')."
    },
    {
        question: "Which symbol is used for a single-line comment in Python?",
        options: ["//", "/*", "#", "--"],
        answer: 2,
        explanation: "The # symbol begins a single-line comment. Python ignores that comment when executing the program."
    },
    {
        question: "Which data type is used to store whole numbers?",
        options: ["str", "int", "float", "bool"],
        answer: 1,
        explanation: "int represents whole numbers such as 10, 25 and -5."
    },
    {
        question: "Which function is used to get input from the user?",
        options: ["print()", "type()", "input()", "get()"],
        answer: 2,
        explanation: "input() receives information entered by the user. It returns the entered value as a string."
    },
    {
        question: "What is the output of print(5 + 3)?",
        options: ["53", "8", "2", "Error"],
        answer: 1,
        explanation: "The + operator adds two numbers. 5 + 3 = 8."
    },
    {
        question: "Which keyword is used for decision making?",
        options: ["for", "while", "if", "def"],
        answer: 2,
        explanation: "The if keyword executes a block of code when its condition is true."
    },
    {
        question: "Which loop is commonly used to iterate over a sequence?",
        options: ["for", "if", "def", "try"],
        answer: 0,
        explanation: "A for loop visits each item in a sequence such as a list or string."
    },
    {
        question: "Which data structure stores multiple items in an ordered collection?",
        options: ["list", "int", "bool", "float"],
        answer: 0,
        explanation: "A list stores multiple items in order and can be modified."
    },
    {
        question: "Which keyword is used to define a function?",
        options: ["function", "define", "fun", "def"],
        answer: 3,
        explanation: "Python uses def to define a function. Example: def greet():"
    },
    {
        question: "What does len('Python') return?",
        options: ["5", "6", "7", "Error"],
        answer: 1,
        explanation: "len() returns the number of characters. Python contains six characters."
    }
];

/* ===================================
   QUIZ ELEMENTS
=================================== */

const quizContainer = document.getElementById("quizContainer");

if (quizContainer) {

    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const feedback = document.getElementById("feedback");
    const explanation = document.getElementById("explanation");
    const nextButton = document.getElementById("nextButton");
    const scoreElement = document.getElementById("score");
    const questionNumber = document.getElementById("questionNumber");
    const progressPercent = document.getElementById("progressPercent");
    const progressFill = document.getElementById("progressFill");

    const resultCard = document.getElementById("resultCard");
    const finalScore = document.getElementById("finalScore");
    const resultMessage = document.getElementById("resultMessage");
    const restartButton = document.getElementById("restartButton");

    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    function loadQuestion() {
        answered = false;

        const q = questions[currentQuestion];

        questionText.textContent = q.question;
        questionNumber.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

        const progress = ((currentQuestion + 1) / questions.length) * 100;

        progressFill.style.width = `${progress}%`;
        progressPercent.textContent = `${Math.round(progress)}%`;

        feedback.textContent = "";
        feedback.className = "feedback";
        explanation.textContent = "";

        answerOptions.innerHTML = "";

        q.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "answer-option";
            button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

            button.addEventListener("click", () => checkAnswer(index));

            answerOptions.appendChild(button);
        });

        nextButton.disabled = true;
        nextButton.textContent =
            currentQuestion === questions.length - 1
                ? "Finish Quiz →"
                : "Next Question →";
    }

    function checkAnswer(selectedIndex) {
        if (answered) return;

        answered = true;

        const q = questions[currentQuestion];
        const buttons = answerOptions.querySelectorAll(".answer-option");

        buttons.forEach((button, index) => {
            button.disabled = true;

            if (index === q.answer) {
                button.classList.add("correct");
            }
        });

        if (selectedIndex === q.answer) {
            score++;

            feedback.textContent = "✓ Correct Answer! Well done.";
            feedback.classList.add("correct-text");
        } else {
            buttons[selectedIndex].classList.add("wrong");

            feedback.textContent =
                `✗ Incorrect. The correct answer is ${q.options[q.answer]}.`;

            feedback.classList.add("wrong-text");
        }

        scoreElement.textContent = score;
        explanation.textContent = "Explanation: " + q.explanation;

        nextButton.disabled = false;
    }

    function showResult() {
        quizContainer.classList.add("hidden");
        resultCard.classList.remove("hidden");

        finalScore.textContent = `${score} / ${questions.length}`;

        const percentage = (score / questions.length) * 100;

        if (percentage >= 80) {
            resultMessage.textContent =
                "Excellent work! You have a strong understanding of these beginner Python concepts.";
        } else if (percentage >= 50) {
            resultMessage.textContent =
                "Good effort! Review the explanations and practise again to improve.";
        } else {
            resultMessage.textContent =
                "Keep learning! Revisit the Python basics and try the quiz again.";
        }
    }

    nextButton.addEventListener("click", () => {
        if (!answered) return;

        if (currentQuestion < questions.length - 1) {
            currentQuestion++;
            loadQuestion();
        } else {
            showResult();
        }
    });

    restartButton.addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;

        scoreElement.textContent = "0";

        resultCard.classList.add("hidden");
        quizContainer.classList.remove("hidden");

        loadQuestion();
    });

    loadQuestion();
}

// JOIN THE COURSE FORM SUBMISSION

document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");
    const formMessage = document.getElementById("formMessage");

    if (!signupForm) return;

    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        if (name === "" || email === "" || phone === "") {
            formMessage.textContent = "Please fill in all details.";
            formMessage.style.color = "red";
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            formMessage.textContent = "Please enter a valid 10-digit phone number.";
            formMessage.style.color = "red";
            return;
        }

        formMessage.textContent =
            "Thank you, " + name + "! Your registration was successful.";

        formMessage.style.color = "green";

        signupForm.reset();
    });

});
