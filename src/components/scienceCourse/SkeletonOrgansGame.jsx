import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const skeletonOrgansQuestionBank = {
  easy: [
    {
      question: "What does the skull protect?",
      imageOptions: [
        { src: "/assets/science/body/brain.png", label: "Brain" },
        { src: "/assets/science/body/heart.png", label: "Heart" },
        { src: "/assets/science/body/lungs.png", label: "Lungs" },
      ],
      correctAnswer: "Brain",
      hint: "Think about what's inside your head.",
    },
    {
      question: "Which part helps us breathe?",
      imageOptions: [
        { src: "/assets/science/body/lungs.png", label: "Lungs" },
        { src: "/assets/science/body/kidney.png", label: "Kidney" },
        { src: "/assets/science/body/brain.png", label: "Brain" },
      ],
      correctAnswer: "Lungs",
      hint: "They fill with air when you inhale.",
    },
    {
      question: "What does the heart do?",
      imageOptions: [
        { src: "/assets/science/body/heart.png", label: "Pumps blood" },
        { src: "/assets/science/body/stomach.png", label: "Digests food" },
        { src: "/assets/science/body/liver.png", label: "Cleans blood" },
      ],
      correctAnswer: "Pumps blood",
      hint: "It beats to move blood through your body.",
    },
  ],
  medium: [
    {
      question: "Which bone protects your brain?",
      imageOptions: [
        { src: "/assets/science/body/skull.png", label: "Skull" },
        { src: "/assets/science/body/ribs.png", label: "Ribs" },
        { src: "/assets/science/body/spine.png", label: "Spine" },
      ],
      correctAnswer: "Skull",
      hint: "It's the hard part around your head.",
    },
    {
      question: "Which bone helps you sit and balance?",
      imageOptions: [
        { src: "/assets/science/body/pelvis.png", label: "Pelvis" },
        { src: "/assets/science/body/humerus.png", label: "Humerus" },
        { src: "/assets/science/body/femur.png", label: "Femur" },
      ],
      correctAnswer: "Pelvis",
      hint: "It's at the bottom of your spine.",
    },
    {
      question: "Which organ helps digest food?",
      imageOptions: [
        { src: "/assets/science/body/stomach.png", label: "Stomach" },
        { src: "/assets/science/body/brain.png", label: "Brain" },
        { src: "/assets/science/body/heart.png", label: "Heart" },
      ],
      correctAnswer: "Stomach",
      hint: "Food goes here after you eat.",
    },
  ],
  hard: [
    {
      question: "Which organ filters waste from blood?",
      imageOptions: [
        { src: "/assets/science/body/kidney.png", label: "Kidney" },
        { src: "/assets/science/body/liver.png", label: "Liver" },
        { src: "/assets/science/body/heart.png", label: "Heart" },
      ],
      correctAnswer: "Kidney",
      hint: "They make urine to remove waste.",
    },
    {
      question: "What does the liver do?",
      imageOptions: [
        { src: "/assets/science/body/liver.png", label: "Cleans blood" },
        { src: "/assets/science/body/brain.png", label: "Controls body" },
        { src: "/assets/science/body/lungs.png", label: "Breathe" },
      ],
      correctAnswer: "Cleans blood",
      hint: "It removes toxins from your blood.",
    },
    {
      question: "Which bone is in the upper leg?",
      imageOptions: [
        { src: "/assets/science/body/femur.png", label: "Femur" },
        { src: "/assets/science/body/humerus.png", label: "Humerus" },
        { src: "/assets/science/body/skull.png", label: "Skull" },
      ],
      correctAnswer: "Femur",
      hint: "It's the longest bone in your body.",
    },
  ],
};

const SkeletonOrgansGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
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

  const shuffleArray = (array) => [...array].sort(() => Math.random() - 0.5);

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(shuffleArray(skeletonOrgansQuestionBank[selectedLevel]));
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setShowInstructions(false);
    setShowConfetti(false);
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
        // Calculate coins based on score and difficulty
        let coinsEarned = score * 2; // Base 2 coins per correct answer
        if (level === "medium") coinsEarned = Math.floor(coinsEarned * 1.5);
        if (level === "hard") coinsEarned = coinsEarned * 2;

        setCoinCount(coinCount + coinsEarned);
        coinSound.play();
        setShowConfetti(true);
        setGameOver(true);
        setTimeout(() => setShowConfetti(false), 5000);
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
    setShowConfetti(false);
  };

  const current = questions[currentQ];

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-pink-100 to-rose-200 flex items-center justify-center p-6 relative">
      {/* Confetti Celebration */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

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
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition z-10"
      >
        <img src="/assets/back.png" alt="Back" className="w-8 h-8" />
      </button>

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-rose-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Look at the question and pictures carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the picture that answers the question.
              </p>
              <p className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                You'll see if you're right or wrong.
              </p>
              <p className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-pink-100 text-pink-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Earn coins for correct answers (more for harder levels)!
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Level Selection */}
      {!level && !showInstructions && (
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold text-rose-700 mb-4">
            🦴 Skeleton & Organs
          </h2>
          <p className="text-gray-600 mb-4">Choose your level:</p>
          <div className="flex flex-col gap-3 mb-4">
            <button
              onClick={() => startGame("easy")}
              className="bg-green-400 hover:bg-green-500 text-white py-2 rounded-lg font-semibold"
            >
              Easy (2 coins per answer)
            </button>
            <button
              onClick={() => startGame("medium")}
              className="bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold"
            >
              Medium (3 coins per answer)
            </button>
            <button
              onClick={() => startGame("hard")}
              className="bg-red-400 hover:bg-red-500 text-white py-2 rounded-lg font-semibold"
            >
              Hard (4 coins per answer)
            </button>
          </div>
          <button
            onClick={() => setShowInstructions(true)}
            className="text-rose-500 underline text-sm"
          >
            How to Play
          </button>
        </div>
      )}

      {/* Game Play */}
      {level && !gameOver && (
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-xl text-center">
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{
                width: `${((currentQ + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>

          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">
              Question {currentQ + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium bg-rose-100 text-rose-800 px-3 py-1 rounded-full">
              Score: {score}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-rose-800 mb-4">
            {current.question}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 justify-center mb-4">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-rose-50 hover:bg-rose-100 p-2 rounded-lg shadow-md transition"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-16 h-16 object-contain mb-2"
                />
                <span className="font-medium text-xs text-rose-800">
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
                  : "text-rose-600 bg-rose-100 hover:bg-rose-200"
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
          <h1 className="text-3xl font-bold text-rose-700 mb-4">
            {score === questions.length ? "🎉 Perfect Score!" : "👍 Well done!"}
          </h1>
          <div className="mb-6">
            <p className="text-xl mb-2">
              You got <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong> correct!
            </p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${(score / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Coin Reward Display */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
            <p className="text-yellow-800 font-bold">
              You earned:
              <span className="flex items-center justify-center mt-1">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-6 h-6 mr-1"
                />
                {score * (level === "easy" ? 2 : level === "medium" ? 3 : 4)}{" "}
                coins!
              </span>
            </p>
            <p className="text-sm text-yellow-700 mt-1">
              Total coins: {coinCount}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={restart}
              className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg text-lg font-semibold"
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

export default SkeletonOrgansGame;
