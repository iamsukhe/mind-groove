import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const roadSafetyQuestions = [
  {
    question: "What should you do before crossing the road?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/look_both_ways.png",
        label: "Look both ways",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/run.png",
        label: "Run quickly",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/phone.png",
        label: "Look at phone",
      },
    ],
    correctAnswer: "Look both ways",
    hint: "You should always check both directions for oncoming traffic.",
  },
  {
    question: "Where is the safest place to cross?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/zebra_crossing.png",
        label: "Zebra crossing",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/between_cars.png",
        label: "Between parked cars",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/road_bend.png",
        label: "On a bend",
      },
    ],
    correctAnswer: "Zebra crossing",
    hint: "A zebra crossing has lines on the road and traffic lights.",
  },
  {
    question: "What color means stop on traffic lights?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/red_light.png",
        label: "Red",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/green_light.png",
        label: "Green",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/amber_light.png",
        label: "Amber",
      },
    ],
    correctAnswer: "Red",
    hint: "Red is the color that tells you to stop.",
  },
  {
    question: "Should you run across the road?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/walk.png",
        label: "Walk calmly",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/run.png",
        label: "Run quickly",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/jump.png",
        label: "Jump across",
      },
    ],
    correctAnswer: "Walk calmly",
    hint: "Walking calmly helps you stay safe and avoid accidents.",
  },
  {
    question: "What should you do at a traffic light showing green?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/look_both_ways.png",
        label: "Check for cars",
      },
      { src: "/assets/generalKnowledge/roadsafety/run.png", label: "Run fast" },
      {
        src: "/assets/generalKnowledge/roadsafety/look_down.png",
        label: "Look at your shoes",
      },
    ],
    correctAnswer: "Check for cars",
    hint: "Even if the light is green, you should always check for cars.",
  },
  {
    question: "Who helps you cross at a school crossing?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/lollipop_person.png",
        label: "Lollipop person",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/bus_driver.png",
        label: "Bus driver",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/friend.png",
        label: "Friend",
      },
    ],
    correctAnswer: "Lollipop person",
    hint: "A lollipop person holds a sign to help you cross safely.",
  },
  {
    question: "What should you avoid when near roads?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/headphones.png",
        label: "Wearing headphones",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/holding_hand.png",
        label: "Holding adult's hand",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/look_both_ways.png",
        label: "Being alert",
      },
    ],
    correctAnswer: "Wearing headphones",
    hint: "Wearing headphones can distract you from hearing traffic.",
  },
  {
    question: "What do you press at a pedestrian crossing?",
    imageOptions: [
      {
        src: "/assets/generalKnowledge/roadsafety/push_button.png",
        label: "Push the button",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/beep_button.png",
        label: "Beep the horn",
      },
      {
        src: "/assets/generalKnowledge/roadsafety/jump.png",
        label: "Jump up and down",
      },
    ],
    correctAnswer: "Push the button",
    hint: "Pressing the button lets the traffic lights know you want to cross.",
  },
];

