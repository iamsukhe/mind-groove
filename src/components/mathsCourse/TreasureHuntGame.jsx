import { useState, useEffect } from "react";
import Confetti from "react-confetti";

const wordProblems = [
  {
    region: "Beach",
    question:
      "You found 3 treasure maps. Each map has 5 clues. You solve 8 clues. How many are left?",
    steps: ["3 × 5 = 15", "15 - 8 = 7"],
    answer: 7,
    clue: "Golden Key",
    hint: "First multiply the number of maps by clues per map, then subtract the solved clues.",
  },
  {
    region: "Jungle",
    question:
      "You packed 4 chests with 6 gold coins each. You lost 5 coins. How many do you still have?",
    steps: ["4 × 6 = 24", "24 - 5 = 19"],
    answer: 19,
    clue: "Treasure Map",
    hint: "Calculate total coins by multiplying chests by coins, then subtract the lost coins.",
  },
  {
    region: "Cave",
    question:
      "You found 5 bags. Each has 3 gems. You gave 4 gems to a pirate. How many gems remain?",
    steps: ["5 × 3 = 15", "15 - 4 = 11"],
    answer: 11,
    clue: "Silver Compass",
    hint: "Multiply bags by gems per bag, then subtract the gems you gave away.",
  },
];

const finalPuzzle = {
  question: "Combine the numbers from each region's answer. What is the total?",
  compute: (answers) => answers.reduce((a, b) => a + b, 0),
  answer: 7 + 19 + 11,
  reward: "Legendary Treasure Chest!",
  hint: "Add up all the answers you've collected from Beach, Jungle, and Cave.",
};

const TreasureHuntGame = ({ onExit, coinCount, setCoinCount }) => {
  const [step, setStep] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [clues, setClues] = useState([]);
  const [showFinalPuzzle, setShowFinalPuzzle] = useState(false);
  const [finalAnswer, setFinalAnswer] = useState("");
  const [gameComplete, setGameComplete] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const currentProblem = wordProblems[step];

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

  const handleSubmit = () => {
    const numericAnswer = parseInt(userAnswer);
    if (numericAnswer === currentProblem.answer) {
      setFeedback("✅ Correct! Clue collected: " + currentProblem.clue);
      setClues([...clues, currentProblem.answer]);
      setPreviousQuestions([
        ...previousQuestions,
        {
          question: currentProblem.question,
          answer: currentProblem.answer,
        },
      ]);
      setCoinCount((prev) => prev + 10); // Reward for solving a problem
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);

      setTimeout(() => {
        setUserAnswer("");
        setFeedback("");
        setShowHint(false);
        if (step + 1 < wordProblems.length) {
          setStep(step + 1);
        } else {
          setShowFinalPuzzle(true);
        }
      }, 2000);
    } else {
      setFeedback("❌ Try again!");
    }
  };

  const handleFinalSubmit = () => {
    const numericAnswer = parseInt(finalAnswer);
    if (numericAnswer === finalPuzzle.answer) {
      setFeedback("🎉 You found the " + finalPuzzle.reward);
      setGameComplete(true);
      setCoinCount((prev) => prev + 50); // Large reward for completing the game
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      setFeedback("❌ Incorrect. Use your clues carefully!");
    }
  };

  const resetGame = () => {
    setStep(0);
    setUserAnswer("");
    setFeedback("");
    setClues([]);
    setShowFinalPuzzle(false);
    setFinalAnswer("");
    setGameComplete(false);
    setShowHint(false);
    setPreviousQuestions([]);
  };

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center p-4">
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-xl font-bold text-orange-700 mb-3">
            Welcome to Treasure Hunt Math!
          </h1>

          <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-blue-800 mb-1">🎯 How To Play:</h2>
              <ol className="text-black list-decimal pl-4 space-y-1">
                <li>Solve math problems from different regions</li>
                <li>Each correct answer gives you a clue</li>
                <li>Collect all clues to unlock the final puzzle</li>
                <li>Combine your clues to find the treasure!</li>
              </ol>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-green-800 mb-1">
                🌟 Helpful Tips:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Read each problem carefully</li>
                <li>Break it into smaller steps if needed</li>
                <li>Use the hint button if you're stuck</li>
                <li>Write down your answers if it helps</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-yellow-800 mb-1">🎁 Rewards:</h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>10 coins for each correct answer</li>
                <li>50 coins for solving the final puzzle</li>
                <li>Collect all coins to unlock special treasures!</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-bold text-sm"
          >
            Let's Start Hunting!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex flex-col items-center justify-center p-4">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={showFinalPuzzle ? 300 : 100}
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

      {!showFinalPuzzle && !gameComplete && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-lg font-bold text-orange-700">
              {currentProblem.region}
            </h1>
            <div className="flex items-center">
              <span className="text-black text-sm bg-gray-100 px-2 py-1 rounded">
                Question {step + 1}/{wordProblems.length}
              </span>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: `${(step / wordProblems.length) * 100}%` }}
            ></div>
          </div>

          <p className="text-black text-sm mb-3">{currentProblem.question}</p>

          <div className="flex space-x-2 mb-3">
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Your answer"
              className="flex-1 p-2 rounded-md border text-sm"
            />
            <button
              onClick={() => setShowHint(!showHint)}
              className="px-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md font-bold text-sm"
            >
              Hint
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-xs text-blue-800">{currentProblem.hint}</p>
            </div>
          )}

          <button
            onClick={handleSubmit}
            className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-md font-bold text-sm"
          >
            Submit
          </button>

          {feedback && (
            <p
              className={`mt-2 text-sm font-bold ${
                feedback.includes("✅") ? "text-green-600" : "text-red-600"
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
                    <span className="ml-2 font-bold">= {q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {showFinalPuzzle && !gameComplete && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h2 className="text-lg font-bold mb-2 text-purple-700">
            Final Puzzle
          </h2>
          <p className="text-xs mb-1">
            Your clues: <strong>{clues.join(", ")}</strong>
          </p>
          <p className="text-sm mb-3">{finalPuzzle.question}</p>

          <div className="flex space-x-2 mb-3">
            <input
              type="number"
              value={finalAnswer}
              onChange={(e) => setFinalAnswer(e.target.value)}
              placeholder="Your answer"
              className="flex-1 p-2 rounded-md border text-sm"
            />
            <button
              onClick={() => setShowHint(!showHint)}
              className="px-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md font-bold text-sm"
            >
              Hint
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-xs text-blue-800">{finalPuzzle.hint}</p>
            </div>
          )}

          <button
            onClick={handleFinalSubmit}
            className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-md font-bold text-sm"
          >
            Unlock Treasure
          </button>

          {feedback && (
            <p
              className={`mt-2 text-sm font-bold ${
                feedback.includes("🎉") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}
        </div>
      )}

      {gameComplete && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h1 className="text-xl font-bold mb-2 text-green-700">🎉 You Won!</h1>
          <p className="text-sm mb-3">Found: {finalPuzzle.reward}</p>
          <p className="text-sm mb-3 font-bold">+50 coins earned!</p>
          <button
            onClick={() => {
              resetGame();
              setShowInstructions(true);
            }}
            className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-bold text-sm"
          >
            Play Again
          </button>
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

export default TreasureHuntGame;
