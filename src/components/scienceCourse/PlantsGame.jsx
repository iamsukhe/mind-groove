import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const questionBank = {
  easy: [
    {
      question: "Which one is a tree?",
      hint: "Trees are usually tall with strong trunks.",
      imageOptions: [
        { src: "/assets/science/plants/rose.png", label: "Rose" },
        { src: "/assets/science/plants/oak.png", label: "Oak" },
        { src: "/assets/science/plants/sunflower.png", label: "Sunflower" },
      ],
      correctAnswer: "Oak",
    },
    {
      question: "Which one is a flower?",
      hint: "Flowers are colorful and bloom on plants.",
      imageOptions: [
        { src: "/assets/science/plants/rose.png", label: "Rose" },
        { src: "/assets/science/plants/bark.png", label: "Tree Bark" },
        { src: "/assets/science/plants/stone.png", label: "Stone" },
      ],
      correctAnswer: "Rose",
    },
    {
      question: "Which plant grows vegetables?",
      hint: "Tomatoes are a type of vegetable we eat.",
      imageOptions: [
        {
          src: "/assets/science/plants/tomato-plant.png",
          label: "Tomato Plant",
        },
        { src: "/assets/science/plants/cactus.png", label: "Cactus" },
        { src: "/assets/science/plants/fern.png", label: "Fern" },
      ],
      correctAnswer: "Tomato Plant",
    },
    {
      question: "Which one is green?",
      hint: "Green is the color of most plant leaves.",
      imageOptions: [
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/rock.png", label: "Rock" },
        { src: "/assets/science/plants/sand.png", label: "Sand" },
      ],
      correctAnswer: "Leaf",
    },
    {
      question: "Which plant grows fruits?",
      hint: "Fruits like apples grow on certain trees.",
      imageOptions: [
        { src: "/assets/science/plants/apple.png", label: "Apple Tree" },
        { src: "/assets/science/plants/grass.png", label: "Grass" },
        { src: "/assets/science/plants/mushroom.png", label: "Mushroom" },
      ],
      correctAnswer: "Apple Tree",
    },
  ],
  medium: [
    {
      question: "Which part of the plant is this?",
      hint: "This part is found under the soil.",
      imageOptions: [
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/flower.png", label: "Flower" },
        { src: "/assets/science/plants/root.png", label: "Root" },
      ],
      correctAnswer: "Root",
    },
    {
      question: "What do plants need to grow?",
      hint: "It's a clear liquid that we also drink.",
      imageOptions: [
        { src: "/assets/science/plants/water.png", label: "Water" },
        { src: "/assets/science/plants/book.png", label: "Book" },
        { src: "/assets/science/plants/torch.png", label: "Light" },
      ],
      correctAnswer: "Water",
    },
    {
      question: "Which part makes seeds?",
      hint: "It usually smells nice and is colorful.",
      imageOptions: [
        { src: "/assets/science/plants/flower.png", label: "Flower" },
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/root.png", label: "Root" },
      ],
      correctAnswer: "Flower",
    },
    {
      question: "Which part attracts pollinators?",
      hint: "Bees are often seen visiting this part.",
      imageOptions: [
        { src: "/assets/science/plants/flower.png", label: "Flower" },
        { src: "/assets/science/plants/stem.png", label: "Stem" },
        { src: "/assets/science/plants/root.png", label: "Root" },
      ],
      correctAnswer: "Flower",
    },
    {
      question: "Which part supports the plant?",
      hint: "It stands in the middle and holds everything up.",
      imageOptions: [
        { src: "/assets/science/plants/stem.png", label: "Stem" },
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/flower.png", label: "Flower" },
      ],
      correctAnswer: "Stem",
    },
    {
      question: "What do plants release?",
      hint: "It's a gas we need to breathe.",
      imageOptions: [
        { src: "/assets/science/plants/oxygen.png", label: "Oxygen" },
        { src: "/assets/science/plants/carbon.png", label: "Carbon" },
        { src: "/assets/science/plants/waterdrop.png", label: "Water" },
      ],
      correctAnswer: "Oxygen",
    },
  ],
  hard: [
    {
      question: "Which part carries water from roots to leaves?",
      hint: "It connects the root to the leaves and flowers.",
      imageOptions: [
        { src: "/assets/science/plants/stem.png", label: "Stem" },
        { src: "/assets/science/plants/flower.png", label: "Flower" },
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
      ],
      correctAnswer: "Stem",
    },
    {
      question: "Which part absorbs water and minerals?",
      hint: "It grows underground and anchors the plant.",
      imageOptions: [
        { src: "/assets/science/plants/root.png", label: "Root" },
        { src: "/assets/science/plants/stem.png", label: "Stem" },
        { src: "/assets/science/plants/flower.png", label: "Flower" },
      ],
      correctAnswer: "Root",
    },
    {
      question: "Which part makes food using sunlight?",
      hint: "These are green and flat.",
      imageOptions: [
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/stem.png", label: "Stem" },
        { src: "/assets/science/plants/root.png", label: "Root" },
      ],
      correctAnswer: "Leaf",
    },
    {
      question: "What is the process called when plants make food?",
      hint: "It starts with 'photo' and uses sunlight.",
      imageOptions: [
        {
          src: "/assets/science/plants/photosynthesis.png",
          label: "Photosynthesis",
        },
        { src: "/assets/science/plants/respiration.png", label: "Respiration" },
        { src: "/assets/science/plants/germination.png", label: "Germination" },
      ],
      correctAnswer: "Photosynthesis",
    },
    {
      question: "Which part protects the seeds?",
      hint: "We eat this part in apples and bananas.",
      imageOptions: [
        { src: "/assets/science/plants/apple.png", label: "Fruit" },
        { src: "/assets/science/plants/leaf.png", label: "Leaf" },
        { src: "/assets/science/plants/root.png", label: "Root" },
      ],
      correctAnswer: "Fruit",
    },
    {
      question: "What gas do plants absorb?",
      hint: "It's the gas we exhale.",
      imageOptions: [
        { src: "/assets/science/plants/carbon.png", label: "Carbon Dioxide" },
        { src: "/assets/science/plants/oxygen.png", label: "Oxygen" },
        { src: "/assets/science/plants/nitrogen.png", label: "Nitrogen" },
      ],
      correctAnswer: "Carbon Dioxide",
    },
  ],
};

