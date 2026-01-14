import { useState, useRef, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const landmarkQuestions = [
  {
    question: "Which landmark is this?",
    image: "/assets/generalKnowledge/landmarks/eiffel_tower.png",
    options: ["Eiffel Tower", "Big Ben", "Statue of Liberty"],
    correctAnswer: "Eiffel Tower",
    fact: "The Eiffel Tower is located in Paris, France, and was completed in 1889.",
    hint: "This famous tower is in France and is named after its designer.",
  },
  {
    question: "Which landmark is this?",
    image: "/assets/generalKnowledge/landmarks/statue_of_liberty.png",
    options: [
      "Christ the Redeemer",
      "Statue of Liberty",
      "Leaning Tower of Pisa",
    ],
    correctAnswer: "Statue of Liberty",
    fact: "The Statue of Liberty was a gift from France to the USA and stands in New York Harbor.",
    hint: "This green statue holds a torch and is in New York.",
  },
  {
    question: "Which landmark is this?",
    image: "/assets/generalKnowledge/landmarks/great_wall.png",
    options: ["Great Wall of China", "Machu Picchu", "Colosseum"],
    correctAnswer: "Great Wall of China",
    fact: "The Great Wall of China stretches over 13,000 miles and was built to protect China from invasions.",
    hint: "This is a very long wall in Asia that you can see from space.",
  },
  {
    question: "Which landmark is this?",
    image: "/assets/generalKnowledge/landmarks/sydney_opera_house.png",
    options: ["Opera Garnier", "Sydney Opera House", "Royal Albert Hall"],
    correctAnswer: "Sydney Opera House",
    fact: "The Sydney Opera House is one of the most iconic buildings in Australia.",
    hint: "This building looks like sails and is near water in Australia.",
  },
];

const FamousLandmarksQuiz = ({ onExit, coinCount, setCoinCount }) => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [loadingImage, setLoadingImage] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [completedOnce, setCompletedOnce] = useState(false);

  const correctSound = useRef(new Howl({ src: ["/sounds/correct.mp3"] }));
  const wrongSound = useRef(new Howl({ src: ["/sounds/wrong.mp3"] }));
  const clickSound = useRef(new Howl({ src: ["/sounds/click.mp3"] }));
  const coinSound = useRef(new Howl({ src: ["/sounds/coin.mp3"] }));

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

  const q = landmarkQuestions[current];

  const handleAnswer = (option) => {
    if (selected !== null) return;
    clickSound.current.play();
    setSelected(option);

    const correct = option === q.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      correctSound.current.play();
      setScore((prev) => prev + 1);
    } else {
      wrongSound.current.play();
    }
    setShowHint(false);
  };

  const handleNext = () => {
    setLoadingImage(true);
    if (current + 1 === landmarkQuestions.length) {
      setQuizFinished(true);
      if (!completedOnce) {
        setCoinCount(coinCount + 15); // Reward 15 coins for completing the quiz
        coinSound.current.play();
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
        setCompletedOnce(true);
      }
    } else {
      setCurrent((prev) => prev + 1);
    }
    setSelected(null);
    setIsCorrect(null);
  };

  const handlePrevious = () => {
    if (current > 0) {
      setLoadingImage(true);
      setCurrent((prev) => prev - 1);
      setSelected(null);
      setIsCorrect(null);
      setShowHint(false);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setQuizFinished(false);
    setSelected(null);
    setIsCorrect(null);
    setLoadingImage(true);
    setShowHint(false);
    setCompletedOnce(false);
  };

  const handleImageLoad = () => {
    setLoadingImage(false);
  };

  const handleImageError = (e) => {
    e.target.src = "/assets/placeholder-landmark.png";
    setLoadingImage(false);
  };

  const getProgressPercentage = () => {
    return Math.round((current / (landmarkQuestions.length - 1)) * 100);
  };

  return (
    <div className="fixed inset-0 bg-yellow-100 flex flex-col items-center justify-center p-4 sm:p-6 text-center overflow-auto">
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

      {/* Back Button and Coin Display */}
      <div className="absolute top-4 left-4 flex items-center space-x-2">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-12 sm:w-14 cursor-pointer hover:scale-110 transition"
        />
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md mb-2 bg-white rounded-full h-3 shadow-inner">
        <div
          className="bg-green-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${getProgressPercentage()}%` }}
        ></div>
      </div>
      <div className="text-sm text-yellow-800 mb-2">
        Question {current + 1} of {landmarkQuestions.length}
      </div>

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Look at the landmark picture carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the name that matches the landmark.
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                You'll see if you're right or wrong immediately.
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Complete all questions to finish the quiz and earn 15 coins!
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      <h1 className="text-3xl sm:text-4xl font-extrabold text-yellow-800 mb-4">
        🏛️ Famous Landmarks Quiz
      </h1>

      {!quizFinished ? (
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md mx-4">
          <div className="flex justify-between items-center mb-4">
            <div className="text-gray-700 font-semibold">
              Question {current + 1} of {landmarkQuestions.length}
            </div>
            <div className="text-gray-700 font-semibold">Score: {score}</div>
          </div>

          <p className="text-xl sm:text-2xl font-bold text-purple-800 mb-3 sm:mb-4">
            {q.question}
          </p>

          <div className="relative w-full aspect-video mb-4 sm:mb-6 rounded-xl overflow-hidden bg-gray-100 flex items-center justify-center shadow-md">
            {loadingImage && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="animate-pulse text-gray-500">
                  Loading landmark...
                </div>
              </div>
            )}
            <img
              src={q.image}
              alt="landmark"
              className={`w-full h-full object-contain p-2 transition-opacity duration-300 ${
                loadingImage ? "opacity-0" : "opacity-100"
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          </div>

          {/* Hint Button */}
          <button
            onClick={() => setShowHint(!showHint)}
            disabled={selected !== null}
            className={`mb-4 px-4 py-2 rounded-lg font-semibold ${
              selected !== null
                ? "bg-gray-300 text-gray-500"
                : "bg-yellow-400 hover:bg-yellow-500 text-white"
            }`}
          >
            {showHint ? "Hide Hint" : "Show Hint"}
          </button>

          {/* Hint Content */}
          {showHint && (
            <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-center">
              <p className="text-yellow-800 text-sm">
                <span className="font-bold">Hint:</span> {q.hint}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:gap-4 mb-4 sm:mb-6">
            {q.options.map((option, index) => {
              let baseClass =
                "p-3 sm:p-4 rounded-lg sm:rounded-xl text-base sm:text-lg font-semibold transition-all duration-200";
              if (selected) {
                if (option === q.correctAnswer) {
                  baseClass +=
                    " bg-green-500 text-white shadow-md shadow-green-200";
                } else if (option === selected && !isCorrect) {
                  baseClass +=
                    " bg-red-500 text-white shadow-md shadow-red-200";
                } else {
                  baseClass += " bg-gray-200 text-gray-700";
                }
              } else {
                baseClass +=
                  " bg-yellow-200 hover:bg-yellow-300 text-yellow-900 hover:shadow-md";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={!!selected}
                  className={baseClass}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {selected && (
            <div
              className={`mt-3 sm:mt-4 p-3 rounded-lg font-bold ${
                isCorrect
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {isCorrect
                ? `✅ ${q.fact}`
                : `❌ Incorrect! The correct answer was ${q.correctAnswer}`}
            </div>
          )}

          <div className="flex justify-between mt-4 sm:mt-6">
            <button
              onClick={handlePrevious}
              disabled={current === 0}
              className={`px-4 py-2 rounded-lg font-semibold ${
                current === 0
                  ? "bg-gray-300 text-gray-500"
                  : "bg-purple-100 hover:bg-purple-200 text-purple-800"
              }`}
            >
              ← Previous
            </button>
            {selected && (
              <button
                onClick={handleNext}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-lg sm:rounded-xl text-sm sm:text-base transition transform hover:scale-105"
              >
                {current === landmarkQuestions.length - 1
                  ? "Finish Quiz"
                  : "Next Question"}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-full max-w-md mx-4 animate-pop-in">
          <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-3 sm:mb-4">
            🎉 Quiz Complete!
          </h2>

          <div className="text-4xl sm:text-5xl font-bold text-blue-600 mb-4 sm:mb-6">
            {score}/{landmarkQuestions.length}
          </div>

          <p className="text-lg sm:text-xl font-semibold mb-4 text-gray-700">
            {score === landmarkQuestions.length
              ? "🏆 Perfect score! You're a landmarks expert!"
              : score >= landmarkQuestions.length / 2
              ? "🌍 Great job! You know your landmarks well!"
              : "📚 Keep exploring! You'll get better!"}
          </p>

          {completedOnce && (
            <div className="bg-yellow-100 rounded-full px-4 py-2 flex items-center justify-center mb-4">
              <span className="font-bold text-yellow-800 mr-1">+15 coins</span>
              <img src="/assets/coin.png" alt="Coins" className="w-5 h-5" />
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mt-6">
            <button
              onClick={restartQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base shadow-md transition transform hover:scale-105"
            >
              Play Again
            </button>
            <button
              onClick={onExit}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base shadow-md transition transform hover:scale-105"
            >
              Exit Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FamousLandmarksQuiz;
