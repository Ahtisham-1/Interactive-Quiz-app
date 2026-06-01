//Header variables
const quizHeader = document.getElementById("quizHeader");
const currentQuestionSpan = document.getElementById("currentQuestionSpan");
const totalQuestionSpan = document.getElementById("totalQuestionSpan");
const score = document.getElementById("score");

// Main container Variables
const quizContainer = document.getElementById("quizContainer");
const quizCurrentQuestion = document.getElementById("quizCurrentQuestion");
const quizCurrentOptions = document.getElementById("quizCurrentOptions");
const nextButton = document.getElementById("nextButton");
const totalPercentage = document.getElementById("totalPercentage");
const totalScoreDisplay = document.getElementById("totalScoreDisplay");
const finalMessage = document.getElementById("finalMessage");
const startAgain = document.getElementById("startAgain");
const timerDisplay = document.getElementById("timerDisplay");

let currentQuestionIndex = 0;
let totalScore = 0;
let timeLeft = 15;
let timer;

const quizQuestions = [
  {
    question:
      "Which array method safely checks if at least one user in a list matches a premium status condition?",
    options: ["users.every", "users.some", "users.find", "users.filter"],
    answer: "users.some",
  },
  {
    question:
      "How do you merge two user arrays into a brand new array without mutating the original source arrays?",
    options: [
      "newUsers = [...arr1, ...arr2]",
      "newUsers = arr1.push(arr2)",
      "newUsers = Object.assign(arr1, arr2)",
      "newUsers = arr1.join(arr2)",
    ],
    answer: "newUsers = [...arr1, ...arr2]",
  },
  {
    question:
      "Which method calculates the total price sum of all active items inside a shopping cart array?",
    options: ["cart.map", "cart.forEach", "cart.reduce", "cart.filter"],
    answer: "cart.reduce",
  },
  {
    question:
      "How do you deeply remove an item at index 3 from a state array while keeping the original data immutable?",
    options: [
      "items.splice(3, 1)",
      "items.filter((_, i) => i !== 3)",
      "delete items",
      "items.pop()",
    ],
    answer: "items.filter((_, i) => i !== 3)",
  },
  {
    question:
      "Which approach creates a unique array of user categories from an array containing duplicate values?",
    options: [
      "new Set(categories)",
      "categories.filter()",
      "categories.distinct()",
      "Object.keys(categories)",
    ],
    answer: "new Set(categories)",
  },
  {
    question:
      "How do you convert an object's values into a direct loopable array for rendering?",
    options: [
      "Object.toArray(user)",
      "Object.values(user)",
      "Object.keys(user)",
      "user.entries()",
    ],
    answer: "Object.values(user)",
  },
  {
    question:
      "Which clean syntax safely updates a nested profile configuration state without mutating the original object?",
    options: [
      "Object.assign(state, {theme: 'dark'})",
      "{ ...state, theme: 'dark' }",
      "state.theme = 'dark'",
      "JSON.stringify(state)",
    ],
    answer: "{ ...state, theme: 'dark' }",
  },
  {
    question:
      "How do you verify if a plain object has no key-value pairs stored inside it?",
    options: [
      "Object.keys(obj).length === 0",
      "obj === {}",
      "obj.length === 0",
      "typeof obj === 'undefined'",
    ],
    answer: "Object.keys(obj).length === 0",
  },
  {
    question:
      "Which native global method turns a valid JSON data string back into a standard JavaScript object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "Object.fromJSON()",
      "JSON.toObject()",
    ],
    answer: "JSON.parse()",
  },
  {
    question:
      "How do you break out of a .forEach loop prematurely if an error condition is encountered?",
    options: ["break", "return false", "throw new Error()", "continue"],
    answer: "throw new Error()",
  },
];

nextButton.addEventListener("click", function () {
  quizCurrentOptions.textContent = "";
  quizCurrentQuestion.textContent = "";
  currentQuestionIndex++;
  loadQuizQuestions();
});

let maxScore = quizQuestions.length * 10;

function loadQuizQuestions() {
  clearInterval(timer);
  timeLeft = 10;
  timerDisplay.textContent = timeLeft;

  if (currentQuestionIndex >= quizQuestions.length) {
    totalScoreDisplay.textContent = `Your total score is ${totalScore}`;
    const percentage = ((totalScore / maxScore) * 100).toFixed(2);
    totalPercentage.textContent = `Your Total Percentage is ${percentage}%`;
    timerDisplay.style.display = "none";

    if (percentage >= 50) {
      finalMessage.textContent = "Great job";
    } else if (percentage < 50) {
      finalMessage.textContent = "Bad job";
    }

    startAgain.style.display = "block";
    nextButton.style.display = "None";
  } else {
    timer = setInterval(function () {
      timeLeft--;
      timerDisplay.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        for (let i = 0; i < quizCurrentOptions.children.length; i++) {
          quizCurrentOptions.children[i].disabled = true;
          if (
            quizCurrentOptions.children[i].textContent ===
            quizQuestions[currentQuestionIndex].answer
          ) {
            quizCurrentOptions.children[i].classList.add("correct");
          }
        }
      }
    }, 1000);

    let currentQuestion = quizQuestions[currentQuestionIndex];
    quizCurrentQuestion.textContent = currentQuestion.question;

    currentQuestion.options.forEach((opt) => {
      let currentOption = document.createElement("button");
      currentOption.textContent = opt;
      quizCurrentOptions.appendChild(currentOption);

      currentOption.addEventListener("click", function () {
        clearInterval(timer);
        for (let i = 0; i < quizCurrentOptions.children.length; i++) {
          quizCurrentOptions.children[i].disabled = true;
        }
        if (opt === currentQuestion.answer) {
          totalScore += 10;
          currentOption.classList.add("correct");
        } else {
          currentOption.classList.add("wrong");
          for (let i = 0; i < quizCurrentOptions.children.length; i++) {
            if (
              quizCurrentOptions.children[i].textContent ===
              currentQuestion.answer
            ) {
              quizCurrentOptions.children[i].classList.add("correct");
            }
          }
        }
      });
    });

    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    totalQuestionSpan.textContent = quizQuestions.length;
    startAgain.style.display = "none";
  }
}

loadQuizQuestions();

startAgain.addEventListener("click", function () {
  currentQuestionIndex = 0;
  totalScore = 0;
  finalMessage.textContent = "";
  totalScoreDisplay.textContent = "";
  totalPercentage.textContent = "";
  nextButton.style.display = "block";
  timerDisplay.style.display = "block";
  loadQuizQuestions();
});
