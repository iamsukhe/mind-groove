import { useState } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const solarSystemQuestionBank = {
  easy: [
    {
      question: "Which planet do we live on?",
      imageOptions: [
        { src: "/assets/science/space/earth.png", label: "Earth" },
        { src: "/assets/science/space/mars.png", label: "Mars" },
        { src: "/assets/science/space/jupiter.png", label: "Jupiter" },
      ],
      correctAnswer: "Earth",
      hint: "It's the blue planet with water and life.",
    },
    {
      question: "What is the center of the Solar System?",
      imageOptions: [
        { src: "/assets/science/space/sun.png", label: "Sun" },
        { src: "/assets/science/space/earth.png", label: "Earth" },
        { src: "/assets/science/space/moon.png", label: "Moon" },
      ],
      correctAnswer: "Sun",
      hint: "It's the big, bright star we see during the day.",
    },
    {
      question: "Which one is the Moon?",
      imageOptions: [
        { src: "/assets/science/space/moon.png", label: "Moon" },
        { src: "/assets/science/space/saturn.png", label: "Saturn" },
        { src: "/assets/science/space/venus.png", label: "Venus" },
      ],
      correctAnswer: "Moon",
      hint: "It orbits Earth and changes shape in the sky.",
    },
  ],
  medium: [
    {
      question: "Which planet is known as the Red Planet?",
      imageOptions: [
        { src: "/assets/science/space/mars.png", label: "Mars" },
        { src: "/assets/science/space/neptune.png", label: "Neptune" },
        { src: "/assets/science/space/venus.png", label: "Venus" },
      ],
      correctAnswer: "Mars",
      hint: "It's named after the Roman god of war.",
    },
    {
      question: "Which planet has rings?",
      imageOptions: [
        { src: "/assets/science/space/saturn.png", label: "Saturn" },
        { src: "/assets/science/space/earth.png", label: "Earth" },
        { src: "/assets/science/space/mars.png", label: "Mars" },
      ],
      correctAnswer: "Saturn",
      hint: "It has beautiful, large rings made of ice and rock.",
    },
    {
      question: "Which planet is the largest?",
      imageOptions: [
        { src: "/assets/science/space/jupiter.png", label: "Jupiter" },
        { src: "/assets/science/space/earth.png", label: "Earth" },
        { src: "/assets/science/space/mercury.png", label: "Mercury" },
      ],
      correctAnswer: "Jupiter",
      hint: "It's so big that all other planets could fit inside it.",
    },
  ],
  hard: [
    {
      question: "Which planet is farthest from the Sun?",
      imageOptions: [
        { src: "/assets/science/space/neptune.png", label: "Neptune" },
        { src: "/assets/science/space/uranus.png", label: "Uranus" },
        { src: "/assets/science/space/jupiter.png", label: "Jupiter" },
      ],
      correctAnswer: "Neptune",
      hint: "It's the eighth planet from the Sun.",
    },
    {
      question: "Which planet is closest to the Sun?",
      imageOptions: [
        { src: "/assets/science/space/mercury.png", label: "Mercury" },
        { src: "/assets/science/space/venus.png", label: "Venus" },
        { src: "/assets/science/space/mars.png", label: "Mars" },
      ],
      correctAnswer: "Mercury",
      hint: "It's the smallest planet and very hot.",
    },
    {
      question: "What force keeps planets in orbit?",
      imageOptions: [
        { src: "/assets/science/space/gravity.png", label: "Gravity" },
        { src: "/assets/science/space/heat.png", label: "Heat" },
        { src: "/assets/science/space/light.png", label: "Light" },
      ],
      correctAnswer: "Gravity",
      hint: "It's what keeps us on Earth's surface too.",
    },
  ],
};

const SolarSystemGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(0);
  const coinSound = new Howl({ src: ["/assets/audio/coin.mp3"] });

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(shuffleArray(solarSystemQuestionBank[selectedLevel]));
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setShowInstructions(false);
    setRewardEarned(0);
  };

  const handleAnswer = (label) => {
    const current = questions[currentQ];
    if (label === current.correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
      correctSound.play();
    } else {
      setFeedback(`❌ It's actually ${current.correctAnswer}`);
      wrongSound.play();
    }

    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ((prev) => prev + 1);
        setFeedback("");
        setShowHint(false);
      } else {
        // Calculate reward based on level and score
        const baseReward = level === "easy" ? 10 : level === "medium" ? 20 : 30;
        const perfectBonus = score === questions.length ? baseReward * 2 : 0;
        const totalReward = baseReward + perfectBonus;

        setRewardEarned(totalReward);
        setCoinCount((prev) => prev + totalReward);
        setShowConfetti(true);
        coinSound.play();

        setTimeout(() => {
          setShowConfetti(false);
        }, 5000);

        setGameOver(true);
      }
    }, 1500);
  };

  const goToPreviousQuestion = () => {
    if (currentQ > 0) {
      setCurrentQ((prev) => prev - 1);
      setShowHint(false);
    }
  };

  const restart = () => {
    setLevel(null);
    setScore(0);
    setCurrentQ(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setRewardEarned(0);
  };

  const current = questions[currentQ];

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-yellow-100 to-purple-200 flex items-center justify-center p-6 relative">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Coin display */}
      <div className="absolute top-4 right-20 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      <img
        src="/assets/info.png"
        alt="info"
        onClick={() => setShowInstructions(true)}
        className="absolute top-4 right-2 w-12 cursor-pointer hover:scale-110 transition"
      />

      {/* Exit Button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-8 h-8" />
      </button>

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-purple-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Look at the space question carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the picture that answers the question.
              </p>
              <p className="flex items-start">
                <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                You'll see if you're right or wrong.
              </p>
              <p className="flex items-start">
                <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Earn coins for completing levels!
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Level Selection */}
      {!level && !showInstructions && (
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">
            🪐 Solar System Quiz
          </h2>
          <div className="flex justify-center items-center mb-4">
            <img src="/assets/coin.png" alt="Coins" className="w-6 h-6 mr-2" />
            <span className="font-bold text-lg">{coinCount}</span>
          </div>
          <p className="text-gray-600 mb-4">Choose your level:</p>
          <div className="flex flex-col gap-3 mb-4">
            <button
              onClick={() => startGame("easy")}
              className="bg-green-400 hover:bg-green-500 text-white py-2 rounded-lg font-semibold"
            >
              Easy (10 coins)
            </button>
            <button
              onClick={() => startGame("medium")}
              className="bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold"
            >
              Medium (20 coins)
            </button>
            <button
              onClick={() => startGame("hard")}
              className="bg-red-400 hover:bg-red-500 text-white py-2 rounded-lg font-semibold"
            >
              Hard (30 coins)
            </button>
          </div>
          <button
            onClick={() => setShowInstructions(true)}
            className="text-purple-500 underline text-sm"
          >
            How to Play
          </button>
        </div>
      )}

      {/* Game Play */}
      {level && !gameOver && (
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-xl text-center">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">
              Question {currentQ + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
              Score: {score}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-purple-800 mb-4">
            {current.question}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 justify-center mb-4">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-purple-50 hover:bg-purple-100 p-2 rounded-lg shadow-md transition"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-16 h-16 object-contain mb-2"
                />
                <span className="font-medium text-xs text-purple-800">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          {feedback && (
            <p
              className={`text-lg font-bold ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              } mb-3`}
            >
              {feedback}
            </p>
          )}

          {showHint && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
              <p className="text-yellow-800 text-sm">
                <span className="font-bold">Hint:</span> {current.hint}
              </p>
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              onClick={goToPreviousQuestion}
              disabled={currentQ === 0}
              className={`px-3 py-1 rounded-lg text-sm ${
                currentQ === 0
                  ? "text-gray-400 bg-gray-100"
                  : "text-purple-600 bg-purple-100 hover:bg-purple-200"
              }`}
            >
              ← Previous
            </button>

            <button
              onClick={() => setShowHint(!showHint)}
              className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg text-sm hover:bg-purple-200"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>
        </div>
      )}

      {/* Game Over */}
      {level && gameOver && (
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full">
          <h1 className="text-3xl font-bold text-purple-700 mb-4">
            {score === questions.length ? "🚀 Perfect Score!" : "🌟 Great job!"}
          </h1>
          <div className="mb-6">
            <p className="text-xl mb-2">
              You got <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong> correct!
            </p>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${(score / questions.length) * 100}%` }}
              ></div>
            </div>

            {rewardEarned > 0 && (
              <div className="bg-purple-100 p-3 rounded-lg mb-4">
                <p className="font-bold text-purple-800 mb-1">Reward Earned!</p>
                <div className="flex items-center justify-center">
                  <img
                    src="/assets/coin.png"
                    alt="Coins"
                    className="w-6 h-6 mr-2"
                  />
                  <span className="font-bold text-lg">+{rewardEarned}</span>
                </div>
                <p className="text-sm mt-1">Total coins: {coinCount}</p>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={restart}
              className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg text-lg font-semibold"
            >
              Play Again
            </button>
            <button
              onClick={onExit}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg text-lg font-semibold"
            >
              Exit to Menu
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SolarSystemGame;
