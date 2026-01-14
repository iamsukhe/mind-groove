import { useState } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const animalClassificationQuestions = {
  easy: [
    {
      question: "Which one is a bird?",
      imageOptions: [
        { src: "/assets/science/animals/bird.png", label: "Bird" },
        { src: "/assets/science/animals/fish.png", label: "Fish" },
        { src: "/assets/science/animals/frog.png", label: "Frog" },
      ],
      correctAnswer: "Bird",
      hint: "Look for the animal with feathers and wings.",
    },
    {
      question: "Which one is a mammal?",
      imageOptions: [
        { src: "/assets/science/animals/dog.png", label: "Dog" },
        { src: "/assets/science/animals/snail.png", label: "Snail" },
        { src: "/assets/science/animals/snake.png", label: "Snake" },
      ],
      correctAnswer: "Dog",
      hint: "Mammals have fur or hair and feed their babies milk.",
    },
    {
      question: "Which animal lays eggs?",
      imageOptions: [
        { src: "/assets/science/animals/chicken.png", label: "Chicken" },
        { src: "/assets/science/animals/cat.png", label: "Cat" },
        { src: "/assets/science/animals/dog.png", label: "Dog" },
      ],
      correctAnswer: "Chicken",
      hint: "Birds and reptiles typically lay eggs.",
    },
  ],
  medium: [
    {
      question: "Which is a reptile?",
      imageOptions: [
        { src: "/assets/science/animals/lizard.png", label: "Lizard" },
        { src: "/assets/science/animals/whale.png", label: "Whale" },
        { src: "/assets/science/animals/duck.png", label: "Duck" },
      ],
      correctAnswer: "Lizard",
      hint: "Reptiles have scales and are cold-blooded.",
    },
    {
      question: "Which is an amphibian?",
      imageOptions: [
        { src: "/assets/science/animals/frog.png", label: "Frog" },
        { src: "/assets/science/animals/dolphin.png", label: "Dolphin" },
        { src: "/assets/science/animals/fox.png", label: "Fox" },
      ],
      correctAnswer: "Frog",
      hint: "Amphibians can live both in water and on land.",
    },
    {
      question: "Which one breathes through gills?",
      imageOptions: [
        { src: "/assets/science/animals/fish.png", label: "Fish" },
        { src: "/assets/science/animals/lion.png", label: "Lion" },
        { src: "/assets/science/animals/bird.png", label: "Bird" },
      ],
      correctAnswer: "Fish",
      hint: "Animals that live underwater use gills to breathe.",
    },
  ],
  hard: [
    {
      question: "Which is an invertebrate?",
      imageOptions: [
        { src: "/assets/science/animals/octopus.png", label: "Octopus" },
        { src: "/assets/science/animals/cow.png", label: "Cow" },
        { src: "/assets/science/animals/crocodile.png", label: "Crocodile" },
      ],
      correctAnswer: "Octopus",
      hint: "Invertebrates don't have a backbone or spinal column.",
    },
    {
      question: "Which animal is warm-blooded?",
      imageOptions: [
        { src: "/assets/science/animals/bat.png", label: "Bat" },
        { src: "/assets/science/animals/turtle.png", label: "Turtle" },
        { src: "/assets/science/animals/frog.png", label: "Frog" },
      ],
      correctAnswer: "Bat",
      hint: "Mammals and birds are warm-blooded.",
    },
    {
      question: "Which one is a vertebrate?",
      imageOptions: [
        { src: "/assets/science/animals/shark.png", label: "Shark" },
        { src: "/assets/science/animals/spider.png", label: "Spider" },
        { src: "/assets/science/animals/starfish.png", label: "Starfish" },
      ],
      correctAnswer: "Shark",
      hint: "Vertebrates have a backbone or spinal column.",
    },
  ],
};

const AnimalClassificationGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinRewardAmount, setCoinRewardAmount] = useState(0);

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });

  const shuffleArray = (arr) => [...arr].sort(() => Math.random() - 0.5);

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(shuffleArray(animalClassificationQuestions[selectedLevel]));
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setShowInstructions(false);
    setShowConfetti(false);
    setShowCoinReward(false);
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
        // Calculate coin reward based on performance
        const reward = Math.floor(
          (score / questions.length) *
            (level === "easy" ? 5 : level === "medium" ? 10 : 15)
        );
        setCoinRewardAmount(reward);
        setCoinCount(coinCount + reward);
        setShowConfetti(true);
        setShowCoinReward(true);
        setGameOver(true);

        // Hide confetti after 5 seconds
        setTimeout(() => {
          setShowConfetti(false);
        }, 5000);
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
  };

  const current = questions[currentQ];

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-green-100 to-emerald-200 flex items-center justify-center p-6 relative">
      {/* Confetti celebration */}
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      {/* Exit Button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-8 h-8" />
      </button>

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-emerald-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-emerald-100 text-emerald-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Look at the animal question carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-emerald-100 text-emerald-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the picture that answers the question.
              </p>
              <p className="flex items-start">
                <span className="bg-emerald-100 text-emerald-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                You'll see if you're right or wrong.
              </p>
              <p className="flex items-start">
                <span className="bg-emerald-100 text-emerald-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-emerald-100 text-emerald-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Earn coins for correct answers! (Easy: 5, Medium: 10, Hard: 15
                max)
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Level Selection */}
      {!level && !showInstructions && (
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold text-emerald-700 mb-4">
            🐾 Animal Classification
          </h2>
          <p className="text-gray-600 mb-4">Choose your level:</p>
          <div className="flex flex-col gap-3 mb-4">
            <button
              onClick={() => startGame("easy")}
              className="bg-green-400 hover:bg-green-500 text-white py-2 rounded-lg font-semibold"
            >
              Easy (5 coins max)
            </button>
            <button
              onClick={() => startGame("medium")}
              className="bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold"
            >
              Medium (10 coins max)
            </button>
            <button
              onClick={() => startGame("hard")}
              className="bg-red-400 hover:bg-red-500 text-white py-2 rounded-lg font-semibold"
            >
              Hard (15 coins max)
            </button>
          </div>
          <button
            onClick={() => setShowInstructions(true)}
            className="text-emerald-500 underline text-sm"
          >
            How to Play
          </button>
        </div>
      )}

      {/* Gameplay */}
      {level && !gameOver && (
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-xl text-center">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">
              Question {currentQ + 1} of {questions.length}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                Score: {score}
              </span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-emerald-500 h-2 rounded-full"
              style={{
                width: `${((currentQ + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-emerald-800 mb-4">
            {current.question}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 justify-center mb-4">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-emerald-50 hover:bg-emerald-100 p-2 rounded-lg shadow-md transition"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-16 h-16 object-contain mb-2"
                />
                <span className="font-medium text-xs text-emerald-800">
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
                  : "text-emerald-600 bg-emerald-100 hover:bg-emerald-200"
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
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full relative">
          {showCoinReward && (
            <div className="absolute -top-3 -right-3 bg-yellow-200 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center animate-bounce">
              <span className="font-bold text-yellow-800 text-sm mr-1">
                +{coinRewardAmount}
              </span>
              <img src="/assets/coin.png" alt="Coin" className="w-5 h-5" />
            </div>
          )}

          <h1 className="text-3xl font-bold text-emerald-700 mb-4">
            {score === questions.length ? "🦉 Perfect Score!" : "🐾 Great job!"}
          </h1>
          <div className="mb-6">
            <p className="text-xl mb-2">
              You got <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong> correct!
            </p>
            <p className="text-lg font-bold text-yellow-600 mb-3">
              You earned {coinRewardAmount} coins!
            </p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${(score / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={restart}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg text-lg font-semibold"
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

export default AnimalClassificationGame;
