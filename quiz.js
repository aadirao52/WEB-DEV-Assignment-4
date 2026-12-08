// Quiz Game - runs in the browser console
// Paste this whole file into the console and press Enter.

const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which language is used to style web pages?", answer: "css" },
  { question: "What is 12 x 8?", answer: "96" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does JS stand for?", answer: "javascript" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(`Q${i + 1}/${quizQuestions.length}: ${quizQuestions[i].question}`);

    // prompt() returns null if the user presses Cancel
    const userAnswer = (userInput || "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! 🎉");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz finished! Your score: ${score} out of ${quizQuestions.length}`);
  console.log(`Final score: ${score}/${quizQuestions.length}`);
}

runQuiz();
