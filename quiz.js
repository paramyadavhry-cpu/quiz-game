const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language runs in the browser?", answer: "javascript" },
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which symbol is used for single-line comments in JavaScript?", answer: "//" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userInput = prompt("Question " + (i + 1) + ": " + quizQuestions[i].question);

    if (userInput === null) {
      userInput = "";
    }

    const userAnswer = userInput.toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer;

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! ✅");
    } else {
      alert("Wrong! ❌ The correct answer is: " + correctAnswer);
    }
  }

  alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();