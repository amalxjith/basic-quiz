const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const questionCount = document.getElementById("question-count");
const timerDisplay = document.getElementById("timer");

const optionsContainer = document.getElementById("options-container");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");

const questions = [
  {
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Lion", "Elephant", "Bear"],
    answer: "Lion",
  },
  {
    question: "How many days are there in a week?",
    options: ["5", "6", "7", "8"],
    answer: "7",
  },
  {
    question: "What is the color of the sky on a clear day?",
    options: ["Green", "Blue", "Red", "Yellow"],
    answer: "Blue",
  },
  {
    question: "Which planet do we live on?",
    options: ["Mars", "Venus", "Earth", "Jupiter"],
    answer: "Earth",
  },
  {
    question: "What is 5 + 3?",
    options: ["6", "7", "8", "9"],
    answer: "8",
  },
  {
    question: "Which animal gives us milk?",
    options: ["Cow", "Lion", "Fox", "Crocodile"],
    answer: "Cow",
  },
  {
    question: "Which fruit is yellow and long?",
    options: ["Apple", "Banana", "Grapes", "Orange"],
    answer: "Banana",
  },
  {
    question: "How many legs does a spider have?",
    options: ["4", "6", "8", "10"],
    answer: "8",
  },
  {
    question: "Which bird can talk like humans?",
    options: ["Crow", "Parrot", "Eagle", "Pigeon"],
    answer: "Parrot",
  },
  {
    question: "Which shape has three sides?",
    options: ["Square", "Circle", "Triangle", "Rectangle"],
    answer: "Triangle",
  },
];

let currentQuestionIndex = 0;
let score = 0;
let timer = 10;
let timerInterval;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  startScreen.hidden = true;
  quizScreen.hidden = false;
  resultScreen.hidden = true;

  showQuestion();
}

startBtn.addEventListener("click", startQuiz);

function showQuestion() {
    nextBtn.hidden = true;
  const currentQuestion = questions[currentQuestionIndex];

  questionCount.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

  questionText.textContent = currentQuestion.question;

  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach(function (option) {
    const button = document.createElement("button");

    button.textContent = option;
    button.classList.add("option-btn");

    button.addEventListener("click", function () {
      checkAnswer(button, option);
    });

    optionsContainer.appendChild(button);
  });
  startTimer();
}

function checkAnswer(selectedButton, selectedAnswer) {
  clearInterval(timerInterval);
  const currentQuestion = questions[currentQuestionIndex];
  const correctAnswer = currentQuestion.answer;

  const optionButtons = optionsContainer.querySelectorAll(".option-btn");

  optionButtons.forEach(function (button) {
    button.disabled = true;

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  if (selectedAnswer === correctAnswer) {
    score++;
  } else {
    selectedButton.classList.add("wrong");
  }

  nextBtn.hidden = false;
}

function nextQuestion() {
  clearInterval(timerInterval);

  currentQuestionIndex++;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

nextBtn.addEventListener("click", nextQuestion);

function showResult() {
  quizScreen.hidden = true;
  resultScreen.hidden = false;

  finalScore.textContent = score;

  if (score === 10) {
    resultMessage.textContent = "Excellent! You got all answers correct!";
  } else if (score >= 7) {
    resultMessage.textContent = "Great job! You did really well!";
  } else if (score >= 4) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else {
    resultMessage.textContent = "Keep practising! You can do better!";
  }
}

function restartQuiz() {
  clearInterval(timerInterval);

  currentQuestionIndex = 0;
  score = 0;
  timer = 10;

  resultScreen.hidden = true;
  quizScreen.hidden = true;
  startScreen.hidden = false;

  nextBtn.hidden = true;
}

restartBtn.addEventListener("click", restartQuiz);

function startTimer() {
  clearInterval(timerInterval);

  timer = 10;
  timerDisplay.textContent = timer;

  timerInterval = setInterval(function () {
    timer--;

    timerDisplay.textContent = timer;

    if (timer <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}

function handleTimeout() {
  clearInterval(timerInterval);

  const currentQuestion = questions[currentQuestionIndex];
  const correctAnswer = currentQuestion.answer;

  const optionButtons = optionsContainer.querySelectorAll(".option-btn");

  optionButtons.forEach(function (button) {
    button.disabled = true;

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  nextBtn.hidden = false;
}
