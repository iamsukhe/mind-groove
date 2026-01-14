import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const GeometryAnglesSymmetry = ({ onExit, coinCount, setCoinCount }) => {
  const angleQuestions = [
    {
      angle: 90,
      type: "right",
      label: "Right Angle (90°)",
      hint: "A right angle forms a perfect L-shape and measures exactly 90 degrees.",
    },
    {
      angle: 45,
      type: "acute",
      label: "Acute Angle (<90°)",
      hint: "Acute angles are smaller than 90 degrees and appear more 'closed' than right angles.",
    },
    {
      angle: 120,
      type: "obtuse",
      label: "Obtuse Angle (>90°)",
      hint: "Obtuse angles are larger than 90 degrees but smaller than 180 degrees, appearing more 'open'.",
    },
    {
      angle: 30,
      type: "acute",
      label: "Acute Angle (<90°)",
      hint: "This angle is less than 90 degrees - compare it to a right angle to see the difference.",
    },
    {
      angle: 135,
      type: "obtuse",
      label: "Obtuse Angle (>90°)",
      hint: "Notice how this angle is wider than a right angle but doesn't form a straight line.",
    },
  ];

  const symmetryShapes = [
    {
      shape: "square",
      lines: 4,
      label: "Square (4 lines)",
      hint: "Squares have symmetry lines through opposite corners and midpoints of opposite sides.",
    },
    {
      shape: "rectangle",
      lines: 2,
      label: "Rectangle (2 lines)",
      hint: "Rectangles only have symmetry lines through the midpoints of opposite sides.",
    },
    {
      shape: "triangle",
      lines: 3,
      label: "Equilateral Triangle (3 lines)",
      hint: "Each symmetry line goes from a corner to the midpoint of the opposite side.",
    },
    {
      shape: "pentagon",
      lines: 5,
      label: "Regular Pentagon (5 lines)",
      hint: "Each symmetry line connects a corner with the midpoint of the opposite side.",
    },
    {
      shape: "hexagon",
      lines: 6,
      label: "Regular Hexagon (6 lines)",
      hint: "Hexagons have symmetry lines through opposite corners and midpoints of opposite sides.",
    },
  ];

  const [gameMode, setGameMode] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [clickSound, setClickSound] = useState(null);
  const [successSound, setSuccessSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinRewardAmount, setCoinRewardAmount] = useState(0);

  useEffect(() => {
    const click = new Howl({ src: ["/assets/audio/click.mp3"], volume: 0.4 });
    const success = new Howl({
      src: ["/assets/audio/success.mp3"],
      volume: 0.6,
    });
    const wrong = new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 });

    setClickSound(click);
    setSuccessSound(success);
    setWrongSound(wrong);

    return () => {
      click.unload();
      success.unload();
      wrong.unload();
    };
  }, []);

  const handleAnswer = (selectedType) => {
    clickSound?.play();

    if (gameMode === "angles") {
      const correctType = angleQuestions[currentQuestion].type;
      if (selectedType === correctType) {
        successSound?.play();
        setScore(score + 1);
        setFeedback(`Correct! ${angleQuestions[currentQuestion].label}`);
        setShowSuccess(true);
        setPreviousQuestions([
          ...previousQuestions,
          {
            question: `Identify the ${angleQuestions[currentQuestion].label}`,
            answer: correctType,
          },
        ]);
        setTimeout(() => {
          nextQuestion(angleQuestions.length);
        }, 1500);
      } else {
        wrongSound?.play();
        setFeedback(`Try again! This is a ${correctType} angle`);
      }
    } else {
      const correctLines = symmetryShapes[currentQuestion].lines;
      if (Number(selectedType) === correctLines) {
        successSound?.play();
        setScore(score + 1);
        setFeedback(`Correct! ${symmetryShapes[currentQuestion].label}`);
        setShowSuccess(true);
        setPreviousQuestions([
          ...previousQuestions,
          {
            question: `Lines of symmetry for ${symmetryShapes[currentQuestion].shape}`,
            answer: correctLines,
          },
        ]);
        setTimeout(() => {
          nextQuestion(symmetryShapes.length);
        }, 1500);
      } else {
        wrongSound?.play();
        setFeedback(
          `Try again! This shape has ${correctLines} lines of symmetry`
        );
      }
    }
  };

  const nextQuestion = (totalLength) => {
    if (currentQuestion + 1 < totalLength) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate coin reward based on performance
      const reward = Math.floor(
        (score / totalLength) * (gameMode === "angles" ? 10 : 15)
      );
      setCoinRewardAmount(reward);
      setCoinCount(coinCount + reward);
      setShowConfetti(true);
      setShowCoinReward(true);
      setGameCompleted(true);

      // Hide confetti after 5 seconds
      setTimeout(() => {
        setShowConfetti(false);
      }, 5000);
    }
    setFeedback("");
    setShowSuccess(false);
    setShowHint(false);
    setRotation(0);
    setFlipped(false);
  };

  const resetGame = () => {
    setGameMode(null);
    setCurrentQuestion(0);
    setScore(0);
    setGameCompleted(false);
    setRotation(0);
    setFlipped(false);
    setPreviousQuestions([]);
    setShowConfetti(false);
    setShowCoinReward(false);
  };

  const rotateShape = () => {
    clickSound?.play();
    setRotation((prev) => (prev + 45) % 360);
  };

  const flipShape = () => {
    clickSound?.play();
    setFlipped((prev) => !prev);
  };

  const renderAngle = (degrees) => {
    const radius = 30;
    const startX = 80;
    const startY = 80;
    const endX = startX + radius * Math.cos((degrees * Math.PI) / 180);
    const endY = startY - radius * Math.sin((degrees * Math.PI) / 180);
    const largeArcFlag = degrees > 180 ? 1 : 0;

    return (
      <div className="relative w-40 h-40 mx-auto">
        {/* Base line */}
        <div className="absolute top-1/2 left-1/2 w-20 h-1 bg-black transform -translate-x-1/2 -translate-y-1/2" />
        {/* Rotated line */}
        <div
          className="absolute top-1/2 left-1/2 w-20 h-1 bg-black origin-left"
          style={{
            transform: `rotate(-${degrees}deg)`,
            transformOrigin: "left center",
          }}
        />
        {/* Vertex */}
        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
        {/* SVG Arc */}
        <svg className="absolute top-0 left-0 w-full h-full">
          <path
            d={`M ${startX} ${startY} 
              L ${startX + radius} ${startY}
              A ${radius} ${radius} 0 ${largeArcFlag} 0 ${endX} ${endY}
              Z`}
            fill="rgba(255,0,0,0.2)"
            stroke="red"
            strokeWidth="1"
          />
        </svg>
      </div>
    );
  };

  const renderShape = (shape) => {
    const style = {
      transform: `rotate(${rotation}deg) scaleX(${flipped ? -1 : 1})`,
      transition: "transform 0.3s ease",
    };

    switch (shape) {
      case "square":
        return (
          <div
            className="w-32 h-32 bg-blue-400 border-4 border-blue-600"
            style={style}
          />
        );
      case "rectangle":
        return (
          <div
            className="w-40 h-24 bg-green-400 border-4 border-green-600"
            style={style}
          />
        );
      case "triangle":
        return (
          <svg width="120" height="120" style={style}>
            <polygon
              points="60,10 110,110 10,110"
              fill="#ffeb3b"
              stroke="#fbc02d"
              strokeWidth="4"
            />
          </svg>
        );
      case "pentagon":
        return (
          <svg width="120" height="120" style={style}>
            <polygon
              points="60,10 110,45 90,110 30,110 10,45"
              fill="#ce93d8"
              stroke="#8e24aa"
              strokeWidth="4"
            />
          </svg>
        );
      case "hexagon":
        return (
          <svg width="120" height="120" style={style}>
            <polygon
              points="60,10 105,35 105,85 60,110 15,85 15,35"
              fill="#ffb74d"
              stroke="#fb8c00"
              strokeWidth="4"
            />
          </svg>
        );
      default:
        return null;
    }
  };

  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center p-4">
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <h1 className="text-xl font-bold text-blue-800 mb-3">
            Geometry Adventure Guide
          </h1>

          <div className="text-sm space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            <div className="bg-blue-50 p-3 rounded-lg">
              <h2 className="font-bold text-blue-800 mb-1">🎯 How To Play:</h2>
              <ol className="text-black list-decimal pl-4 space-y-1">
                <li>Choose between Angle Recognition or Shape Symmetry</li>
                <li>For angles: Identify if they're acute, right, or obtuse</li>
                <li>For shapes: Count their lines of symmetry</li>
                <li>Use hints if you need help</li>
                <li>Complete all questions to unlock your geometry mastery!</li>
              </ol>
            </div>

            <div className="bg-green-50 p-3 rounded-lg">
              <h2 className="font-bold text-green-800 mb-1">
                🌟 Coin Rewards:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>Angle Game: Earn up to 10 coins</li>
                <li>Symmetry Game: Earn up to 15 coins</li>
                <li>The better you perform, the more coins you earn!</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-3 rounded-lg">
              <h2 className="font-bold text-yellow-800 mb-1">
                🌈 Game Features:
              </h2>
              <ul className="text-black list-disc pl-4 space-y-1">
                <li>5 angle questions and 5 shape questions</li>
                <li>Visual aids to help understand concepts</li>
                <li>Instant feedback on your answers</li>
                <li>Progress tracking</li>
                <li>Helpful hints available</li>
              </ul>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-sm"
          >
            Start Geometry Adventure
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-4">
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
      <div className="absolute top-3 right-3 bg-yellow-100 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center shadow-md">
        <img src="/assets/coin.png" alt="Coins" className="w-5 h-5 mr-1" />
        <span className="font-bold text-yellow-800 text-sm">{coinCount}</span>
      </div>

      <button
        onClick={onExit}
        className="absolute top-3 left-3 bg-white p-1.5 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-7 h-7" />
      </button>

      {!gameMode && (
        <div className="bg-white p-6 rounded-lg shadow-lg text-center w-full max-w-sm">
          <h1 className="text-xl font-bold mb-4 text-blue-800">
            Geometry Adventure
          </h1>
          <div className="flex flex-col gap-3">
            <button
              onClick={() => setGameMode("angles")}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-bold text-sm"
            >
              Angle Recognition (10 coins max)
            </button>
            <button
              onClick={() => setGameMode("symmetry")}
              className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg font-bold text-sm"
            >
              Shape Symmetry (15 coins max)
            </button>
          </div>
        </div>
      )}

      {gameMode === "angles" && !gameCompleted && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-blue-800">
              Angle Recognition
            </h2>
            <span className="text-black text-xs bg-gray-100 px-2 py-1 rounded">
              Q: {currentQuestion + 1}/{angleQuestions.length}
            </span>
          </div>

          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold">Score: {score}</span>
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-xs text-blue-800">
                {angleQuestions[currentQuestion].hint}
              </p>
            </div>
          )}

          <div className="flex flex-col items-center mb-4">
            {renderAngle(angleQuestions[currentQuestion].angle)}
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            {["acute", "right", "obtuse"].map((type) => (
              <button
                key={type}
                onClick={() => handleAnswer(type)}
                className="px-2 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-md text-xs font-bold capitalize"
              >
                {type} angle
              </button>
            ))}
          </div>

          {feedback && (
            <p
              className={`mt-2 text-xs font-bold text-center ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}

          {showSuccess && (
            <p className="text-sm text-green-600 font-bold text-center animate-bounce mt-2">
              Great job! 🎉
            </p>
          )}

          {previousQuestions.length > 0 && (
            <div className="mt-3 border-t pt-2">
              <h3 className="text-xs font-bold mb-1">Previous Questions:</h3>
              <ul className="text-xs space-y-1">
                {previousQuestions.map((q, i) => (
                  <li key={i} className="flex justify-between">
                    <span className="truncate flex-1">{q.question}</span>
                    <span className="ml-2 font-bold">{q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {gameMode === "symmetry" && !gameCompleted && (
        <div className="bg-white p-4 rounded-lg shadow-lg w-full max-w-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-bold text-blue-800">Shape Symmetry</h2>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
              Q: {currentQuestion + 1}/{symmetryShapes.length}
            </span>
          </div>

          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold">Score: {score}</span>
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>

          {showHint && (
            <div className="bg-blue-50 p-2 rounded-md mb-3">
              <p className="text-xs text-blue-800">
                {symmetryShapes[currentQuestion].hint}
              </p>
            </div>
          )}

          <div className="flex flex-col items-center mb-4">
            <div className="mb-3">
              {renderShape(symmetryShapes[currentQuestion].shape)}
            </div>
            <div className="flex gap-2">
              <button
                onClick={rotateShape}
                className="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded-md text-xs"
              >
                Rotate ↻
              </button>
              <button
                onClick={flipShape}
                className="px-3 py-1 bg-blue-400 hover:bg-blue-500 text-white rounded-md text-xs"
              >
                Flip ↔
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-3">
            {[1, 2, 3, 4, 5, 6]
              .filter(
                (n) =>
                  n <=
                  (symmetryShapes[currentQuestion].shape === "hexagon" ? 6 : 5)
              )
              .map((num) => (
                <button
                  key={num}
                  onClick={() => handleAnswer(num)}
                  className="px-2 py-2 bg-teal-400 hover:bg-teal-500 text-white rounded-md text-xs font-bold"
                >
                  {num}
                </button>
              ))}
          </div>

          {feedback && (
            <p
              className={`mt-2 text-xs font-bold text-center ${
                feedback.includes("Correct") ? "text-green-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          )}

          {showSuccess && (
            <p className="text-sm text-green-600 font-bold text-center animate-bounce mt-2">
              Perfect! ✨
            </p>
          )}

          {previousQuestions.length > 0 && (
            <div className="mt-3 border-t pt-2">
              <h3 className="text-xs font-bold mb-1">Previous Questions:</h3>
              <ul className="text-xs space-y-1">
                {previousQuestions.map((q, i) => (
                  <li key={i} className="flex justify-between">
                    <span className="truncate flex-1">{q.question}</span>
                    <span className="ml-2 font-bold">{q.answer}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {gameCompleted && (
        <div className="bg-white p-4 rounded-lg shadow-lg text-center w-full max-w-sm relative">
          {showCoinReward && (
            <div className="absolute -top-3 -right-3 bg-yellow-200 border-2 border-yellow-400 rounded-full px-3 py-1 flex items-center animate-bounce">
              <span className="font-bold text-yellow-800 text-sm mr-1">
                +{coinRewardAmount}
              </span>
              <img src="/assets/coin.png" alt="Coin" className="w-5 h-5" />
            </div>
          )}

          <h1 className="text-xl font-bold mb-2 text-green-600">
            🎉 Geometry Master!
          </h1>
          <p className="text-sm mb-3">
            You scored {score}/
            {gameMode === "angles"
              ? angleQuestions.length
              : symmetryShapes.length}
          </p>
          <p className="text-sm mb-3 font-bold text-yellow-600">
            You earned {coinRewardAmount} coins!
          </p>
          <div className="flex flex-col gap-2">
            <button
              onClick={resetGame}
              className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-md font-bold text-sm"
            >
              Play Again
            </button>
            <button
              onClick={() => setGameMode(null)}
              className="w-full py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-md font-bold text-sm"
            >
              Choose Another Game
            </button>
          </div>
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

export default GeometryAnglesSymmetry;