const RoadSafetyAdventure = ({ onExit, coinCount, setCoinCount }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCorrect, setShowCorrect] = useState(false);
  const [showWrong, setShowWrong] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const clickSound = new Howl({ src: ["/sounds/click.mp3"] });
  const successSound = new Howl({ src: ["/sounds/success.mp3"] });
  const wrongSound = new Howl({ src: ["/sounds/wrong.mp3"] });
  const coinSound = new Howl({ src: ["/sounds/coin.mp3"] });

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

  const current = roadSafetyQuestions[currentIndex];

  const handleAnswer = (label) => {
    clickSound.play();
    if (label === current.correctAnswer) {
      setShowCorrect(true);
      setShowWrong(false);
      setScore((prev) => prev + 1);
      successSound.play();
      setTimeout(() => {
        if (currentIndex < roadSafetyQuestions.length - 1) {
          setCurrentIndex((prev) => prev + 1);
          setShowCorrect(false);
          setShowWrong(false);
        } else {
          // Calculate coins earned (2 per correct answer)
          const coinsEarned = score * 2;
          setCoinCount(coinCount + coinsEarned);
          coinSound.play();
          setShowConfetti(true);
          setCompleted(true);
          setTimeout(() => setShowConfetti(false), 5000);
        }
      }, 1000);
    } else {
      setShowWrong(true);
      setShowCorrect(false);
      wrongSound.play();
    }
  };

  const resetGame = () => {
    setCurrentIndex(0);
    setCompleted(false);
    setShowCorrect(false);
    setShowWrong(false);
    setScore(0);
    setShowConfetti(false);
  };

  const handleHint = () => {
    setShowHint(!showHint);
  };

  const handlePreviousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setShowCorrect(false);
      setShowWrong(false);
    }
  };

  if (completed) {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-blue-50 to-green-50 flex items-center justify-center p-4">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center relative z-10">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="text-3xl font-bold mb-4 text-blue-800">Great Job!</h2>
          <p className="text-xl text-gray-700 mb-6">
            You scored <span className="font-bold text-blue-600">{score}</span>{" "}
            out of {roadSafetyQuestions.length}
          </p>

          {/* Coin Reward Display */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <p className="text-yellow-800 font-bold text-lg">
              You earned:
              <span className="flex items-center justify-center mt-2">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-6 h-6 mr-2"
                />
                {score * 2} coins!
              </span>
            </p>
            <p className="text-sm text-yellow-700 mt-2">
              Total coins: {coinCount + score * 2}
            </p>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div
              className="bg-green-500 h-4 rounded-full transition-all duration-500"
              style={{
                width: `${(score / roadSafetyQuestions.length) * 100}%`,
              }}
            ></div>
          </div>
          <button
            onClick={resetGame}
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg font-bold shadow-lg hover:scale-105 transform transition"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-blue-50 to-green-50 flex flex-col items-center justify-center p-4 overflow-auto">
      {/* Coin Display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="w-full bg-gray-200 h-2">
          <div
            className="bg-blue-500 h-2 transition-all duration-300"
            style={{
              width: `${(currentIndex / roadSafetyQuestions.length) * 100}%`,
            }}
          ></div>
        </div>

        <div className="flex-1 flex flex-col p-4 sm:p-6 md:p-8 overflow-auto">
          <div className="flex justify-between items-center mb-2">
            <div className="text-sm text-gray-500">
              Question {currentIndex + 1} of {roadSafetyQuestions.length}
            </div>
            <div className="text-sm font-medium bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              Score: {score}
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-blue-800 text-center">
            {current.question}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
            {current.imageOptions.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(opt.label)}
                disabled={showCorrect || showWrong}
                className={`border-4 rounded-xl p-3 bg-white hover:shadow-lg transition-all transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-blue-500 flex flex-col items-center
                  ${
                    showCorrect && opt.label === current.correctAnswer
                      ? "border-green-500 bg-green-50 scale-105"
                      : showWrong && opt.label !== current.correctAnswer
                      ? "opacity-60 border-red-300"
                      : "border-blue-200"
                  }`}
              >
                <img
                  src={opt.src}
                  alt={opt.label}
                  className="h-24 w-24 object-contain mb-2"
                />
                <p className="text-sm font-medium text-gray-700 text-center">
                  {opt.label}
                </p>
              </button>
            ))}
          </div>

          {showCorrect && (
            <div className="bg-green-100 border border-green-300 rounded-xl p-3 mb-4 animate-bounce-in text-center">
              <p className="text-green-800 font-semibold">
                ✅ Correct! Well done!
              </p>
            </div>
          )}

          {showWrong && (
            <div className="bg-red-100 border border-red-300 rounded-xl p-3 mb-4 animate-shake text-center">
              <p className="text-red-800 font-semibold">
                ❌ Oops! The correct answer is:{" "}
                <strong>{current.correctAnswer}</strong>
              </p>
            </div>
          )}

          {showHint && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-3 mb-4 text-center">
              <p className="text-yellow-800 font-semibold">
                Hint: {current.hint}
              </p>
            </div>
          )}

          <div className="flex justify-between items-center">
            <button
              onClick={handlePreviousQuestion}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition"
            >
              Previous Question
            </button>
            <button
              onClick={handleHint}
              className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition"
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <img
        src="/assets/back.png"
        alt="Back"
        onClick={onExit}
        className="absolute top-4 left-4 w-16 cursor-pointer hover:scale-105 transition-transform"
      />
    </div>
  );
};

export default RoadSafetyAdventure;
