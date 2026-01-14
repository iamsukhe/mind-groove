import { useState, useRef, useMemo } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const inventions = [
  {
    id: 1,
    name: "Light Bulb",
    year: 1879,
    image: "/assets/generalKnowledge/inventions/lightbulb.png",
    fact: "Thomas Edison didn't invent the first light bulb but improved the design to make it practical for home use.",
    hint: "This invention brightens our homes and was perfected in the late 19th century.",
  },
  {
    id: 2,
    name: "Telephone",
    year: 1876,
    image: "/assets/generalKnowledge/inventions/telephone.png",
    fact: "Alexander Graham Bell made the first telephone call saying 'Mr. Watson, come here - I want to see you.'",
    hint: "This communication device was invented just before the light bulb.",
  },
  {
    id: 3,
    name: "Airplane",
    year: 1903,
    image: "/assets/generalKnowledge/inventions/airplane.png",
    fact: "The Wright brothers' first flight lasted just 12 seconds and covered 120 feet.",
    hint: "This flying machine was invented in the early 20th century by two brothers.",
  },
  {
    id: 4,
    name: "Computer",
    year: 1943,
    image: "/assets/generalKnowledge/inventions/computer.png",
    fact: "The first electronic computer (ENIAC) weighed more than 27 tons and took up 1800 square feet.",
    hint: "This invention became important during World War II and was huge in size.",
  },
  {
    id: 5,
    name: "Internet",
    year: 1983,
    image: "/assets/generalKnowledge/inventions/internet.png",
    fact: "The first message sent over ARPANET (precursor to the internet) was 'LO' - an attempt to send 'LOGIN' that crashed the system.",
    hint: "This digital network was developed in the 1980s and connects the world today.",
  },
];
const InventionQuizGame = ({ onExit, coinCount, setCoinCount }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(0);

  const correctSound = useRef(
    new Howl({ src: ["/sounds/success.mp3"] })
  ).current;
  const wrongSound = useRef(new Howl({ src: ["/sounds/wrong.mp3"] })).current;
  const clickSound = useRef(new Howl({ src: ["/sounds/click.mp3"] })).current;
  const streakSound = useRef(new Howl({ src: ["/sounds/streak.mp3"] })).current;
  const coinSound = useRef(new Howl({ src: ["/sounds/coin.mp3"] })).current;

  const quizQuestions = useMemo(() => {
    return inventions.map((invention) => {
      const wrongYears = inventions
        .filter((item) => item.year !== invention.year)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map((item) => item.year);

      const options = [...wrongYears, invention.year].sort(
        () => 0.5 - Math.random()
      );

      return {
        ...invention,
        options,
      };
    });
  }, []);

  const handleAnswer = (selectedYear) => {
    clickSound.play();
    setSelectedOption(selectedYear);
    const isCorrect = selectedYear === quizQuestions[currentQuestion].year;

    if (isCorrect) {
      correctSound.play();
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak(Math.max(maxStreak, newStreak));

      if (newStreak >= 3) {
        streakSound.play();
      }

      setScore(score + 10 + (newStreak >= 3 ? newStreak * 2 : 0));
    } else {
      wrongSound.play();
      setStreak(0);
    }

    setShowResult(true);
    setShowHint(false);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setShowResult(false);
      } else {
        // Calculate and award coins
        const baseReward = 30;
        const perfectBonus =
          score + (isCorrect ? 10 + (streak >= 3 ? streak * 2 : 0) : 0) ===
          quizQuestions.length * 10
            ? 20
            : 0;
        const streakBonus = Math.floor(maxStreak / 3) * 5;
        const totalReward = baseReward + perfectBonus + streakBonus;

        setRewardEarned(totalReward);
        setCoinCount((prev) => prev + totalReward);
        setShowConfetti(true);
        coinSound.play();
        setTimeout(() => setShowConfetti(false), 5000);
        setQuizCompleted(true);
      }
    }, 1500);
  };
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(null);
      setShowResult(false);
      setShowHint(false);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setQuizCompleted(false);
    setStreak(0);
    setMaxStreak(0);
    setShowHint(false);
  };
  return (
    <div className="fixed inset-0 bg-yellow-100 flex flex-col items-center justify-center p-4 sm:p-6 text-center">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Top Bar with Back Button and Coin Display */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-12 cursor-pointer hover:scale-110 transition"
        />
      </div>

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
      {/* Instructions Modal - Updated to mention coins */}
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
                Look at the invention picture carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the year when this invention was created.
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
                Complete all questions to finish the quiz!
              </p>
              <p className="flex items-start">
                <span className="bg-yellow-100 text-yellow-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  6
                </span>
                Earn coins for correct answers and completing the quiz!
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

      <h1 className="text-3xl font-extrabold text-yellow-800 mb-4 mt-12">
        🧪 Invention Quiz
      </h1>

      {!quizCompleted ? (
        <>
          {/* Progress Bar */}
          <div className="w-full max-w-md bg-gray-200 rounded-full h-2.5 mb-2">
            <div
              className="bg-yellow-500 h-2.5 rounded-full"
              style={{
                width: `${
                  ((currentQuestion + 1) / quizQuestions.length) * 100
                }%`,
              }}
            ></div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-4">
            <div className="text-black bg-white rounded-full px-3 py-1 shadow text-sm">
              <span className="font-bold">Question: </span>
              {currentQuestion + 1}/{quizQuestions.length}
            </div>
            <div className="text-black bg-white rounded-full px-3 py-1 shadow text-sm">
              <span className="font-bold">Score: </span>
              <span className="font-bold text-green-600">{score}</span>
            </div>
            {streak >= 3 && (
              <div className="bg-yellow-200 rounded-full px-3 py-1 shadow animate-pulse text-sm">
                <span className="font-bold">Streak: </span>
                <span className="font-bold text-red-600">{streak}</span>
                <span className="ml-1">🔥</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-md w-full animate-fade-in">
            <div className="flex justify-center mb-4">
              <div className="w-40 h-40 rounded-xl overflow-hidden shadow-md bg-white flex items-center justify-center">
                <img
                  src={quizQuestions[currentQuestion].image}
                  alt={quizQuestions[currentQuestion].name}
                  className={`object-contain w-full h-full transition-opacity duration-500`}
                />
              </div>
            </div>

            <h2 className="text-xl font-bold mb-4 text-yellow-900">
              In what year was the{" "}
              <span className="text-blue-700">
                {quizQuestions[currentQuestion].name}
              </span>{" "}
              invented?
            </h2>

            {/* Hint Button */}
            <button
              onClick={() => setShowHint(!showHint)}
              disabled={selectedOption !== null}
              className={`mb-3 px-3 py-1 rounded-lg text-sm font-semibold ${
                selectedOption !== null
                  ? "bg-gray-300 text-gray-500"
                  : "bg-yellow-400 hover:bg-yellow-500 text-white"
              }`}
            >
              {showHint ? "Hide Hint" : "Show Hint"}
            </button>

            {/* Hint Content */}
            {showHint && (
              <div className="mb-3 bg-yellow-50 border border-yellow-200 rounded-lg p-2 text-center text-sm">
                <p className="text-yellow-800">
                  <span className="font-bold">Hint:</span>{" "}
                  {quizQuestions[currentQuestion].hint}
                </p>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mb-4">
              {quizQuestions[currentQuestion].options.map((year, idx) => {
                let baseClass =
                  "p-3 rounded-lg text-sm font-semibold transition-all duration-200";
                if (selectedOption) {
                  if (year === quizQuestions[currentQuestion].year) {
                    baseClass += " bg-green-500 text-white shadow-green";
                  } else if (year === selectedOption) {
                    baseClass += " bg-red-500 text-white shadow-red";
                  } else {
                    baseClass += " bg-gray-200 text-gray-700";
                  }
                } else {
                  baseClass +=
                    " bg-yellow-200 hover:bg-yellow-300 text-yellow-900 hover:shadow-md";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(year)}
                    disabled={!!selectedOption}
                    className={baseClass}
                  >
                    {year}
                  </button>
                );
              })}
            </div>

            {showResult && (
              <div
                className={`mt-3 p-2 rounded-lg text-sm font-bold ${
                  selectedOption === quizQuestions[currentQuestion].year
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {selectedOption === quizQuestions[currentQuestion].year ? (
                  <div>
                    ✅ Correct! +{streak >= 3 ? 10 + streak * 2 : 10} points
                    {streak >= 3 && (
                      <span className="ml-1">🔥 Streak bonus!</span>
                    )}
                    <p className="font-normal mt-1 text-xs">
                      {quizQuestions[currentQuestion].fact}
                    </p>
                  </div>
                ) : (
                  <div>
                    ❌ Incorrect! The correct answer is{" "}
                    {quizQuestions[currentQuestion].year}
                    <p className="font-normal mt-1 text-xs">
                      {quizQuestions[currentQuestion].fact}
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className={`px-3 py-1 rounded-lg text-sm ${
                  currentQuestion === 0
                    ? "bg-gray-300 text-gray-500"
                    : "bg-purple-100 hover:bg-purple-200 text-purple-800"
                }`}
              >
                ← Previous
              </button>
              {selectedOption && (
                <button
                  onClick={() => {
                    if (currentQuestion < quizQuestions.length - 1) {
                      setCurrentQuestion(currentQuestion + 1);
                      setSelectedOption(null);
                      setShowResult(false);
                    } else {
                      setQuizCompleted(true);
                    }
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-1 px-3 rounded-lg text-sm"
                >
                  {currentQuestion === quizQuestions.length - 1
                    ? "Finish"
                    : "Next"}
                </button>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md w-full animate-pop-in">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            {score >= 45 ? "🏆 Champion!" : "🎉 Quiz Complete!"}
          </h2>

          {/* Reward Display */}
          {rewardEarned > 0 && (
            <div className="bg-yellow-100 p-3 rounded-lg mb-4">
              <p className="font-bold text-yellow-800 mb-1">Reward Earned!</p>
              <div className="flex items-center justify-center">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-6 h-6 mr-2"
                />
                <span className="font-bold text-lg">+{rewardEarned}</span>
              </div>
              <p className="text-xs mt-1">Total coins: {coinCount}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-blue-700">{score}</div>
              <div className="text-xs">Total Points</div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-green-700">
                {Math.round((score / (quizQuestions.length * 10)) * 100)}%
              </div>
              <div className="text-xs">Accuracy</div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-yellow-700">
                {maxStreak}
              </div>
              <div className="text-xs">Best Streak</div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <div className="text-2xl font-bold text-purple-700">
                {Math.floor(score / 10)}
              </div>
              <div className="text-xs">Correct Answers</div>
            </div>
          </div>

          <p className="text-sm mb-4">
            {score === quizQuestions.length * 10
              ? "Perfect! You're an inventions expert! 🧠✨"
              : score >= (quizQuestions.length * 10) / 2
              ? "Excellent! You know your inventions well! 🎓"
              : "Keep learning! You'll get better! 💪"}
          </p>

          <div className="flex justify-center gap-3">
            <button
              onClick={restartQuiz}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md"
            >
              Play Again
            </button>
            <button
              onClick={onExit}
              className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md"
            >
              Exit Quiz
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventionQuizGame;
