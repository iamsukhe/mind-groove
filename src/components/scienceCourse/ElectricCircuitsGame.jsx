import { useState, useEffect } from "react";
import { Howl } from "howler";
import confetti from "canvas-confetti";

const circuitQuestionBank = {
  easy: [
    {
      question: "Which circuit will light the bulb?",
      imageOptions: [
        {
          src: "/assets/science/electricity/circuit_closed.png",
          label: "Closed Circuit",
        },
        {
          src: "/assets/science/electricity/circuit_open.png",
          label: "Open Circuit",
        },
        {
          src: "/assets/science/electricity/disconnected.png",
          label: "Disconnected",
        },
      ],
      correctAnswer: "Closed Circuit",
      hint: "Look for a complete loop with no breaks.",
    },
    {
      question: "What happens when the switch is open?",
      imageOptions: [
        {
          src: "/assets/science/electricity/light_off.png",
          label: "Bulb is off",
        },
        {
          src: "/assets/science/electricity/light_on.png",
          label: "Bulb is on",
        },
        { src: "/assets/science/electricity/sparks.png", label: "It sparks" },
      ],
      correctAnswer: "Bulb is off",
      hint: "Electricity can't flow when there's a gap.",
    },
    {
      question: "Which item can complete a circuit?",
      imageOptions: [
        {
          src: "/assets/science/electricity/spoon.png",
          label: "Metal Spoon",
        },
        {
          src: "/assets/science/electricity/ruler.png",
          label: "Plastic Ruler",
        },
        {
          src: "/assets/science/electricity/wood.png",
          label: "Wooden Stick",
        },
      ],
      correctAnswer: "Metal Spoon",
      hint: "Metals usually let electricity pass through.",
    },
    {
      question: "What does a battery do in a circuit?",
      imageOptions: [
        {
          src: "/assets/science/electricity/circuit_closed.png",
          label: "Provide power",
        },
        { src: "/assets/science/electricity/heat.png", label: "Create heat" },
        {
          src: "/assets/science/electricity/circuit_closed.png",
          label: "Turn off circuit",
        },
      ],
      correctAnswer: "Provide power",
      hint: "It's the energy source for the circuit.",
    },
    {
      question: "Which object is NOT part of a simple circuit?",
      imageOptions: [
        { src: "/assets/science/electricity/light_on.png", label: "Bulb" },
        { src: "/assets/science/electricity/battery.png", label: "Battery" },
        { src: "/assets/science/electricity/apple.png", label: "Apple" },
      ],
      correctAnswer: "Apple",
      hint: "Think about what's needed for electricity to flow.",
    },
    {
      question: "Which one is used to connect parts in a circuit?",
      imageOptions: [
        { src: "/assets/science/electricity/wire.png", label: "Wire" },
        { src: "/assets/science/electricity/tape.png", label: "Tape" },
        { src: "/assets/science/electricity/pen.png", label: "Pen" },
      ],
      correctAnswer: "Wire",
      hint: "It's usually made of metal and covered in plastic.",
    },
  ],
  medium: [
    {
      question: "Which one is a conductor?",
      imageOptions: [
        { src: "/assets/science/electricity/coin.png", label: "Coin" },
        { src: "/assets/science/electricity/paper.png", label: "Paper" },
        { src: "/assets/science/electricity/fabric.png", label: "Fabric" },
      ],
      correctAnswer: "Coin",
      hint: "Money often conducts well.",
    },
    {
      question: "Which one is an insulator?",
      imageOptions: [
        { src: "/assets/science/electricity/rubber.png", label: "Rubber" },
        { src: "/assets/science/electricity/metal.png", label: "Metal" },
        { src: "/assets/science/electricity/water.png", label: "Water" },
      ],
      correctAnswer: "Rubber",
      hint: "It's used to cover wires for safety.",
    },
    {
      question: "What does a switch do?",
      imageOptions: [
        {
          src: "/assets/science/electricity/light-switch.png",
          label: "Turn circuit on/off",
        },
        {
          src: "/assets/science/electricity/hammer.png",
          label: "Break things",
        },
        {
          src: "/assets/science/electricity/box.png",
          label: "Store electricity",
        },
      ],
      correctAnswer: "Turn circuit on/off",
      hint: "It controls the flow like a gate.",
    },
    {
      question: "Which material allows electricity to flow?",
      imageOptions: [
        { src: "/assets/science/electricity/nail.png", label: "Iron Nail" },
        { src: "/assets/science/electricity/eraser.png", label: "Eraser" },
        { src: "/assets/science/electricity/leaf.png", label: "Leaf" },
      ],
      correctAnswer: "Iron Nail",
      hint: "Think about what metal is made of.",
    },
    {
      question: "Why is plastic used on wires?",
      imageOptions: [
        {
          src: "/assets/science/electricity/insulated_wire.png",
          label: "Stop electricity escaping",
        },
        {
          src: "/assets/science/electricity/heat_wire.png",
          label: "Make wires hot",
        },
        {
          src: "/assets/science/electricity/bright_wire.png",
          label: "Make wires shine",
        },
      ],
      correctAnswer: "Stop electricity escaping",
      hint: "It keeps the electricity inside safely.",
    },
    {
      question: "What happens if a wire is broken?",
      imageOptions: [
        {
          src: "/assets/science/electricity/light_off.png",
          label: "Bulb goes off",
        },
        {
          src: "/assets/science/electricity/light_on.png",
          label: "Bulb stays on",
        },
        { src: "/assets/science/electricity/sparks.png", label: "It sparks" },
      ],
      correctAnswer: "Bulb goes off",
      hint: "Electricity needs a complete path.",
    },
  ],
  hard: [
    {
      question: "Which is the symbol for a bulb?",
      imageOptions: [
        { src: "/assets/science/electricity/light_on.png", label: "Bulb" },
        { src: "/assets/science/electricity/battery.png", label: "Cell" },
        {
          src: "/assets/science/electricity/light-switch.png",
          label: "Switch",
        },
      ],
      correctAnswer: "Bulb",
      hint: "It looks like a circle with a cross inside.",
    },
    {
      question: "Which component makes sound?",
      imageOptions: [
        { src: "/assets/science/electricity/buzzer.png", label: "Buzzer" },
        { src: "/assets/science/electricity/light_on.png", label: "Bulb" },
        { src: "/assets/science/electricity/wire.png", label: "Wire" },
      ],
      correctAnswer: "Buzzer",
      hint: "It's not something that makes light.",
    },
    {
      question: "What happens if we add more batteries?",
      imageOptions: [
        {
          src: "/assets/science/electricity/light_on.png",
          label: "Brighter bulb",
        },
        {
          src: "/assets/science/electricity/light_bulb.png",
          label: "Dimmer bulb",
        },
        {
          src: "/assets/science/electricity/light_off.png",
          label: "No change",
        },
      ],
      correctAnswer: "Brighter bulb",
      hint: "More energy means more power.",
    },
    {
      question: "Which is the symbol for a switch?",
      imageOptions: [
        {
          src: "/assets/science/electricity/light-switch.png",
          label: "Switch",
        },
        { src: "/assets/science/electricity/wire.png", label: "Wire" },
        {
          src: "/assets/science/electricity/battery.png",
          label: "Battery",
        },
      ],
      correctAnswer: "Switch",
      hint: "It shows a break that can be connected.",
    },
    {
      question: "Which symbol shows a wire crossing without connection?",
      imageOptions: [
        {
          src: "/assets/science/electricity/cross_wire.png",
          label: "Crossed wire",
        },
        {
          src: "/assets/science/electricity/wire.png",
          label: "Joined wire",
        },
        {
          src: "/assets/science/electricity/symbol_loop.png",
          label: "Loop wire",
        },
      ],
      correctAnswer: "Crossed wire",
      hint: "Look for wires that go over each other with a small gap.",
    },
    {
      question: "What does resistance in a circuit do?",
      imageOptions: [
        {
          src: "/assets/science/electricity/resistor.png",
          label: "Slows current",
        },
        {
          src: "/assets/science/electricity/battery.png",
          label: "Increases power",
        },
        {
          src: "/assets/science/electricity/light_on.png",
          label: "Lights up bulb",
        },
      ],
      correctAnswer: "Slows current",
      hint: "It makes it harder for electricity to flow.",
    },
  ],
};