const PlantsGame = ({ onExit, coinCount, setCoinCount }) => {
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
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [coinsEarned, setCoinsEarned] = useState(0);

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

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(questionBank[selectedLevel]);
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setPreviousQuestions([]);
    setShowConfetti(false);
    setCoinsEarned(0);
  };

  const handleAnswer = (optionLabel) => {
    const current = questions[currentQ];
    if (optionLabel === current.correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
      correctSound.play();
      setPreviousQuestions([
        ...previousQuestions,
        {
          question: current.question,
          answer: current.correctAnswer,
        },
      ]);
    } else {
      setFeedback(`❌ Oops! It's ${current.correctAnswer}`);
      wrongSound.play();
    }

    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ((prev) => prev + 1);
        setFeedback("");
        setShowHint(false);
      } else {
        // Calculate coins earned based on performance
        const coins = Math.floor((score / questions.length) * 10) + 5;
        setCoinsEarned(coins);
        setCoinCount(coinCount + coins);
        coinSound.play();
        setGameOver(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }, 1500);
  };

  const restart = () => {
    setLevel(null);
    setScore(0);
    setCurrentQ(0);
    setFeedback("");
    setGameOver(false);
    setShowConfetti(false);
    setCoinsEarned(0);
  };

  const current = questions[currentQ];

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-lime-200 flex items-center justify-center p-4">
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h1 className="text-xl font-bold text-green-700 mb-3">
            🌱 Plants Game Guide
          </h1>

          <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-blue-800 mb-1">🎯 How To Play:</h2>
              <ol className="text-black list-decimal pl-4 space-y-1">
                <li>Choose between Easy, Medium, or Hard levels</li>
                <li>Look at the pictures carefully</li>
                <li>Select the correct answer by clicking on the image</li>
                <li>Use hints if you need help</li>
                <li>Complete all questions to see your score</li>
                <li>Earn coins for completing levels!</li>
              </ol>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-green-800 mb-1">
                🌟 Helpful Tips:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Look at all options before choosing</li>
                <li>Think about what makes each plant different</li>
                <li>Use the hint button if you're unsure</li>
                <li>It's okay to take your time</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-yellow-800 mb-1">
                🌿 Plant Facts:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Trees have woody stems called trunks</li>
                <li>Flowers are colorful and often fragrant</li>
                <li>Vegetables grow from special plants</li>
                <li>Leaves are usually green and flat</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-sm"
          >
            Start Plant Adventure
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-100 to-lime-200 flex flex-col items-center justify-center p-4">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <button
        onClick={onExit}
        className="absolute top-3 left-3 bg-white p-1.5 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-7 h-7" />
      </button>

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

      {!level && (
        <div className="bg-white p-4 rounded-lg shadow-lg text-center w-full max-w-sm">
          <h2 className="text-lg font-bold text-green-700 mb-3">
            🌱 Plants Game
          </h2>
          <p className="text-black text-s mb-3">Choose your level:</p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => startGame("easy")}
              className="px-3 py-2 bg-green-400 hover:bg-green-500 text-white rounded-md font-bold text-sm"
            >
              Easy
            </button>
            <button
              onClick={() => startGame("medium")}
              className="px-3 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md font-bold text-sm"
            >
              Medium
            </button>
            <button
              onClick={() => startGame("hard")}
              className="px-3 py-2 bg-red-400 hover:bg-red-500 text-white rounded-md font-bold text-sm"
            >
              Hard
            </button>
          </div>
        </div>
      )}

      {level && !gameOver && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center">
              <h2 className="text-sm font-bold text-green-700">
                Q: {currentQ + 1}/{questions.length}
              </h2>
              <div className="ml-2 w-24 bg-gray-200 rounded-full h-1.5">
                <div
                  className="bg-green-500 h-1.5 rounded-full"
                  style={{
                    width: `${((currentQ + 1) / questions.length) * 100}%`,
                  }}
                ></div>
              </div>
            </div>
            <span className="text-black text-xs bg-gray-100 px-2 py-1 rounded">
              Score: {score}
            </span>
          </div>

          <div className="flex justify-end mb-2">
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-xs text-blue-800">{current.hint}</p>
            </div>
          )}

          <h3 className="text-black text-md font-semibold mb-3 text-center">
            {current.question}
          </h3>

          <div className="grid grid-cols-2 gap-2 mb-3">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-green-50 hover:bg-green-100 p-2 rounded-md shadow-sm transition"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-16 h-16 object-contain mb-1"
                />
                <span className="font-semibold text-xs text-green-800">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          {feedback && (
            <p
              className={`text-sm font-bold text-center ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}

          {previousQuestions.length > 0 && (
            <div className="mt-3 border-t pt-2">
              <h3 className="text-black text-s font-bold mb-1">
                Previous Questions:
              </h3>
              <ul className="text-xs space-y-1">
                {previousQuestions.map((q, i) => (
                  <li key={i} className="text-black flex justify-between">
                    <span className="truncate flex-1">{q.question}</span>
                    <span className="ml-2 font-bold">{q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {level && gameOver && (
        <div className="bg-white p-4 rounded-lg shadow-lg text-center w-full max-w-sm">
          {showConfetti && (
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              recycle={false}
              numberOfPieces={500}
            />
          )}
          <h1 className="text-xl font-bold text-green-700 mb-2">
            🌼 Well done!
          </h1>
          <p className="text-sm mb-3">
            You scored <strong>{score}</strong> out of{" "}
            <strong>{questions.length}</strong>
          </p>
          <div className="mb-4 p-2 bg-yellow-50 rounded-lg">
            <p className="text-sm">You earned:</p>
            <div className="flex items-center justify-center">
              <img
                src="/assets/coin.png"
                alt="Coins"
                className="w-6 h-6 mr-1"
              />
              <span className="text-sm font-bold">{coinsEarned} coins</span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button
              onClick={restart}
              className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded-md font-bold text-sm"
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
    </div>
  );
};

export default PlantsGame;
