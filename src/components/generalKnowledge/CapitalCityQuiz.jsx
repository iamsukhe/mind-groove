import { useState, useEffect, useRef } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const countries = [
  { country: "France", capital: "Paris" },
  { country: "India", capital: "New Delhi" },
  { country: "Japan", capital: "Tokyo" },
  { country: "Canada", capital: "Ottawa" },
  { country: "Australia", capital: "Canberra" },
  { country: "Brazil", capital: "Brasilia" },
  { country: "Germany", capital: "Berlin" },
  { country: "Italy", capital: "Rome" },
  { country: "Kenya", capital: "Nairobi" },
  { country: "USA", capital: "Washington, D.C." },
  { country: "Mexico", capital: "Mexico City" },
  { country: "Russia", capital: "Moscow" },
  { country: "South Korea", capital: "Seoul" },
  { country: "Argentina", capital: "Buenos Aires" },
  { country: "South Africa", capital: "Pretoria" },
  { country: "Egypt", capital: "Cairo" },
  { country: "Spain", capital: "Madrid" },
  { country: "China", capital: "Beijing" },
  { country: "Norway", capital: "Oslo" },
  { country: "Sweden", capital: "Stockholm" },
  { country: "Netherlands", capital: "Amsterdam" },
  { country: "Greece", capital: "Athens" },
  { country: "Thailand", capital: "Bangkok" },
  { country: "Turkey", capital: "Ankara" },
  { country: "New Zealand", capital: "Wellington" },
  { country: "Portugal", capital: "Lisbon" },
  { country: "Finland", capital: "Helsinki" },
  { country: "Poland", capital: "Warsaw" },
  { country: "Denmark", capital: "Copenhagen" },
  { country: "Saudi Arabia", capital: "Riyadh" },
];

