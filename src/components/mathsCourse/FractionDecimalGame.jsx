import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const FractionDecimalGame = ({ onExit, coinCount, setCoinCount }) => {
  // Predefined questions with accurate conversions
  const questionSets = {
    easy: [
      { fraction: "1/2", decimal: "0.5", percentage: "50%" },
      { fraction: "1/4", decimal: "0.25", percentage: "25%" },
      { fraction: "3/4", decimal: "0.75", percentage: "75%" },
      { fraction: "1/5", decimal: "0.2", percentage: "20%" },
      { fraction: "2/5", decimal: "0.4", percentage: "40%" },
      { fraction: "3/5", decimal: "0.6", percentage: "60%" },
      { fraction: "4/5", decimal: "0.8", percentage: "80%" },
      { fraction: "1/3", decimal: "0.333", percentage: "33.3%" },
      { fraction: "2/3", decimal: "0.666", percentage: "66.6%" },
    ],
    medium: [
      { fraction: "1/8", decimal: "0.125", percentage: "12.5%" },
      { fraction: "3/8", decimal: "0.375", percentage: "37.5%" },
      { fraction: "5/8", decimal: "0.625", percentage: "62.5%" },
      { fraction: "7/8", decimal: "0.875", percentage: "87.5%" },
      { fraction: "1/10", decimal: "0.1", percentage: "10%" },
      { fraction: "3/10", decimal: "0.3", percentage: "30%" },
      { fraction: "7/10", decimal: "0.7", percentage: "70%" },
      { fraction: "9/10", decimal: "0.9", percentage: "90%" },
    ],
    hard: [
      { fraction: "1/6", decimal: "0.166", percentage: "16.6%" },
      { fraction: "5/6", decimal: "0.833", percentage: "83.3%" },
      { fraction: "1/7", decimal: "0.142", percentage: "14.2%" },
      { fraction: "2/7", decimal: "0.285", percentage: "28.5%" },
      { fraction: "3/7", decimal: "0.428", percentage: "42.8%" },
      { fraction: "4/7", decimal: "0.571", percentage: "57.1%" },
      { fraction: "5/7", decimal: "0.714", percentage: "71.4%" },
      { fraction: "6/7", decimal: "0.857", percentage: "85.7%" },
    ],
  };

  const difficultyLevels = {
    easy: {
      maxDenominator: 5,
      decimalPlaces: 3,
      questions: questionSets.easy.length,
      coinReward: 5,
    },
    medium: {
      maxDenominator: 10,
      decimalPlaces: 3,
      questions: questionSets.medium.length,
      coinReward: 10,
    },
    hard: {
      maxDenominator: 7,
      decimalPlaces: 3,
      questions: questionSets.hard.length,
      coinReward: 15,
    },
  };

  const [difficulty, setDifficulty] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctSound, setCorrectSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [usedQuestions, setUsedQuestions] = useState([]);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinRewardAmount, setCoinRewardAmount] = useState(0);

  // Initialize sounds
  useEffect(() => {
    const correct = new Howl({ src: ["/sounds/correct.mp3"], volume: 0.6 });
    const wrong = new Howl({ src: ["/sounds/wrong.mp3"], volume: 0.6 });
    setCorrectSound(correct);
    setWrongSound(wrong);
    return () => {
      correct.unload();
      wrong.unload();
    };
  }, []);

  // Timer logic
  useEffect(() => {
    let timer;
    if (difficulty && timeLeft > 0 && !gameComplete) {
      timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (timeLeft === 0) {
      setGameComplete(true);
    }
    return () => clearInterval(timer);
  }, [difficulty, timeLeft, gameComplete]);

  const getRandomIncorrectOption = (correctValue, type, difficulty) => {
    const allOptions = questionSets[difficulty]
      .flatMap((q) => [q.fraction, q.decimal, q.percentage])
      .filter((opt) => opt !== correctValue);

    if (allOptions.length === 0) {
      if (type === "fraction") {
        const num = Math.floor(Math.random() * 8) + 1;
        const den = Math.floor(Math.random() * 8) + 1;
        return `${num}/${den}`;
      } else if (type === "decimal") {
        return (Math.random() * 0.9 + 0.1).toFixed(3);
      } else {
        return `${Math.floor(Math.random() * 90) + 10}%`;
      }
    }

    return allOptions[Math.floor(Math.random() * allOptions.length)];
  };

  const generateQuestion = () => {
    if (!difficulty || !questionSets[difficulty]) return;

    const availableQuestions = questionSets[difficulty].filter(
      (_, index) => !usedQuestions.includes(index)
    );

    if (availableQuestions.length === 0) {
      setGameComplete(true);
      return;
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const question = availableQuestions[randomIndex];
    const questionIndex = questionSets[difficulty].indexOf(question);
    setUsedQuestions([...usedQuestions, questionIndex]);

    const representations = ["fraction", "decimal", "percentage"];
    const promptType = representations[Math.floor(Math.random() * 3)];
    const answerType = representations[Math.floor(Math.random() * 2)];
    const correctAnswer = question[answerType];

    const options = [
      correctAnswer,
      getRandomIncorrectOption(correctAnswer, answerType, difficulty),
      getRandomIncorrectOption(correctAnswer, answerType, difficulty),
    ].sort(() => Math.random() - 0.5);

    setCurrentQuestion({
      question,
      promptType,
      answerType,
      correctAnswer,
      options,
      promptValue: question[promptType],
    });

    setUserAnswer("");
    setFeedback("");
    setIsCorrect(null);
  };

  useEffect(() => {
    if (difficulty) {
      setUsedQuestions([]);
      generateQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [difficulty]);

  const checkAnswer = () => {
    if (!currentQuestion) return;

    const correct = userAnswer === currentQuestion.correctAnswer;

    if (correct) {
      correctSound?.play();
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
    } else {
      wrongSound?.play();
      setFeedback(
        `❌ Incorrect! The correct answer was ${currentQuestion.correctAnswer}`
      );
    }

    setIsCorrect(correct);
    setQuestionsAnswered((prev) => {
      const next = prev + 1;
      if (next < difficultyLevels[difficulty].questions) {
        setTimeout(() => generateQuestion(), 1500);
      } else {
        // Calculate coin reward based on performance
        const reward = Math.floor(
          ((score + (correct ? 1 : 0)) /
            difficultyLevels[difficulty].questions) *
            difficultyLevels[difficulty].coinReward
        );
        setCoinRewardAmount(reward);
        setCoinCount(coinCount + reward);
        setShowConfetti(true);
        setShowCoinReward(true);
        setTimeout(() => setGameComplete(true), 1500);
      }
      return next;
    });
  };

  const startGame = (diff) => {
    setDifficulty(diff);
    setScore(0);
    setQuestionsAnswered(0);
    setGameComplete(false);
    setTimeLeft(60);
    setCurrentQuestion(null);
    setUsedQuestions([]);
    setShowInstructions(false);
    setFeedback("");
    setIsCorrect(null);
    setUserAnswer("");
    setShowConfetti(false);
    setShowCoinReward(false);

    setTimeout(() => {
      setUsedQuestions([]);
      generateQuestion();
    }, 0);
  };

  const resetGame = () => {
    setDifficulty(null);
    setCurrentQuestion(null);
  };

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-blue-300 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h1 className="text-xl font-bold text-blue-800 mb-3">
            Welcome to Fraction & Decimal Match!
          </h1>

          <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-blue-800 mb-1">🎯 How To Play:</h2>
              <ol className="text-black list-decimal pl-4 space-y-1">
                <li>Choose a difficulty level</li>
                <li>Match the shown value to its equivalent</li>
                <li>Select your answer from the options</li>
                <li>Press Submit to check</li>
              </ol>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-green-800 mb-1">🌟 Rewards:</h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Easy: Earn up to 5 coins</li>
                <li>Medium: Earn up to 10 coins</li>
                <li>Hard: Earn up to 15 coins</li>
                <li>The better you do, the more coins you earn!</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-yellow-800 mb-1">🔊 Sounds:</h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Happy sound = correct</li>
                <li>Different sound = incorrect</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="mt-4 w-full py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold"
          >
            Let's Play!
          </button>
        </div>
      </div>
    );
  }

  if (!difficulty) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-blue-300 flex items-center justify-center p-4 overflow-y-auto">
        {/* Coin count display */}
        <div className="absolute top-3 right-3 bg-yellow-100 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center shadow-md">
          <img src="/assets/coin.png" alt="Coins" className="w-5 h-5 mr-1" />
          <span className="font-bold text-yellow-800 text-sm">{coinCount}</span>
        </div>

        <button
          onClick={onExit}
          className="absolute top-3 left-3 bg-white p-1.5 rounded-full shadow hover:scale-105 transition"
        >
          <img src="/assets/back.png" alt="Back" className="w-8 h-8" />
        </button>

        <div className="text-black bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h1 className="text-xl font-bold text-blue-800 mb-4">
            Fraction & Decimal Match
          </h1>
          <p className="mb-4">Select difficulty:</p>

          <div className="space-y-3">
            {Object.entries(difficultyLevels).map(([level, config]) => (
              <div key={level} className="bg-gray-50 p-3 rounded-lg">
                <h2 className="font-semibold">
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </h2>
                <p className="text-xs mb-2">
                  {config.questions} questions • Up to {config.maxDenominator} •
                  <span className="text-yellow-600 font-bold ml-1">
                    Reward: {config.coinReward} coins
                  </span>
                </p>
                <button
                  onClick={() => startGame(level)}
                  className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-md font-bold text-sm"
                >
                  Play {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-blue-300 flex items-center justify-center p-4 overflow-y-auto">
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm relative">
          {showCoinReward && (
            <div className="absolute -top-3 -right-3 bg-yellow-200 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center animate-bounce">
              <span className="font-bold text-yellow-800 text-sm mr-1">
                +{coinRewardAmount}
              </span>
              <img src="/assets/coin.png" alt="Coin" className="w-5 h-5" />
            </div>
          )}

          <h1 className="text-xl font-bold text-blue-800 mb-3">
            Game Complete!
          </h1>
          <p className="text-black mb-2">Answered: {questionsAnswered}</p>
          <p className="text-black text-lg font-bold mb-3">
            Score: {score}/{questionsAnswered}
          </p>
          <p className="text-black mb-2">
            Coins Earned:{" "}
            <span className="text-yellow-600 font-bold">
              {coinRewardAmount}
            </span>
          </p>
          <p className="text-black mb-4">
            {questionsAnswered > 0 && score / questionsAnswered >= 0.8
              ? "🌟 Excellent!"
              : questionsAnswered > 0 && score / questionsAnswered >= 0.5
              ? "👍 Good Job!"
              : "Keep Practicing!"}
          </p>
          <div className="space-y-2">
            <button
              onClick={() => {
                startGame(difficulty);
                generateQuestion();
              }}
              className="w-full py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-md font-bold"
            >
              🔁 Play Again
            </button>
            <button
              onClick={resetGame}
              className="w-full py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md font-bold"
            >
              Change Difficulty
            </button>
            <button
              onClick={() => setShowInstructions(true)}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-bold"
            >
              View Instructions
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-green-100 to-blue-300">
        <p className="text-blue-800 font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-blue-300 flex flex-col items-center justify-center p-4 overflow-y-auto">
      {/* Coin count display */}
      <div className="absolute top-3 right-3 bg-yellow-100 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center shadow-md">
        <img src="/assets/coin.png" alt="Coins" className="w-5 h-5 mr-1" />
        <span className="font-bold text-yellow-800 text-sm">{coinCount}</span>
      </div>

      <button
        onClick={resetGame}
        className="absolute top-3 left-3 bg-white p-1.5 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-8 h-8" />
      </button>

      <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h1 className="font-bold text-blue-800">
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </h1>
          <div className="text-black text-sm">
            {score} | {timeLeft}s | {questionsAnswered + 1}/
            {difficultyLevels[difficulty].questions}
          </div>
        </div>

        {/* Progress bar */}
        <div className="tw-full bg-gray-200 rounded-full h-1.5 mb-4">
          <div
            className="bg-purple-500 h-full rounded-full"
            style={{
              width: `${
                (questionsAnswered / difficultyLevels[difficulty].questions) *
                100
              }%`,
            }}
          />
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <h2 className="text-black text-center mb-2">
            Match this {currentQuestion.promptType}:
          </h2>
          <p className="text-black text-2xl font-bold text-center mb-4">
            {currentQuestion.promptValue}
          </p>
          <div className="space-y-2">
            {currentQuestion.options?.map((option, index) => (
              <button
                key={index}
                onClick={() => setUserAnswer(option)}
                className={`w-full p-2 rounded-md border text-sm ${
                  userAnswer === option
                    ? "border-purple-500 bg-green-100 text-black "
                    : "border-gray-300 hover:bg-gray-100"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div
            className={`p-2 rounded-md mb-3 text-center text-sm ${
              isCorrect
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {feedback}
          </div>
        )}

        <button
          onClick={checkAnswer}
          disabled={!userAnswer || isCorrect !== null}
          className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-md font-bold disabled:bg-gray-400 text-sm"
        >
          {isCorrect === null ? "Submit" : "Checking..."}
        </button>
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

export default FractionDecimalGame;
