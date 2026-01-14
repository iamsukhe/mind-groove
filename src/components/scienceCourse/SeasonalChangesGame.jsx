import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const seasonalQuestions = [
  {
    question: "Which season is snowy and cold?",
    imageOptions: [
      { src: "/assets/science/seasons/spring.png", label: "Spring" },
      { src: "/assets/science/seasons/winter.png", label: "Winter" },
      { src: "/assets/science/seasons/summer.png", label: "Summer" },
    ],
    correctAnswer: "Winter",
    hint: "Snowflakes and warm coats appear in this season.",
  },
  {
    question: "Which season has blooming flowers and baby animals?",
    imageOptions: [
      { src: "/assets/science/seasons/spring.png", label: "Spring" },
      { src: "/assets/science/seasons/autumn.png", label: "Autumn" },
      { src: "/assets/science/seasons/winter.png", label: "Winter" },
    ],
    correctAnswer: "Spring",
    hint: "Flowers open and baby animals are born.",
  },
  {
    question: "Which season has the longest days and warmest weather?",
    imageOptions: [
      { src: "/assets/science/seasons/winter.png", label: "Winter" },
      { src: "/assets/science/seasons/summer.png", label: "Summer" },
      { src: "/assets/science/seasons/autumn.png", label: "Autumn" },
    ],
    correctAnswer: "Summer",
    hint: "Sunshine and swimming happen here.",
  },
  {
    question: "In which season do leaves fall off trees?",
    imageOptions: [
      { src: "/assets/science/seasons/summer.png", label: "Summer" },
      { src: "/assets/science/seasons/autumn.png", label: "Autumn" },
      { src: "/assets/science/seasons/spring.png", label: "Spring" },
    ],
    correctAnswer: "Autumn",
    hint: "Leaves turn red and gold and drop.",
  },
  {
    question: "Which season comes after summer?",
    imageOptions: [
      { src: "/assets/science/seasons/autumn.png", label: "Autumn" },
      { src: "/assets/science/seasons/winter.png", label: "Winter" },
      { src: "/assets/science/seasons/spring.png", label: "Spring" },
    ],
    correctAnswer: "Autumn",
    hint: "Cooler days and falling leaves.",
  },
];

const SeasonalChangesGame = ({ onExit, coinCount, setCoinCount }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });
  const coinSound = new Howl({ src: ["/assets/audio/coin.mp3"] });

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

  const handleAnswer = (label) => {
    const current = seasonalQuestions[currentQ];
    if (label === current.correctAnswer) {
      setScore((s) => s + 1);
      setFeedback("✅ Correct!");
      correctSound.play();
    } else {
      setFeedback(`❌ It's ${current.correctAnswer}`);
      wrongSound.play();
    }

    setPreviousQuestions([
      ...previousQuestions,
      { question: current.question, answer: current.correctAnswer },
    ]);

    setTimeout(() => {
      if (currentQ + 1 < seasonalQuestions.length) {
        setCurrentQ((prev) => prev + 1);
        setFeedback("");
        setShowHint(false);
      } else {
        // Game over - give coins reward
        const coinsEarned = Math.floor(score * 2);
        setCoinCount(coinCount + coinsEarned);
        coinSound.play();
        setShowConfetti(true);
        setGameOver(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }, 1500);
  };

  const restart = () => {
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setPreviousQuestions([]);
    setShowHint(false);
  };

  const current = seasonalQuestions[currentQ];

  /* ---------- INSTRUCTIONS ---------- */
  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-50 to-green-100 flex items-center justify-center p-2">
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
          <h1 className="text-lg font-bold mb-2 text-black">🌦 Guide</h1>
          <ul className="text-sm text-black space-y-1">
            <li>• Tap the picture that matches the season.</li>
            <li>• Use Hint if you are unsure.</li>
            <li>• See your progress and past answers below.</li>
            <li>
              • Earn {seasonalQuestions.length * 2} coins for perfect score!
            </li>
          </ul>
          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-1.5 bg-green-500 text-white rounded text-xs font-bold"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  /* ---------- GAME ---------- */
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-yellow-50 to-green-100 flex flex-col items-center justify-center p-2">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <img
        src="/assets/back.png"
        alt="Back"
        onClick={onExit}
        className="absolute top-4 left-4 w-14 cursor-pointer hover:scale-110 transition"
      />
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
      {!gameOver ? (
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{
                width: `${((currentQ + 1) / seasonalQuestions.length) * 100}%`,
              }}
            ></div>
          </div>

          {/* Progress Text */}
          <div className="flex justify-between text-xs mb-1 text-black">
            <span>
              Q {currentQ + 1}/{seasonalQuestions.length}
            </span>
            <span>Score: {score}</span>
          </div>

          {/* Question */}
          <p className="text-sm font-bold text-center mb-2 text-black">
            {current.question}
          </p>

          {/* Options */}
          <div className="grid grid-cols-2 gap-2">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-green-100 p-1 rounded shadow"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-12 h-12 object-contain"
                />
                <span className="text-xs font-semibold text-black">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          {/* Hint */}
          <div className="flex justify-end mt-2">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs px-2 py-1 bg-yellow-400 rounded text-black"
            >
              {showHint ? "Hide" : "Hint"}
            </button>
          </div>
          {showHint && (
            <p className="text-xs bg-yellow-50 p-1 rounded mt-1 text-black">
              {current.hint}
            </p>
          )}

          {/* Feedback */}
          {feedback && (
            <p
              className={`text-xs font-bold text-center mt-1 ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}

          {/* Previous Questions */}
          {previousQuestions.length > 0 && (
            <div className="mt-2 border-t pt-1">
              <h4 className="text-xs font-bold mb-0.5 text-black">Previous:</h4>
              <ul className="text-xs space-y-0.5">
                {previousQuestions.map((q, i) => (
                  <li key={i} className="flex justify-between text-black">
                    <span className="truncate flex-1">{q.question}</span>
                    <span className="font-bold">= {q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs text-center">
          <h1 className="text-lg font-bold mb-2 text-black">🌦 Done!</h1>
          <p className="text-sm mb-2 text-black">
            Score: {score}/{seasonalQuestions.length}
          </p>
          <p className="text-sm mb-3 text-yellow-600 font-bold">
            +{Math.floor(score * 2)} coins earned!
          </p>
          <div className="flex justify-center mb-3">
            <img src="/assets/coin.png" alt="Coins" className="w-6 h-6 mr-1" />
            <span className="text-sm font-bold text-yellow-800">
              Total: {coinCount}
            </span>
          </div>
          <button
            onClick={restart}
            className="w-full py-1.5 bg-green-500 text-white rounded text-xs font-bold"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default SeasonalChangesGame;