const CapitalCityQuiz = ({ onExit, coinCount, setCoinCount }) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [scoreHistory, setScoreHistory] = useState([]);
  const [hint, setHint] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(0);

  const clickSound = useRef(new Howl({ src: ["/sounds/click.mp3"] })).current;
  const correctSound = useRef(
    new Howl({ src: ["/sounds/success.mp3"] })
  ).current;
  const wrongSound = useRef(new Howl({ src: ["/sounds/wrong.mp3"] })).current;
  const streakSound = useRef(new Howl({ src: ["/sounds/streak.mp3"] })).current;
  const coinSound = useRef(new Howl({ src: ["/sounds/coin.mp3"] })).current;

  const totalQuestions = 5;
  const streakBonusThreshold = 3;

  useEffect(() => {
    generateQuestion();
  }, [questionIndex]);

  const generateQuestion = () => {
    const shuffled = [...countries].sort(() => 0.5 - Math.random());
    const question = shuffled[0];
    const wrongOptions = shuffled.slice(1, 4).map((item) => item.capital);
    const allOptions = [...wrongOptions, question.capital].sort(
      () => 0.5 - Math.random()
    );

    setCurrentQuestion(question);
    setOptions(allOptions);
    setSelected(null);
    setIsCorrect(null);
    setHint("");
  };

  const handleAnswer = (choice) => {
    if (selected) return;
    clickSound.play();
    setSelected(choice);
    const correct = choice === currentQuestion.capital;
    setIsCorrect(correct);

    if (correct) {
      correctSound.play();
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak(Math.max(maxStreak, newStreak));
      let points = 10;
      if (newStreak >= streakBonusThreshold) {
        points += newStreak * 2;
        if (newStreak === streakBonusThreshold) streakSound.play();
      }
      setScore((prev) => prev + points);
      setScoreHistory((prev) => [...prev, { correct: true, points }]);
    } else {
      wrongSound.play();
      setStreak(0);
      setScoreHistory((prev) => [...prev, { correct: false, points: 0 }]);
    }

    setTimeout(() => {
      if (questionIndex + 1 >= totalQuestions) {
        // Calculate and award coins
        const baseReward = 25;
        const perfectBonus = calculateAccuracy() === 100 ? 25 : 0;
        const streakBonus = Math.floor(maxStreak / 3) * 5;
        const totalReward = baseReward + perfectBonus + streakBonus;

        setRewardEarned(totalReward);
        setCoinCount((prev) => prev + totalReward);
        setShowConfetti(true);
        coinSound.play();
        setTimeout(() => setShowConfetti(false), 5000);
        setQuizFinished(true);
      } else {
        setQuestionIndex((prev) => prev + 1);
      }
    }, 1500);
  };

  const goBack = () => {
    if (questionIndex > 0) setQuestionIndex(questionIndex - 1);
  };

  const showHint = () => {
    if (!currentQuestion || selected) return;
    setHint(currentQuestion.capital.charAt(0).toUpperCase());
  };

  const restartQuiz = () => {
    setQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setScoreHistory([]);
    setQuizFinished(false);
  };

  const calculateAccuracy = () => {
    if (scoreHistory.length === 0) return 0;
    const correctAnswers = scoreHistory.filter((item) => item.correct).length;
    return Math.round((correctAnswers / scoreHistory.length) * 100);
  };

  const getPerformanceMessage = () => {
    const accuracy = calculateAccuracy();
    if (accuracy === 100) return "Perfect! You're a geography master! 🌍✨";
    if (accuracy >= 80) return "Excellent! You know your capitals well! 🎓";
    if (accuracy >= 60) return "Good job! Keep practicing! 👍";
    if (accuracy >= 40) return "Not bad! Try again to improve! 📚";
    return "Keep learning! You'll get better! 💪";
  };

  return (
    <div className="fixed inset-0 bg-yellow-100 flex flex-col items-center justify-center p-2 text-center">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Top Bar with Back Button and Coin Display */}
      <div className="absolute top-4 left-4 right-2 flex justify-between items-center z-10">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-10 cursor-pointer hover:scale-110 transition"
        />
        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
      </div>

      <h1 className="text-3xl font-extrabold text-yellow-800 mb-2 mt-12">
        🧠 Capital City Quiz
      </h1>
      <div className="bg-white rounded-xl shadow px-3 py-2 mb-2 max-w-md text-xs md:text-sm text-black">
        <span className="font-bold text-black">How to play:</span> Choose the
        capital city of the country shown. Earn coins for correct answers and
        streaks!
      </div>

      {!quizFinished && currentQuestion && (
        <>
          <div className="flex items-center gap-2 mb-2">
            <button
              onClick={goBack}
              disabled={questionIndex === 0}
              className="bg-blue-500 text-white text-xs px-2 py-1 rounded-md disabled:opacity-50"
            >
              ⬅ Previous
            </button>
            <span className="bg-white rounded-full px-3 py-1 shadow text-sm text-black">
              Question {questionIndex + 1} of {totalQuestions}
            </span>
            <span className="bg-white rounded-full px-3 py-1 shadow text-sm text-black">
              Score: <b className="text-green-600">{score}</b>
            </span>
            {streak >= streakBonusThreshold && (
              <span className="bg-yellow-200 rounded-full px-3 py-1 text-sm">
                🔥 {streak}
              </span>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-sm bg-gray-200 rounded-full h-2 mb-4">
            <div
              className="bg-yellow-500 h-2 rounded-full"
              style={{
                width: `${((questionIndex + 1) / totalQuestions) * 100}%`,
              }}
            ></div>
          </div>

          <div className="bg-white rounded-2xl shadow p-4 max-w-sm w-full">
            <h2 className="text-lg font-bold mb-3 text-black">
              Capital of{" "}
              <span className="text-blue-700">{currentQuestion.country}</span>?
            </h2>

            <div className="grid grid-cols-1 gap-2 mb-2">
              {options.map((option, idx) => {
                let cls =
                  "p-2 rounded-lg text-sm font-semibold transition-colors duration-200";
                if (selected) {
                  if (option === currentQuestion.capital)
                    cls += " bg-green-500 text-white";
                  else if (option === selected && !isCorrect)
                    cls += " bg-red-500 text-white";
                  else cls += " bg-gray-200 text-gray-700";
                } else {
                  cls +=
                    " bg-yellow-200 hover:bg-yellow-300 text-yellow-900 cursor-pointer";
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option)}
                    disabled={!!selected}
                    className={cls}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            {!selected && !hint && (
              <button
                onClick={showHint}
                className="mt-1 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded"
              >
                Hint
              </button>
            )}
            {hint && (
              <div className="mt-1 text-sm text-blue-700">
                Starts with <b>{hint}</b>
              </div>
            )}

            {selected && (
              <div
                className={`mt-2 p-2 rounded-md text-sm font-bold ${
                  isCorrect
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {isCorrect
                  ? `✅ +${scoreHistory[scoreHistory.length - 1]?.points || 10}`
                  : `❌ Correct: ${currentQuestion.capital}`}
              </div>
            )}
          </div>
        </>
      )}

      {quizFinished && (
        <div className="bg-white rounded-2xl shadow p-4 max-w-xs w-full">
          <h2 className="text-xl font-bold text-green-700 mb-2">
            {score >= 45 ? "🏆 Champion!" : "🎉 Done!"}
          </h2>

          {rewardEarned > 0 && (
            <div className="bg-yellow-100 p-3 rounded-lg mb-3">
              <p className="font-bold text-yellow-800 mb-1">Reward Earned!</p>
              <div className="flex items-center justify-center">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-6 h-6 mr-1"
                />
                <span className="font-bold text-lg">+{rewardEarned}</span>
              </div>
              <p className="text-xs mt-1">Total coins: {coinCount}</p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 mb-2 text-sm text-black">
            <div className="bg-blue-50 p-2 rounded">
              <b>{score}</b> Points
            </div>
            <div className="bg-green-50 p-2 rounded">
              <b>{calculateAccuracy()}%</b> Accurate
            </div>
            <div className="bg-yellow-50 p-2 rounded">
              <b>{maxStreak}</b> Best 🔥
            </div>
            <div className="bg-purple-50 p-2 rounded">
              <b>{scoreHistory.filter((i) => i.correct).length}</b> Correct
            </div>
          </div>

          <p className="text-sm mb-2">{getPerformanceMessage()}</p>

          <div className="flex gap-2 justify-center">
            <button
              onClick={restartQuiz}
              className="bg-blue-600 text-white text-sm px-3 py-1 rounded shadow"
            >
              Play Again
            </button>
            <button
              onClick={onExit}
              className="bg-gray-600 text-white text-sm px-3 py-1 rounded shadow"
            >
              Exit
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CapitalCityQuiz;
