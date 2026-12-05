
/* ==================================
   CYBERSHIELD - JAVASCRIPT
================================== */

// 1. MOBILE NAVIGATION

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + this.textContent);
    });
});


// 2. PASSWORD STRENGTH CHECKER

function checkPasswordStrength(password) {

    let strength = 0;
    let message = "";

    if (password.length >= 8) {
        strength++;
    }

    if (/[A-Z]/.test(password)) {
        strength++;
    }

    if (/[a-z]/.test(password)) {
        strength++;
    }

    if (/[0-9]/.test(password)) {
        strength++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        strength++;
    }

    if (password.length === 0) {
        message = "Enter a password";
    } 
    else if (strength <= 2) {
        message = "Weak Password";
    } 
    else if (strength <= 4) {
        message = "Medium Password";
    } 
    else {
        message = "Strong Password";
    }

    return message;
}


// 3. URL SAFETY CHECKER

function checkURL() {

    const urlInput = document.getElementById("urlInput");
    const result = document.getElementById("urlResult");

    if (!urlInput || !result) {
        return;
    }

    const url = urlInput.value.trim();

    if (url === "") {
        result.textContent = "Please enter a website URL.";
        return;
    }

    try {
        const parsedURL = new URL(
            /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(url)
                ? url
                : "https://" + url
        );

        if (!["http:", "https:"].includes(parsedURL.protocol)) {
            result.textContent = "Unsupported URL protocol.";
            return;
        }

        if (parsedURL.protocol === "http:") {
            result.textContent =
                "Warning: This website does not use HTTPS. Be careful!";
        } 
        else if (
            parsedURL.hostname.includes("-") ||
            parsedURL.hostname.split(".").length < 2
        ) {
            result.textContent =
                "Check the domain carefully before opening this website.";
        } 
        else {
            result.textContent =
                "HTTPS detected. This does not guarantee that the website is safe.";
        }

    } catch (error) {
        result.textContent = "Invalid URL. Please enter a valid website address.";
    }
}


// 4. CYBERSECURITY QUIZ

const quizQuestions = [
    {
        question: "What is phishing?",
        options: [
            "A type of computer hardware",
            "A fraudulent attempt to steal information",
            "A programming language",
            "A network cable"
        ],
        answer: 1
    },

    {
        question: "Which password is strongest?",
        options: [
            "123456",
            "password",
            "Kanimozhi123",
            "K@9!mP#42xL"
        ],
        answer: 3
    },

    {
        question: "What does HTTPS indicate?",
        options: [
            "Encrypted connection",
            "Free internet",
            "No viruses",
            "Unlimited data"
        ],
        answer: 0
    },

    {
        question: "What should you do with a suspicious email link?",
        options: [
            "Click immediately",
            "Share with friends",
            "Verify the sender and avoid clicking",
            "Enter your password"
        ],
        answer: 2
    },

    {
        question: "What is malware?",
        options: [
            "A security certificate",
            "Malicious software",
            "A web browser",
            "An operating system"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {

    currentQuestion = 0;
    score = 0;

    showQuestion();
}

function showQuestion() {

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const resultElement = document.getElementById("quizResult");

    if (!questionElement || !optionsElement || !resultElement) {
        return;
    }

    resultElement.textContent = "";

    const current = quizQuestions[currentQuestion];

    questionElement.textContent =
        (currentQuestion + 1) + ". " + current.question;

    optionsElement.innerHTML = "";

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.textContent = option;
        button.className = "quiz-option";

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}

function checkAnswer(selectedAnswer) {

    const correctAnswer = quizQuestions[currentQuestion].answer;
    const resultElement = document.getElementById("quizResult");
    const optionsElement = document.getElementById("options");

    if (selectedAnswer === correctAnswer) {
        score++;
        resultElement.textContent = "Correct Answer!";
    } 
    else {
        resultElement.textContent =
            "Incorrect! Correct answer: " +
            quizQuestions[currentQuestion].options[correctAnswer];
    }

    optionsElement.querySelectorAll("button").forEach(button => {
        button.disabled = true;
    });

    setTimeout(() => {

        currentQuestion++;

        if (currentQuestion < quizQuestions.length) {
            showQuestion();
        } 
        else {
            showFinalScore();
        }

    }, 1200);
}

function showFinalScore() {

    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const resultElement = document.getElementById("quizResult");

    questionElement.textContent = "Quiz Completed!";

    optionsElement.innerHTML = "";

    resultElement.textContent =
        "Your Score: " + score + " / " + quizQuestions.length;

    const restartButton = document.createElement("button");

    restartButton.textContent = "Try Again";
    restartButton.className = "primary-btn";

    restartButton.addEventListener("click", startQuiz);

    optionsElement.appendChild(restartButton);
}


// PAGE LOAD MESSAGE

document.addEventListener("DOMContentLoaded", function () {
    console.log("CyberShield Website Loaded Successfully!");
});

function showPasswordStrength() {
    const password = document.getElementById("passwordInput").value;
    const result = document.getElementById("passwordResult");

    result.textContent = checkPasswordStrength(password);
}

// CONTACT FORM VALIDATION

