import { useState, useEffect } from "react";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import Confetti from "react-confetti";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const questionBank = {
  easy: [
    {
      type: "bar",
      question: "Which product had the highest sales?",
      data: {
        labels: ["Product A", "Product B", "Product C"],
        datasets: [
          {
            label: "Sales",
            data: [10, 20, 15],
            backgroundColor: [
              "rgba(255, 99, 132, 0.6)",
              "rgba(54, 162, 235, 0.6)",
              "rgba(255, 206, 86, 0.6)",
            ],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Product B",
      options: ["Product A", "Product B", "Product C"],
    },
    {
      type: "bar",
      question: "Which fruit was chosen most?",
      data: {
        labels: ["Apple", "Banana", "Orange"],
        datasets: [
          {
            label: "Votes",
            data: [5, 8, 6],
            backgroundColor: [
              "rgba(255, 159, 64, 0.6)",
              "rgba(153, 102, 255, 0.6)",
              "rgba(75, 192, 192, 0.6)",
            ],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Banana",
      options: ["Apple", "Banana", "Orange"],
    },
    {
      type: "pie",
      question: "Which colour was most preferred?",
      data: {
        labels: ["Red", "Blue", "Green"],
        datasets: [
          {
            data: [12, 20, 8],
            backgroundColor: [
              "rgba(255, 99, 132, 0.6)",
              "rgba(54, 162, 235, 0.6)",
              "rgba(75, 192, 192, 0.6)",
            ],
          },
        ],
      },
      correctAnswer: "Blue",
      options: ["Red", "Blue", "Green"],
    },
    {
      type: "pie",
      question: "Which pet is least liked?",
      data: {
        labels: ["Dog", "Cat", "Hamster"],
        datasets: [
          {
            data: [18, 15, 5],
            backgroundColor: [
              "rgba(255, 206, 86, 0.6)",
              "rgba(153, 102, 255, 0.6)",
              "rgba(255, 159, 64, 0.6)",
            ],
          },
        ],
      },
      correctAnswer: "Hamster",
      options: ["Dog", "Cat", "Hamster"],
    },
  ],
  medium: [
    {
      type: "bar",
      question: "Which car brand sold the most units?",
      data: {
        labels: ["Toyota", "Ford", "BMW", "Tesla"],
        datasets: [
          {
            label: "Units Sold",
            data: [18, 22, 14, 19],
            backgroundColor: ["#4bc0c0", "#ff9f40", "#9966ff", "#ff6384"],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Ford",
      options: ["Toyota", "Ford", "BMW", "Tesla"],
    },
    {
      type: "bar",
      question: "Which month had the lowest sales?",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr"],
        datasets: [
          {
            label: "Sales",
            data: [25, 18, 22, 27],
            backgroundColor: ["#36a2eb", "#ffcd56", "#4bc0c0", "#ff6384"],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Feb",
      options: ["Jan", "Feb", "Mar", "Apr"],
    },
    {
      type: "pie",
      question: "Which app was used the most?",
      data: {
        labels: ["YouTube", "Zoom", "WhatsApp", "Instagram"],
        datasets: [
          {
            data: [25, 15, 20, 10],
            backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56", "#4bc0c0"],
          },
        ],
      },
      correctAnswer: "YouTube",
      options: ["YouTube", "Zoom", "WhatsApp", "Instagram"],
    },
    {
      type: "pie",
      question: "Which language had the fewest learners?",
      data: {
        labels: ["French", "Spanish", "German", "Italian"],
        datasets: [
          {
            data: [30, 25, 20, 15],
            backgroundColor: ["#9966ff", "#ff9f40", "#4bc0c0", "#ff6384"],
          },
        ],
      },
      correctAnswer: "Italian",
      options: ["French", "Spanish", "German", "Italian"],
    },
  ],
  hard: [
    {
      type: "bar",
      question: "Which department had the second highest budget?",
      data: {
        labels: ["HR", "IT", "Marketing", "Finance", "Sales"],
        datasets: [
          {
            label: "Budget ($K)",
            data: [40, 70, 60, 90, 80],
            backgroundColor: [
              "#ff6384",
              "#36a2eb",
              "#ffcd56",
              "#4bc0c0",
              "#9966ff",
            ],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Sales",
      options: ["HR", "IT", "Marketing", "Finance", "Sales"],
    },
    {
      type: "bar",
      question: "Who has the least books read?",
      data: {
        labels: ["Alice", "Bob", "Charlie", "Diana", "Eva"],
        datasets: [
          {
            label: "Books Read",
            data: [15, 12, 20, 8, 18],
            backgroundColor: [
              "#4bc0c0",
              "#ffcd56",
              "#ff6384",
              "#36a2eb",
              "#9966ff",
            ],
            borderRadius: 6,
          },
        ],
      },
      correctAnswer: "Diana",
      options: ["Alice", "Bob", "Charlie", "Diana", "Eva"],
    },
    {
      type: "pie",
      question: "Which item takes the largest part of the budget?",
      data: {
        labels: ["Salaries", "Utilities", "Marketing", "Research"],
        datasets: [
          {
            data: [45, 15, 25, 15],
            backgroundColor: ["#ff6384", "#36a2eb", "#ffcd56", "#9966ff"],
          },
        ],
      },
      correctAnswer: "Salaries",
      options: ["Salaries", "Utilities", "Marketing", "Research"],
    },
    {
      type: "pie",
      question: "Which transport mode was used the least?",
      data: {
        labels: ["Car", "Bus", "Bike", "Train"],
        datasets: [
          {
            data: [40, 30, 10, 20],
            backgroundColor: ["#ffcd56", "#4bc0c0", "#9966ff", "#ff6384"],
          },
        ],
      },
      correctAnswer: "Bike",
      options: ["Car", "Bus", "Bike", "Train"],
    },
  ],
};

const GraphPuzzle = ({ onExit, coinCount, setCoinCount }) => {
  const [difficulty, setDifficulty] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const startGame = (level) => {
    setDifficulty(level);
    setQuestions(questionBank[level]);
    setCurrentQuestion(0);
    setScore(0);
    setFeedback("");
    setGameCompleted(false);
    setShowInstructions(false);
    setShowHint(false);
    setPreviousQuestions([]);
  };

  const handleAnswer = (selectedAnswer) => {
    const q = questions[currentQuestion];
    if (selectedAnswer === q.correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct! +5 coins");
      setCoinCount((prev) => prev + 5);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
      setPreviousQuestions([
        ...previousQuestions,
        {
          question: q.question,
          answer: q.correctAnswer,
        },
      ]);
      setTimeout(() => nextQuestion(), 1500);
    } else {
      setFeedback(`❌ Incorrect! Correct answer: ${q.correctAnswer}`);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion((prev) => prev + 1);
      setFeedback("");
      setShowHint(false);
    } else {
      setGameCompleted(true);
      setCoinCount((prev) => prev + 20); // Reward for completing level
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const renderOptions = () => {
    return questions[currentQuestion].options.map((option, index) => (
      <button
        key={index}
        onClick={() => handleAnswer(option)}
        className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-md m-1 text-sm font-semibold transition"
      >
        {option}
      </button>
    ));
  };

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-sky-100 to-blue-200 flex items-center justify-center p-4">
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-xl font-bold text-blue-800 mb-3">
            Graph Puzzle Guide
          </h1>

          <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-blue-800 mb-1">🎯 How To Play:</h2>
              <ol className="text-black list-decimal pl-4 space-y-1">
                <li>Choose a difficulty level (Easy, Medium, Hard)</li>
                <li>Look at the graph or chart carefully</li>
                <li>Answer the question by selecting an option</li>
                <li>Use hints if you need help</li>
                <li>Complete all questions to see your score</li>
              </ol>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-green-800 mb-1">
                🌟 Helpful Tips:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>For bar charts: Look for the tallest/shortest bar</li>
                <li>For pie charts: Look for the largest/smallest slice</li>
                <li>
                  Read the question carefully - it tells you what to look for
                </li>
                <li>Use the hint button if you're unsure</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-yellow-800 mb-1">🎁 Rewards:</h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>5 coins for each correct answer</li>
                <li>20 coins for completing a level</li>
                <li>More coins for harder difficulties</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-sm"
          >
            Start Playing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-sky-100 to-blue-200 flex flex-col items-center justify-center p-4">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={gameCompleted ? 300 : 100}
        />
      )}

      <button
        onClick={onExit}
        className="absolute top-3 left-3 bg-white p-1.5 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-7 h-7" />
      </button>

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      {!difficulty && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center w-full max-w-sm">
          <h2 className="text-xl font-bold text-blue-800 mb-4">
            📊 Graph Puzzle
          </h2>
          <p className="text-black text-m mb-4">Choose your level:</p>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => startGame("easy")}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-sm"
            >
              Easy
            </button>
            <button
              onClick={() => startGame("medium")}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-bold text-sm"
            >
              Medium
            </button>
            <button
              onClick={() => startGame("hard")}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-bold text-sm"
            >
              Hard
            </button>
          </div>
        </div>
      )}

      {difficulty && !gameCompleted && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-blue-800">
              Question {currentQuestion + 1}/{questions.length}
            </h2>
            <span className="text-black text-s bg-gray-100 px-2 py-1 rounded">
              Score: {score}
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{
                width: `${(currentQuestion / questions.length) * 100}%`,
              }}
            ></div>
          </div>

          <div className="flex justify-between items-center mb-2">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-black text-s text-blue-800">
                {questions[currentQuestion].hint}
              </p>
            </div>
          )}

          <h3 className="text-black text-md mb-3 font-semibold">
            {questions[currentQuestion].question}
          </h3>

          <div className="mb-4" style={{ height: "200px" }}>
            {questions[currentQuestion].type === "bar" ? (
              <Bar
                data={questions[currentQuestion].data}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { display: false } },
                  scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
                }}
              />
            ) : (
              <Pie
                data={questions[currentQuestion].data}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: { legend: { position: "bottom" } },
                }}
              />
            )}
          </div>

          <div className="flex flex-wrap justify-center mb-3">
            {renderOptions()}
          </div>

          {feedback && (
            <p
              className={`mt-2 text-xs font-bold text-center ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}

          {previousQuestions.length > 0 && (
            <div className="mt-3 border-t pt-2">
              <h3 className="text-xs font-bold mb-1">Previous Questions:</h3>
              <ul className="text-xs space-y-1">
                {previousQuestions.map((q, i) => (
                  <li key={i} className="flex justify-between">
                    <span className="truncate flex-1">{q.question}</span>
                    <span className="ml-2 font-bold">{q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {gameCompleted && (
        <div className="bg-white p-4 rounded-lg shadow-lg text-center w-full max-w-sm">
          <h1 className="text-xl font-bold text-green-600 mb-2">
            🎉 Well done!
          </h1>
          <p className="text-black text-sm mb-1">
            You scored <span className="font-bold">{score}</span> out of{" "}
            <span className="font-bold">{questions.length}</span>
          </p>
          <p className="text-black text-sm mb-3 font-bold">+20 coins earned!</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                setDifficulty(null);
                setShowInstructions(true);
              }}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-bold text-sm"
            >
              Play Again
            </button>
            <button
              onClick={onExit}
              className="w-full py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md font-bold text-sm"
            >
              Exit to Menu
            </button>
          </div>
        </div>
      )}

      {/* Help Button */}
      {!showInstructions && (
        <button
          onClick={() => {
            setShowInstructions(true);
          }}
          className="absolute bottom-4 right-4 bg-yellow-400 hover:bg-yellow-500 text-white p-3 rounded-full shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500"
          aria-label="Show instructions"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default GraphPuzzle;