const REWARD = 10;

const ElectricCircuitsGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [rewardGiven, setRewardGiven] = useState(false);

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(circuitQuestionBank[selectedLevel]);
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setShowInstructions(false);
    setRewardGiven(false);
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
  };

  const current = questions[currentQ];

  // Celebration and coin reward when game ends
  useEffect(() => {
    if (gameOver && !rewardGiven) {
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
      setCoinCount((prev) => prev + REWARD);
      setRewardGiven(true);
    }
  }, [gameOver, rewardGiven, setCoinCount]);

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-6 relative">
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
            <h2 className="text-2xl font-bold text-indigo-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              {[
                "Look at the question and pictures carefully.",
                "Click on the picture that answers the question.",
                "You'll see if you're right or wrong.",
                "Use the hint button if you need help.",
                "Try to get as many right as you can!",
              ].map((step, i) => (
                <p key={i} className="flex items-start">
                  <span className="bg-blue-100 text-blue-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                    {i + 1}
                  </span>
                  {step}
                </p>
              ))}
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Level Select */}
      {!level && !showInstructions && (
        <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm w-full">
          <h2 className="text-2xl font-bold text-indigo-700 mb-4">
            ⚡ Electric Circuits
          </h2>
          <p className="text-gray-600 mb-4">Choose your level:</p>
          <div className="flex flex-col gap-3 mb-4">
            <button
              onClick={() => startGame("easy")}
              className="bg-green-400 hover:bg-green-500 text-white py-2 rounded-lg font-semibold"
            >
              Easy
            </button>
            <button
              onClick={() => startGame("medium")}
              className="bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold"
            >
              Medium
            </button>
            <button
              onClick={() => startGame("hard")}
              className="bg-red-400 hover:bg-red-500 text-white py-2 rounded-lg font-semibold"
            >
              Hard
            </button>
          </div>
          <button
            onClick={() => setShowInstructions(true)}
            className="text-blue-500 underline text-sm"
          >
            How to Play
          </button>
        </div>
      )}

      {/* Game Content */}
      {level && !gameOver && (
        <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-xl text-center">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-500">
              Question {currentQ + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">
              Score: {score}
            </span>
          </div>

          {/* Progress Tracker */}
          <div className="w-full h-3 bg-gray-200 rounded-full mb-4">
            <div
              className="h-3 bg-indigo-500 rounded-full transition-all duration-500"
              style={{
                width: `${
                  ((currentQ + (feedback ? 1 : 0)) / questions.length) * 100
                }%`,
              }}
            ></div>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-indigo-800 mb-4">
            {current.question}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 justify-center mb-4">
            {current.imageOptions.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(opt.label)}
                className="flex flex-col items-center bg-indigo-50 hover:bg-indigo-100 p-2 rounded-lg shadow-md transition"
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="w-16 h-16 object-contain mb-2"
                />
                <span className="font-medium text-xs text-indigo-800">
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
                  : "text-blue-600 bg-blue-100 hover:bg-blue-200"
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
          <h1 className="text-3xl font-bold text-indigo-700 mb-4">
            {score === questions.length ? "🎉 Perfect Score!" : "👍 Well done!"}
          </h1>
          <div className="mb-6">
            <p className="text-xl mb-2">
              You got <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong> correct!
            </p>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
              <div
                className="bg-green-500 h-4 rounded-full"
                style={{ width: `${(score / questions.length) * 100}%` }}
              ></div>
            </div>
            <p className="text-sm text-green-700 font-medium">
              🎁 You earned {REWARD} coins!
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <button
              onClick={restart}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg font-semibold"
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

export default ElectricCircuitsGame;
