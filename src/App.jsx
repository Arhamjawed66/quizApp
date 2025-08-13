
import { useState } from "react";
import "./App.css";

function App() {
  const questions = [
    {
      questionText: "Who is the CEO of Tesla?",
      answerOptions: [
        { answerText: "Jeff Bezos", isCorrect: false },
        { answerText: "Bill Gates", isCorrect: false },
        { answerText: "Elon Musk", isCorrect: true },
        { answerText: "Mark Zuckerberg", isCorrect: false },
      ],
    },
    {
      questionText: "Which company developed the iPhone?",
      answerOptions: [
        { answerText: "Google", isCorrect: false },
        { answerText: "Apple", isCorrect: true },
        { answerText: "Samsung", isCorrect: false },
        { answerText: "Microsoft", isCorrect: false },
      ],
    },
    {
      questionText: "What is the capital of France?",
      answerOptions: [
        { answerText: "Berlin", isCorrect: false },
        { answerText: "Madrid", isCorrect: false },
        { answerText: "Paris", isCorrect: true },
        { answerText: "Rome", isCorrect: false },
      ],
    },
    {
      questionText: "Which planet is known as the Red Planet?",
      answerOptions: [
        { answerText: "Earth", isCorrect: false },
        { answerText: "Mars", isCorrect: true },
        { answerText: "Venus", isCorrect: false },
        { answerText: "Jupiter", isCorrect: false },
      ],
    },
    {
      questionText: "Who wrote 'Harry Potter'?",
      answerOptions: [
        { answerText: "J.K. Rowling", isCorrect: true },
        { answerText: "Stephen King", isCorrect: false },
        { answerText: "George R.R. Martin", isCorrect: false },
        { answerText: "Suzanne Collins", isCorrect: false },
      ],
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const handleAnswerOption = (index, isCorrect) => {
    setAnswered(true);
    setSelectedAnswer(index);
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setAnswered(false);
    setSelectedAnswer(null);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-5 rounded-lg shadow-md w-full max-w-lg">
        <div className="p-2 border text-center font-bold mb-2 text-xl">
          Quiz App
        </div>
        <div>
          <div>{questions[currentQuestion].questionText}</div>

          {questions[currentQuestion].answerOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerOption(index, option.isCorrect)}
              className={`block w-full p-2 mt-2 rounded border ${
                answered
                  ? option.isCorrect
                    ? "bg-green-300"
                    : selectedAnswer === index
                    ? "bg-red-200"
                    : ""
                  : ""
              }`}
              disabled={answered}
            >
              {option.answerText}
            </button>
          ))}

          <button
            onClick={nextQuestion}
            className={`${
              answered ? "bg-green-500" : "bg-green-200"
            } block w-full text-white p-2 mt-2 rounded-3xl`}
            disabled={!answered}
          >
            Next Question
          </button>

          <p className="text-center text-gray-400 text-sm mt-2">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;

