const questions = [
  {
    question: "2 + 2 = ?",
    answers: [
      { text: "3", correct: false },
      { text: "4", correct: true },
      { text: "5", correct: false },
      { text: "6", correct: false },
    ],
  },
  {
    question: "Capital of India?",
    answers: [
      { text: "Delhi", correct: true },
      { text: "Mumbai", correct: false },
      { text: "Chennai", correct: false },
      { text: "Kolkata", correct: false },
    ],
  },
  {
    question: "5 × 3 = ?",
    answers: [
      { text: "15", correct: true },
      { text: "10", correct: false },
      { text: "20", correct: false },
      { text: "8", correct: false },
    ],
  },
  {
    question: "HTML stands for?",
    answers: [
      { text: "Hyper Text Markup Language", correct: true },
      { text: "High Text Machine Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false },
      { text: "None of these", correct: false },
    ],
  },
  {
    question: "Which one is a JavaScript framework?",
    answers: [
      { text: "React", correct: true },
      { text: "Laravel", correct: false },
      { text: "Django", correct: false },
      { text: "Flask", correct: false },
    ],
  },
  {
    question: "10 / 2 = ?",
    answers: [
      { text: "2", correct: false },
      { text: "5", correct: true },
      { text: "10", correct: false },
      { text: "8", correct: false },
    ],
  },
  {
    question: "Which is NOT a programming language?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false },
      { text: "HTML", correct: true },
      { text: "C++", correct: false },
    ],
  },
  {
    question: "Which company created JavaScript?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "Netscape", correct: true },
      { text: "Google", correct: false },
      { text: "Apple", correct: false },
    ],
  },
];

let currentIndex = 0;
let score = 0;

const startScreen = document.getElementById("start");
const quizScreen = document.getElementById("quiz");
const resultScreen = document.getElementById("result");
const answersEl = document.getElementById("answers");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const startButton = document.getElementById("start-btn");
const resultButton = document.getElementById("result-btn");
const resultMessage = document.getElementById("result-message");
const homeButton = document.getElementById("home-btn");

startButton.addEventListener("click", function () {
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
});
resultButton.addEventListener("click", function () {
  quizScreen.classList.remove("active");
  startScreen.classList.add("active");
});
homeButton.addEventListener("click", function () {
  resetQuiz();
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});

function showQuestion() {
  const currentQstn = questions[currentIndex];
  document.getElementById("question-text").textContent = currentQstn.question;

  answersEl.innerHTML = "";

  const progressPercent = (currentIndex / questions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  currentQstn.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;

    button.onclick = function () {
      const allButtons = answersEl.querySelectorAll("button");
      allButtons.forEach((btn) => (btn.disabled = true));

      if (answer.correct) {
        button.classList.add("correct");
        score++;
        const percent = (score / questions.length) * 100;
        progressBar.style.width = percent + "%";
        progressText.textContent = Math.round(percent) + "%";
      } else {
        button.classList.add("wrong");

        allButtons.forEach((btn, index) => {
          if (currentQstn.answers[index].correct) {
            btn.classList.add("correct");
          }
        });
      }

      setTimeout(() => {
        currentIndex++;

        if (currentIndex < questions.length) {
          showQuestion();
        } else {
          showResult();
        }
      }, 1000);
    };

    answersEl.appendChild(button);
  });
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  document.getElementById("final-score").textContent = "Your Score: " + score;
  document.getElementById("progress-bar").style.width = "100%";

}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
}
