import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

// 2D Shape data
const shapesData = [
  { id: 1, name: "Circle", sides: "infinite" },
  { id: 2, name: "Square", sides: 4 },
  { id: 3, name: "Triangle", sides: 3 },
  { id: 4, name: "Rectangle", sides: 4 },
  { id: 5, name: "Pentagon", sides: 5 },
  { id: 6, name: "Hexagon", sides: 6 },
  { id: 7, name: "Oval", sides: "infinite" },
  { id: 8, name: "Rhombus", sides: 4 },
  { id: 9, name: "Star", sides: 10 },
  { id: 10, name: "Trapezoid", sides: 4 },
  { id: 11, name: "Octagon", sides: 8 },
];

const ShapesGame = ({ onExit, coinCount, setCoinCount }) => {
  const [gameType, setGameType] = useState(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [currentShapes, setCurrentShapes] = useState([]);
  const [targetShape, setTargetShape] = useState(null);
  const [gameComplete, setGameComplete] = useState(false);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const totalQuestions = 5;
  const [successSound, setSuccessSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [soundsLoaded, setSoundsLoaded] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinRewardAmount, setCoinRewardAmount] = useState(0);

  // Initialize sounds
  useEffect(() => {
    let success, wrong, calm;
    let soundLoadCount = 0;

    const handleSoundLoad = () => {
      soundLoadCount++;
      if (soundLoadCount === 3) setSoundsLoaded(true);
    };

    try {
      success = new Howl({
        src: ["/sounds/success.mp3"],
        volume: 0.4,
        onload: handleSoundLoad,
        onloaderror: () => {
          console.warn("Failed to load success sound");
          handleSoundLoad();
        },
      });

      wrong = new Howl({
        src: ["/sounds/wrong.mp3"],
        volume: 0.3,
        onload: handleSoundLoad,
        onloaderror: () => {
          console.warn("Failed to load wrong sound");
          handleSoundLoad();
        },
      });

      calm = new Howl({
        src: ["/sounds/calm.mp3"],
        volume: 0.2,
        loop: true,
        onload: handleSoundLoad,
        onloaderror: () => {
          console.warn("Failed to load background sound");
          handleSoundLoad();
        },
      });

      setSuccessSound(success);
      setWrongSound(wrong);
      calm.play();

      return () => {
        success.unload();
        wrong.unload();
        calm.unload();
      };
    } catch (error) {
      console.error("Error initializing sounds:", error);
      setSoundsLoaded(true);
    }
  }, []);

  // Load shapes when game type changes
  useEffect(() => {
    if (gameType) {
      setIsLoading(true);
      loadShapes();
    }
  }, [gameType]);

  const loadShapes = () => {
    const shuffled = [...shapesData].sort(() => Math.random() - 0.5);
    const selectedShapes = shuffled.slice(0, 4);

    setCurrentShapes(selectedShapes);
    setTargetShape(
      selectedShapes[Math.floor(Math.random() * selectedShapes.length)]
    );
    setFeedback("");
    setIsCorrect(null);
    setIsLoading(false);
  };

  const handleShapeSelect = (selectedShape) => {
    if (!selectedShape || !targetShape || !soundsLoaded) return;

    let isAnswerCorrect = false;

    if (gameType === "name") {
      isAnswerCorrect = selectedShape.id === targetShape.id;
    } else if (gameType === "sides") {
      isAnswerCorrect = selectedShape.sides === targetShape.sides;
    }

    if (isAnswerCorrect) {
      try {
        successSound?.play();
      } catch (error) {
        console.error("Error playing success sound:", error);
      }
      setScore(score + 1);
      setFeedback(
        gameType === "name"
          ? `🎉 Correct! It's a ${targetShape.name}!`
          : `🎉 Correct! It has ${targetShape.sides} sides!`
      );
      setIsCorrect(true);
    } else {
      try {
        wrongSound?.play();
      } catch (error) {
        console.error("Error playing wrong sound:", error);
      }
      setFeedback(
        gameType === "name"
          ? `❌ That's a ${selectedShape.name}. Try again!`
          : `❌ That shape has ${selectedShape.sides} sides. Try again!`
      );
      setIsCorrect(false);
    }

    setQuestionsAnswered(questionsAnswered + 1);
    if (questionsAnswered + 1 >= totalQuestions) {
      // Calculate coin reward based on performance
      const reward = Math.floor((score + (isAnswerCorrect ? 1 : 0)) * 2);
      setCoinRewardAmount(reward);
      setCoinCount(coinCount + reward);
      setShowConfetti(true);
      setShowCoinReward(true);
      setGameComplete(true);

      // Hide confetti after 5 seconds
      setTimeout(() => {
        setShowConfetti(false);
      }, 5000);
    } else {
      setTimeout(() => {
        setIsLoading(true);
        loadShapes();
      }, 2000);
    }
  };

  const resetGame = () => {
    setScore(0);
    setQuestionsAnswered(0);
    setGameComplete(false);
    setIsLoading(true);
    setShowConfetti(false);
    setShowCoinReward(false);
    loadShapes();
  };

  const render2DShape = (shape) => {
    if (!shape) return null;

    const shapeColors = {
      Circle: "#FF6B6B",
      Square: "#4ECDC4",
      Triangle: "#FFE66D",
      Rectangle: "#A5FFD6",
      Pentagon: "#FF9F1C",
      Hexagon: "#2EC4B6",
      Oval: "#E71D36",
      Rhombus: "#011627",
      Star: "#FFD166",
      Trapezoid: "#7209B7",
      Octagon: "#3A86FF",
    };

    const shapeStyle = {
      width: "100px",
      height: "100px",
      margin: "10px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      transition: "transform 0.3s ease",
      "&:hover": {
        transform: "scale(1.05)",
      },
      "@media (max-width: 640px)": {
        width: "80px",
        height: "80px",
      },
    };

    switch (shape.name) {
      case "Circle":
        return (
          <div
            style={{
              ...shapeStyle,
              borderRadius: "50%",
              backgroundColor: shapeColors.Circle,
            }}
          />
        );
      case "Square":
        return (
          <div style={{ ...shapeStyle, backgroundColor: shapeColors.Square }} />
        );
      case "Triangle":
        return (
          <div
            style={{
              ...shapeStyle,
              width: 0,
              height: 0,
              backgroundColor: "transparent",
              borderLeft: "50px solid transparent",
              borderRight: "50px solid transparent",
              borderBottom: `100px solid ${shapeColors.Triangle}`,
            }}
          />
        );
      case "Rectangle":
        return (
          <div
            style={{
              ...shapeStyle,
              width: "150px",
              backgroundColor: shapeColors.Rectangle,
            }}
          />
        );
      case "Pentagon":
        return (
          <div
            style={{
              ...shapeStyle,
              clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
              backgroundColor: shapeColors.Pentagon,
            }}
          />
        );
      case "Hexagon":
        return (
          <div
            style={{
              ...shapeStyle,
              clipPath:
                "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
              backgroundColor: shapeColors.Hexagon,
            }}
          />
        );
      case "Oval":
        return (
          <div
            style={{
              ...shapeStyle,
              borderRadius: "50%",
              width: "150px",
              backgroundColor: shapeColors.Oval,
            }}
          />
        );
      case "Rhombus":
        return (
          <div
            style={{
              ...shapeStyle,
              transform: "rotate(45deg)",
              backgroundColor: shapeColors.Rhombus,
            }}
          />
        );
      case "Star":
        return (
          <div
            style={{
              ...shapeStyle,
              clipPath:
                "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)",
              backgroundColor: shapeColors.Star,
            }}
          />
        );
      case "Trapezoid":
        return (
          <div
            style={{
              ...shapeStyle,
              width: "120px",
              height: "0",
              borderBottom: `100px solid ${shapeColors.Trapezoid}`,
              borderLeft: "30px solid transparent",
              borderRight: "30px solid transparent",
            }}
          />
        );
      case "Octagon":
        return (
          <div
            style={{
              ...shapeStyle,
              clipPath:
                "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
              backgroundColor: shapeColors.Octagon,
            }}
          />
        );
      default:
        return (
          <div style={{ ...shapeStyle, backgroundColor: "#888" }}>
            {shape.name}
          </div>
        );
    }
  };

  const InstructionModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
          aria-label="Close instructions"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          How to Play the Shapes Game
        </h2>

        <div className="space-y-4 mb-8">
          <div className="flex items-start">
            <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="text-black font-bold text-lg">Game Types</h3>
              <p className="text-gray-700">
                Choose between two game types:
                <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded ml-2">
                  Name of Shape
                </span>
                or
                <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded mx-2">
                  Sides of Shape
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="text-black font-bold text-lg">Playing the Game</h3>
              <p className="text-gray-700">
                Look at the question and find the matching shape. Click on the
                shape you think is correct.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="text-black font-bold text-lg">Rewards</h3>
              <p className="text-gray-700">
                Earn coins for correct answers! The better you do, the more
                coins you get.
                <div className="flex items-center mt-2">
                  <img
                    src="/assets/coin.png"
                    alt="Coin"
                    className="w-6 h-6 mr-2"
                  />
                  <span className="font-bold text-yellow-600">
                    +2 coins per correct answer
                  </span>
                </div>
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="bg-blue-100 text-blue-800 rounded-full w-8 h-8 flex items-center justify-center mr-4 mt-1 flex-shrink-0">
              4
            </div>
            <div>
              <h3 className="text-black font-bold text-lg">Game Completion</h3>
              <p className="text-gray-700">
                After {totalQuestions} questions, you'll see your score and
                coins earned. You can play again or choose a different game
                type.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-lg"
          >
            I Understand, Let's Play!
          </button>
        </div>
      </div>
    </div>
  );

  if (!gameType) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        {showInstructions && (
          <InstructionModal onClose={() => setShowInstructions(false)} />
        )}

        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <h1 className="text-3xl font-bold text-blue-700 mb-6">
            Shape Recognition Game
          </h1>
          <p className="text-black text-xl mb-8">Select a game type:</p>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setGameType("name")}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-xl font-bold transition-colors"
              aria-label="Play Name of Shape game"
            >
              Name of Shape
            </button>
            <button
              onClick={() => setGameType("sides")}
              className="px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-xl font-bold transition-colors"
              aria-label="Play Sides of Shape game"
            >
              Sides of Shape
            </button>
          </div>

          <button
            onClick={() => setShowInstructions(true)}
            className="mt-6 text-blue-600 hover:text-blue-800 underline text-lg"
            aria-label="Show instructions"
          >
            Show Instructions Again
          </button>
        </div>
      </div>
    );
  }

  if (gameComplete) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
        {showConfetti && (
          <Confetti
            width={window.innerWidth}
            height={window.innerHeight}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full relative">
          {showCoinReward && (
            <div className="absolute -top-4 -right-4 bg-yellow-200 border-2 border-yellow-400 rounded-full px-4 py-2 flex items-center animate-bounce">
              <span className="font-bold text-yellow-800 mr-1">
                +{coinRewardAmount}
              </span>
              <img src="/assets/coin.png" alt="Coin" className="w-6 h-6" />
            </div>
          )}

          <h1 className="text-3xl font-bold text-blue-700 mb-4">
            {score >= totalQuestions * 0.8
              ? "🎉 Amazing Job!"
              : score >= totalQuestions * 0.5
              ? "👍 Great Effort!"
              : "🌟 Keep Practicing!"}
          </h1>
          <p className="text-xl mb-6">
            You completed all {totalQuestions} questions!
          </p>
          <div className="flex justify-center mb-6">
            <div
              className={`text-4xl font-bold p-4 rounded-full ${
                score === totalQuestions
                  ? "bg-green-100 text-green-800"
                  : score >= totalQuestions * 0.7
                  ? "bg-blue-100 text-blue-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
              aria-label={`Score: ${score} out of ${totalQuestions}`}
            >
              {score}/{totalQuestions}
            </div>
          </div>
          <div className="mb-8">
            <p className="text-lg font-bold text-yellow-600">
              You earned {coinRewardAmount} coins!
            </p>
            {score === totalQuestions ? (
              <p className="text-green-600 font-semibold mt-2">
                Perfect score! You're a shapes expert!
              </p>
            ) : score >= totalQuestions * 0.7 ? (
              <p className="text-blue-600 font-semibold mt-2">
                You're doing great! Keep it up!
              </p>
            ) : (
              <p className="text-yellow-600 font-semibold mt-2">
                Good try! You'll do even better next time!
              </p>
            )}
          </div>
          <div className="flex flex-col gap-4">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-lg transition-colors"
              aria-label="Play again"
            >
              🔁 Play Again
            </button>
            <button
              onClick={() => setGameType(null)}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-bold text-lg transition-colors"
              aria-label="Choose different game type"
            >
              Choose Different Game Type
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center p-6 relative">
      {/* Confetti celebration */}
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      {/* Coin count display */}
      <div className="absolute top-4 right-16 bg-yellow-100 border-2 border-yellow-400 rounded-full px-4 py-2 flex items-center shadow-md">
        <img src="/assets/coin.png" alt="Coins" className="w-6 h-6 mr-2" />
        <span className="font-bold text-yellow-800">{coinCount}</span>
      </div>

      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
        aria-label="Exit game"
      >
        <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setShowInstructions(true);
        }}
        className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:scale-105 transition z-50"
        aria-label="Show instructions"
      >
        ⁉️
      </button>

      {showInstructions && (
        <InstructionModal onClose={() => setShowInstructions(false)} />
      )}

      <div className="max-w-2xl w-full bg-white p-8 rounded-xl shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-2">
          <h1 className="text-2xl font-bold text-blue-800 text-center sm:text-left">
            {isLoading
              ? "Loading..."
              : gameType === "name"
              ? `Find the ${targetShape?.name}`
              : `Find the shape with ${targetShape?.sides} sides`}
          </h1>
          <div className="text-lg font-semibold text-black whitespace-nowrap">
            Question: {questionsAnswered + 1}/{totalQuestions} • Score: {score}
          </div>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
          <div
            className="bg-blue-500 h-4 rounded-full transition-all duration-500"
            style={{
              width: `${
                ((questionsAnswered + (isCorrect ? 1 : 0)) / totalQuestions) *
                100
              }%`,
            }}
          ></div>
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {currentShapes.map((shape) => (
                <button
                  key={shape.id}
                  onClick={() => handleShapeSelect(shape)}
                  className={`p-4 rounded-lg border-2 ${
                    isCorrect &&
                    ((gameType === "name" && shape.id === targetShape.id) ||
                      (gameType === "sides" &&
                        shape.sides === targetShape.sides))
                      ? "border-green-500 bg-green-50"
                      : isCorrect === false && shape.id === targetShape.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-transparent bg-gray-50 hover:bg-gray-100"
                  } transition-all flex flex-col items-center focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  aria-label={`Shape: ${shape.name} with ${shape.sides} sides`}
                >
                  {render2DShape(shape)}
                  <span className="mt-2 text-sm text-gray-600">
                    {shape.name}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="level-selector bg-gray-100 p-2 rounded-lg">
                <span className="text-black mr-2 font-medium">Game Type:</span>
                {["name", "sides"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setGameType(type)}
                    className={`px-3 py-1 rounded-md mx-1 ${
                      gameType === type
                        ? type === "name"
                          ? "bg-purple-500 text-white"
                          : "bg-teal-500 text-white"
                        : "bg-gray-200 hover:bg-gray-300"
                    } transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500`}
                    aria-label={`Switch to ${type} game`}
                  >
                    {type === "name" ? "Name" : "Sides"}
                  </button>
                ))}
              </div>

              {feedback && (
                <div
                  className={`p-3 rounded-lg text-center md:text-left ${
                    isCorrect
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                  role="alert"
                >
                  <p className="font-medium">{feedback}</p>
                  {isCorrect && (
                    <p className="text-sm mt-1">Great job! Keep going!</p>
                  )}
                  {!isCorrect && (
                    <p className="text-sm mt-1">You can try again!</p>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShapesGame;
