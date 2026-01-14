import { useState, useEffect, useCallback } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const MultiplicationGame = ({ onExit, coinCount, setCoinCount }) => {
  // Game configuration
  const tables = Array.from({ length: 9 }, (_, i) => i + 2); // 2–20
  const maxMultiplier = 10; // 1–10 only

  // Game state
  const [gameMode, setGameMode] = useState(null); // 'practice' or 'battle'
  const [currentTable, setCurrentTable] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [question, setQuestion] = useState(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [correctSound, setCorrectSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [countdownSound, setCountdownSound] = useState(null);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Initialize sounds and window size
  useEffect(() => {
    const correct = new Howl({ src: ["/sounds/correct.mp3"], volume: 0.6 });
    const wrong = new Howl({ src: ["/sounds/wrong.mp3"], volume: 0.6 });
    const countdown = new Howl({ src: ["/sounds/countdown.mp3"], volume: 0.4 });

    setCorrectSound(correct);
    setWrongSound(wrong);
    setCountdownSound(countdown);

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      correct.unload();
      wrong.unload();
      countdown.unload();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const playCountdown = useCallback(() => {
    countdownSound?.play();
  }, [countdownSound]);

  useEffect(() => {
    let timer;
    if (gameMode === "battle" && timeLeft > 0 && !gameComplete) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 5 && prev > 0) playCountdown();
          return prev - 1;
        });
      }, 1000);
    } else if (timeLeft === 0) {
      setGameComplete(true);
    }
    return () => clearInterval(timer);
  }, [gameMode, timeLeft, gameComplete, playCountdown]);

  // Generate new question
  const generateQuestion = (gameMode, currentTable = null) => {
    const table =
      gameMode === "practice"
        ? currentTable
        : tables[Math.floor(Math.random() * tables.length)];
    const multiplier = Math.floor(Math.random() * maxMultiplier) + 1;
    setQuestion({ table, multiplier, answer: table * multiplier });
    setAnswer("");
    setFeedback("");
    setIsCorrect(null);
  };

  // Start game
  const startGame = (mode, table = null) => {
    setGameMode(mode);
    setCurrentTable(table);
    setScore(0);
    setQuestionsAnswered(0);
    setGameComplete(false);
    setTimeLeft(30);
    setShowInstructions(false);
    generateQuestion(mode, table);
  };

  // Check answer
  const checkAnswer = () => {
    const userAnswer = parseInt(answer);
    if (isNaN(userAnswer)) return;

    const correct = userAnswer === question.answer;

    if (correct) {
      correctSound?.play();
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct! +5 coins");
      setCoinCount((prev) => prev + 5);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    } else {
      wrongSound?.play();
      setFeedback(
        `❌ Incorrect! ${question.table} × ${question.multiplier} = ${question.answer}`
      );
    }

    setIsCorrect(correct);
    setQuestionsAnswered((prev) => prev + 1);

    // Update high score
    if (correct && score + 1 > highScore) {
      setHighScore(score + 1);
    }

    // Move to next question or end game
    setTimeout(() => {
      if (gameMode === "battle" && timeLeft > 0) {
        generateQuestion();
      } else if (gameMode === "practice") {
        generateQuestion();
      }
    }, 1500);
  };

  // Handle key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      checkAnswer();
    }
  };

  // Reset game
  const resetGame = () => {
    setGameMode(null);
    setCurrentTable(null);
    setShowInstructions(true);
  };

  // Instruction screen
  if (showInstructions) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-blue-300 flex items-center justify-center p-4 relative">
        <div className="bg-white p-6 rounded-xl shadow-lg text-center max-w-lg w-full">
          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-xl font-bold text-purple-800 mb-4">
            Welcome to Multiplication Masters!
          </h1>
          <div className="text-left mb-6 space-y-3 text-base">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-lg mb-1 text-blue-800">
                🎯 How To Play:
              </h2>
              <ol className="text-black list-decimal pl-4 space-y-1 text-sm">
                <li>
                  Choose <span className="font-bold">Practice Mode</span> to
                  focus on one times table
                </li>
                <li>
                  Or choose <span className="font-bold">Battle Mode</span> for a
                  timed challenge with mixed questions
                </li>
                <li>Type your answer in the box and press Submit or Enter</li>
                <li>You'll get immediate feedback with sounds and colors</li>
                <li>
                  In Battle Mode, answer as many as you can in 30 seconds!
                </li>
              </ol>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-lg mb-1 text-green-800">
                🌟 Helpful Tips:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1 text-sm">
                <li>It's okay to take your time - go at your own pace</li>
                <li>Use the number keys on your keyboard for faster answers</li>
                <li>
                  Green means correct, red means incorrect - the game will show
                  you the right answer
                </li>
                <li>
                  You can skip questions in Practice Mode if they're too hard
                </li>
                <li>Practice Mode shows your progress with a purple bar</li>
              </ul>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-lg mb-1 text-yellow-800">
                🔊 Sound Information:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1 text-sm">
                <li>A happy sound plays when you get it right</li>
                <li>A different sound plays when you make a mistake</li>
                <li>
                  In Battle Mode, you'll hear a countdown when time is almost up
                </li>
                <li>
                  You can turn off sounds in your device settings if needed
                </li>
              </ul>
            </div>
          </div>
          <button
            onClick={() => setShowInstructions(false)}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-lg font-bold"
          >
            I Understand - Let's Play!
          </button>
        </div>
      </div>
    );
  }

  // Mode selection screen
  if (!gameMode) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-blue-300 flex items-center justify-center relative">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={200}
          />
        )}

        {/* Back button */}
        <button
          onClick={onExit}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
        >
          <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
        </button>

        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <h1 className="text-3xl font-bold text-purple-800 mb-6">
            Multiplication Masters
          </h1>
          <p className="text-xl mb-4 text-black">Select a game mode:</p>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-2 text-black">
              Practice Mode
            </h2>
            <p className="text-sm text-gray-600 mb-2">
              Learn one times table at your own pace
            </p>
            <div className="max-h-50 overflow-y-auto mb-4 pr-2">
              <div className="grid grid-cols-3 gap-3">
                {tables.map((table) => (
                  <button
                    key={table}
                    onClick={() => startGame("practice", table)}
                    className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold"
                  >
                    {table} Times Table
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-black">
              Battle Mode
            </h2>
            <button
              onClick={() => startGame("battle")}
              className="px-6 py-4 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xl font-bold w-full"
            >
              ⚔️ Time Challenge
            </button>
            <p className="mt-2 text-sm text-gray-600">
              30-second speed test mixing all tables
            </p>
          </div>

          {highScore > 0 && (
            <div className="mt-6 p-3 bg-yellow-100 rounded-lg">
              <p className="font-bold">🏆 High Score: {highScore}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Game complete screen
  if (gameComplete) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-blue-300 flex items-center justify-center relative">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full relative z-10">
          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-3xl font-bold text-purple-800 mb-4">
            {gameMode === "battle" ? "Time's Up!" : "Practice Complete!"}
          </h1>
          <p className="text-xl mb-6">
            You answered {questionsAnswered} questions
          </p>
          <p className="text-2xl font-bold mb-6">
            Final Score: {score}{" "}
            {gameMode === "battle" && `(High Score: ${highScore})`}
          </p>

          {gameMode === "battle" && score > 0 && (
            <div className="mb-6">
              <p className="text-lg">
                {score >= 20
                  ? "🌟 Multiplication Master!"
                  : score >= 15
                  ? "👍 Great Job!"
                  : "Keep Practicing!"}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                startGame(gameMode, currentTable);
                setCoinCount(
                  (prev) => prev + (gameMode === "battle" ? 20 : 10)
                ); // Reward for restarting
              }}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-bold"
            >
              🔁 Play Again
            </button>
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold"
            >
              Change Mode
            </button>
            <button
              onClick={() => setShowInstructions(true)}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold"
            >
              View Instructions
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main game screen
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-blue-300 flex flex-col items-center justify-center p-6 relative">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={100}
        />
      )}

      <button
        onClick={resetGame}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
      </button>

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        {/* Game header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-purple-800 ">
            {gameMode === "practice"
              ? `${currentTable} Times Table`
              : "⚔️ Battle Mode"}
          </h1>
          <div className="text-lg font-semibold text-black">
            Score: {score}
            {gameMode === "battle" && ` | Time: ${timeLeft}s`}
          </div>
        </div>

        {/* Question area */}
        <div className="bg-purple-50 rounded-lg p-8 mb-6 text-center">
          {question && (
            <>
              <div className="text-5xl font-bold mb-6 text-black">
                {question.table} × {question.multiplier} = ?
              </div>
              <input
                type="number"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyPress={handleKeyPress}
                autoFocus
                className="w-full p-4 text-3xl border-2 border-purple-300 rounded-lg text-center focus:outline-none focus:border-purple-500"
                disabled={isCorrect !== null}
                aria-label={`What is ${question.table} times ${question.multiplier}?`}
              />
            </>
          )}
        </div>

        {/* Feedback */}
        {feedback && (
          <div
            className={`p-4 rounded-lg mb-6 text-center ${
              isCorrect
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {feedback}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={checkAnswer}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
            disabled={!answer || isCorrect !== null}
          >
            Submit (Enter)
          </button>
          {gameMode === "practice" && (
            <button
              onClick={generateQuestion}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold"
            >
              Skip
            </button>
          )}
        </div>

        {/* Progress indicator for practice mode */}
        {gameMode === "practice" && (
          <div className="mt-6">
            <p className="text-sm text-gray-600 mb-1">
              Progress: {questionsAnswered % 12}/12 questions
            </p>
            <div className="bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-500 h-2 rounded-full"
                style={{ width: `${(questionsAnswered % 12) * 8.33}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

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

export default MultiplicationGame;
