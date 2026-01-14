import { useState } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

/* ---------- questionBank with hints ---------- */
const questionBank = {
  easy: [
    {
      question: "Which object is made of wood?",
      imageOptions: [
        { src: "/assets/science/materials/chair.png", label: "Wooden Chair" },
        {
          src: "/assets/science/materials/bottle.png",
          label: "Plastic Bottle",
        },
        { src: "/assets/science/materials/spoon.png", label: "Metal Spoon" },
      ],
      correctAnswer: "Wooden Chair",
      hint: "Wood comes from trees and feels hard.",
    },
    {
      question: "Which one is made of glass?",
      imageOptions: [
        { src: "/assets/science/materials/window.png", label: "Window" },
        { src: "/assets/science/materials/teddy.png", label: "Teddy Bear" },
        { src: "/assets/science/materials/book.png", label: "Book" },
      ],
      correctAnswer: "Window",
      hint: "Glass is clear and can break easily.",
    },
    {
      question: "Which one is made of plastic?",
      imageOptions: [
        {
          src: "/assets/science/materials/bottle.png",
          label: "Plastic Bottle",
        },
        { src: "/assets/science/materials/plate.png", label: "Ceramic Plate" },
        { src: "/assets/science/materials/pan.png", label: "Metal Pan" },
      ],
      correctAnswer: "Plastic Bottle",
      hint: "Plastic is light and can bend.",
    },
    {
      question: "Which one is made of metal?",
      imageOptions: [
        { src: "/assets/science/materials/spoon.png", label: "Metal Spoon" },
        { src: "/assets/science/materials/towel.png", label: "Towel" },
        { src: "/assets/science/materials/ruler.png", label: "Wooden Ruler" },
      ],
      correctAnswer: "Metal Spoon",
      hint: "Metal is shiny and hard.",
    },
  ],
  medium: [
    {
      question: "Which object is waterproof?",
      imageOptions: [
        { src: "/assets/science/materials/raincoat.png", label: "Raincoat" },
        { src: "/assets/science/materials/sponge.png", label: "Sponge" },
        { src: "/assets/science/materials/paper.png", label: "Paper" },
      ],
      correctAnswer: "Raincoat",
      hint: "Waterproof things do not let water in.",
    },
    {
      question: "Which object is absorbent?",
      imageOptions: [
        { src: "/assets/science/materials/sponge.png", label: "Sponge" },
        { src: "/assets/science/materials/glass.png", label: "Glass" },
        { src: "/assets/science/materials/umbrella.png", label: "Umbrella" },
      ],
      correctAnswer: "Sponge",
      hint: "Absorbent things soak up water.",
    },
    {
      question: "Which one is soft?",
      imageOptions: [
        { src: "/assets/science/materials/pillow.png", label: "Pillow" },
        { src: "/assets/science/materials/rock.png", label: "Rock" },
        { src: "/assets/science/materials/spoon.png", label: "Metal Spoon" },
      ],
      correctAnswer: "Pillow",
      hint: "Soft things feel nice to touch.",
    },
    {
      question: "Which one is hard?",
      imageOptions: [
        { src: "/assets/science/materials/stone.png", label: "Stone" },
        { src: "/assets/science/materials/tissue.png", label: "Tissue" },
        { src: "/assets/science/materials/sock.png", label: "Sock" },
      ],
      correctAnswer: "Stone",
      hint: "Hard things do not bend easily.",
    },
  ],
  hard: [
    {
      question: "Which material is best for a window?",
      imageOptions: [
        { src: "/assets/science/materials/wood.png", label: "Wood" },
        { src: "/assets/science/materials/glass.png", label: "Glass" },
        { src: "/assets/science/materials/fabric.png", label: "Fabric" },
      ],
      correctAnswer: "Glass",
      hint: "Glass lets light through.",
    },
    {
      question: "Which one is the hardest material?",
      imageOptions: [
        { src: "/assets/science/materials/fabric.png", label: "Fabric" },
        { src: "/assets/science/materials/metal.png", label: "Metal" },
        { src: "/assets/science/materials/sponge.png", label: "Sponge" },
      ],
      correctAnswer: "Metal",
      hint: "Metal does not break easily.",
    },
    {
      question: "Which material would you use for an umbrella?",
      imageOptions: [
        { src: "/assets/science/materials/fabric.png", label: "Fabric" },
        { src: "/assets/science/materials/paper.png", label: "Paper" },
        { src: "/assets/science/materials/plastic.png", label: "Plastic" },
      ],
      correctAnswer: "Plastic",
      hint: "Plastic keeps water out.",
    },
    {
      question: "Which is best for cleaning spills?",
      imageOptions: [
        { src: "/assets/science/materials/paper.png", label: "Paper Towel" },
        { src: "/assets/science/materials/stone.png", label: "Stone" },
        { src: "/assets/science/materials/wood.png", label: "Wood" },
      ],
      correctAnswer: "Paper Towel",
      hint: "Paper towels soak up liquid.",
    },
    {
      question: "Which would you use to make a raincoat?",
      imageOptions: [
        { src: "/assets/science/materials/leather.png", label: "Leather" },
        { src: "/assets/science/materials/metal.png", label: "Metal" },
        { src: "/assets/science/materials/plastic.png", label: "Plastic" },
      ],
      correctAnswer: "Plastic",
      hint: "Plastic is light and waterproof.",
    },
  ],
};

const MaterialsGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [levelCompleted, setLevelCompleted] = useState(false);
  const [reward, setReward] = useState(0);

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });
  const coinSound = new Howl({ src: ["/assets/audio/coin.mp3"] });

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(questionBank[selectedLevel]);
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setPreviousQuestions([]);
    setLevelCompleted(false);
    setReward(0);
  };

  const handleAnswer = (optionLabel) => {
    const current = questions[currentQ];
    setPreviousQuestions([
      ...previousQuestions,
      { question: current.question, answer: current.correctAnswer },
    ]);

    if (optionLabel === current.correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
      correctSound.play();
    } else {
      setFeedback(`❌ It's ${current.correctAnswer}`);
      wrongSound.play();
    }

    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ((prev) => prev + 1);
        setFeedback("");
        setShowHint(false);
      } else {
        setGameOver(true);
        // Calculate reward based on level and score
        const baseReward = level === "easy" ? 5 : level === "medium" ? 10 : 15;
        const perfectBonus = score === questions.length ? baseReward * 2 : 0;
        const totalReward = baseReward + perfectBonus;

        setReward(totalReward);
        setCoinCount((prev) => prev + totalReward);
        setShowConfetti(true);
        setLevelCompleted(true);
        coinSound.play();

        setTimeout(() => {
          setShowConfetti(false);
        }, 5000);
      }
    }, 1500);
  };

  const restart = () => {
    setLevel(null);
    setScore(0);
    setCurrentQ(0);
    setFeedback("");
    setGameOver(false);
    setPreviousQuestions([]);
    setLevelCompleted(false);
    setReward(0);
  };

  const current = questions[currentQ];

  /* ---------- INSTRUCTIONS ---------- */
  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-amber-100 to-yellow-200 flex items-center justify-center p-2">
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
          <h1 className="text-lg font-bold mb-2 text-black">🧱 Guide</h1>
          <ul className="text-sm text-black space-y-1">
            <li>• Pick Easy, Medium, or Hard.</li>
            <li>• Tap the correct picture.</li>
            <li>• Use Hint if you need help.</li>
            <li>• Past questions shown below.</li>
            <li>• Earn coins for completing levels!</li>
          </ul>
          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-1.5 bg-amber-500 text-white rounded text-xs font-bold"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  /* ---------- LEVEL SELECT ---------- */
  if (!level) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-amber-100 to-yellow-200 flex items-center justify-center p-2">
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs text-center">
          <h2 className="text-lg font-bold mb-2 text-black">🧱 Materials</h2>
          <div className="flex justify-center items-center mb-2">
            <img src="/assets/coin.png" alt="Coins" className="w-5 h-5 mr-1" />
            <span className="text-sm font-bold">{coinCount}</span>
          </div>
          <p className="text-sm mb-2 text-black">Choose level:</p>
          <div className="flex flex-col gap-1.5">
            {["easy", "medium", "hard"].map((l) => (
              <button
                key={l}
                onClick={() => startGame(l)}
                className="capitalize px-2 py-1.5 text-xs font-bold rounded text-white bg-amber-500"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- GAME ---------- */
  if (gameOver) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-amber-100 to-yellow-200 flex items-center justify-center p-2">
        {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs text-center relative">
          <h1 className="text-lg font-bold mb-2 text-black">🎉 Done!</h1>
          <p className="text-sm mb-1 text-black">
            Score: {score}/{questions.length}
          </p>
          {levelCompleted && (
            <div className="bg-yellow-100 p-2 rounded mb-2">
              <p className="text-sm font-bold text-black">Reward Earned!</p>
              <div className="flex items-center justify-center">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-5 h-5 mr-1"
                />
                <span className="text-sm font-bold">+{reward}</span>
              </div>
              <p className="text-xs mt-1">Total coins: {coinCount}</p>
            </div>
          )}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div
              className="bg-yellow-500 h-2 rounded-full"
              style={{ width: `${(score / questions.length) * 100}%` }}
            ></div>
          </div>
          <button
            onClick={restart}
            className="w-full py-1.5 bg-amber-500 text-white rounded text-xs font-bold"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-amber-100 to-yellow-200 flex flex-col items-center justify-center p-2">
      {showConfetti && <Confetti recycle={false} numberOfPieces={100} />}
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

      <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
        {/* Progress */}
        <div className="flex justify-between text-xs mb-1 text-black">
          <span>
            Q {currentQ + 1}/{questions.length}
          </span>
          <span>Score: {score}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
          <div
            className="bg-yellow-500 h-1.5 rounded-full"
            style={{ width: `${(currentQ / questions.length) * 100}%` }}
          ></div>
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
              className="flex flex-col items-center bg-yellow-100 p-1 rounded shadow"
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
    </div>
  );
};

export default MaterialsGame;
