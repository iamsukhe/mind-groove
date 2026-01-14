import { useState, useEffect, useMemo, useCallback } from "react";
import { Howl } from "howler";

const ClockReadingGame = ({ onExit, coinCount, setCoinCount }) => {
  // Game configuration
  const levels = useMemo(
    () => ({
      hours: {
        name: "Hours Only",
        times: [
          "1:00",
          "2:00",
          "3:00",
          "4:00",
          "5:00",
          "6:00",
          "7:00",
          "8:00",
          "9:00",
          "10:00",
          "11:00",
          "12:00",
        ],
      },
      halfHours: {
        name: "Half Hours",
        times: [
          "1:30",
          "2:30",
          "3:30",
          "4:30",
          "5:30",
          "6:30",
          "7:30",
          "8:30",
          "9:30",
          "10:30",
          "11:30",
          "12:30",
        ],
      },
      mixed: {
        name: "Mixed",
        times: [
          "1:00",
          "2:30",
          "3:00",
          "4:30",
          "5:00",
          "6:30",
          "7:00",
          "8:30",
          "9:00",
          "10:30",
          "11:00",
          "12:30",
        ],
      },
    }),
    []
  );

  // Game state
  const [level, setLevel] = useState(null);
  const [currentTime, setCurrentTime] = useState("");
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successSound, setSuccessSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [clockOptions, setClockOptions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [totalQuestions] = useState(5);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [rewardAmount, setRewardAmount] = useState(0);

  // Initialize sounds
  useEffect(() => {
    const success = new Howl({
      src: ["/assets/audio/success.mp3"],
      volume: 0.6,
    });
    const wrong = new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 });

    setSuccessSound(success);
    setWrongSound(wrong);

    return () => {
      success.unload();
      wrong.unload();
    };
  }, []);

  // Initialize game when level changes
  const startNewRound = useCallback(() => {
    const correctTime =
      levels[level].times[
        Math.floor(Math.random() * levels[level].times.length)
      ];
    setCurrentTime(correctTime);

    let options = [correctTime];
    while (options.length < 4) {
      const randomTime =
        levels[level].times[
          Math.floor(Math.random() * levels[level].times.length)
        ];
      if (!options.includes(randomTime)) {
        options.push(randomTime);
      }
    }
    setClockOptions(shuffleArray(options));
    setFeedback("");
    setShowSuccess(false);
  }, [level, levels]);

  useEffect(() => {
    if (level) {
      setScore(0);
      setCurrentQuestion(0);
      startNewRound();
    }
  }, [level, startNewRound]);

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const checkClockChoice = (time) => {
    if (time === currentTime) {
      successSound?.play();
      setFeedback("Correct! Well done!");
      setScore(score + 1);
      setShowSuccess(true);
      setTimeout(() => nextQuestion(), 1500);
    } else {
      wrongSound?.play();
      setFeedback(`Try again! The correct time was ${currentTime}`);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      startNewRound();
    } else {
      const coinsEarned = 10; // Reward 10 coins for completing the level
      setCoinCount(coinCount + coinsEarned);
      setRewardAmount(coinsEarned);
      setShowCoinReward(true);
      setTimeout(() => setShowCoinReward(false), 2000);
    }
  };

  const resetGame = () => {
    setLevel(null);
    setScore(0);
    setCurrentQuestion(0);
  };

  const renderClock = (time) => {
    const [hour, minute] = time.split(":").map(Number);
    const hourDeg = (hour % 12) * 30 + (minute / 60) * 30;
    const minuteDeg = minute * 6;

    return (
      <div
        className="clock w-32 h-32 relative cursor-pointer hover:scale-105 transition-transform"
        onClick={() => checkClockChoice(time)}
      >
        {/* Clock face */}
        <div className="absolute inset-0 rounded-full border-4 border-gray-800 bg-white"></div>

        {/* Hour numbers */}
        <span className="twelve absolute top-1 left-1/2 transform -translate-x-1/2 text-sm font-bold">
          12
        </span>
        <span className="one absolute top-[12%] right-[28%] text-sm font-bold">
          1
        </span>
        <span className="two absolute top-[25%] right-[12%] text-sm font-bold">
          2
        </span>
        <span className="three absolute top-1/2 right-2 transform -translate-y-1/2 text-sm font-bold">
          3
        </span>
        <span className="four absolute bottom-[25%] right-[12%] text-sm font-bold">
          4
        </span>
        <span className="five absolute bottom-[12%] right-[28%] text-sm font-bold">
          5
        </span>
        <span className="six absolute bottom-1 left-1/2 transform -translate-x-1/2 text-sm font-bold">
          6
        </span>
        <span className="seven absolute bottom-[12%] left-[28%] text-sm font-bold">
          7
        </span>
        <span className="eight absolute bottom-[25%] left-[12%] text-sm font-bold">
          8
        </span>
        <span className="nine absolute top-1/2 left-2 transform -translate-y-1/2 text-sm font-bold">
          9
        </span>
        <span className="ten absolute top-[25%] left-[12%] text-sm font-bold">
          10
        </span>
        <span className="eleven absolute top-[12%] left-[28%] text-sm font-bold">
          11
        </span>

        {/* Hour hand */}
        <div
          className="hour_hand absolute w-1 h-8 bg-gray-800 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full origin-bottom"
          style={{ transform: `translate(-50%, -100%) rotate(${hourDeg}deg)` }}
        />

        {/* Minute hand */}
        <div
          className="min_hand absolute w-1 h-12 bg-gray-600 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-full origin-bottom"
          style={{
            transform: `translate(-50%, -100%) rotate(${minuteDeg}deg)`,
          }}
        />

        {/* Center dot */}
        <div className="absolute w-2 h-2 bg-gray-600 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 border border-white" />
      </div>
    );
  };

  const completedGame = currentQuestion >= totalQuestions;

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-6 relative">
      {/* Back button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
      >
        <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
      </button>

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      {/* Coin reward notification */}
      {showCoinReward && (
        <div className="absolute top-20 right-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-2 rounded animate-bounce">
          +{rewardAmount}{" "}
          <img
            src="/assets/coin.png"
            alt="Coin"
            className="w-5 h-5 inline ml-1"
          />
        </div>
      )}

      {/* Level selection */}
      {!level && (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full text-black">
          <h1 className="text-3xl font-bold mb-6">Telling Time Game</h1>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setLevel("hours")}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xl font-bold"
            >
              Hours Only
            </button>
            <button
              onClick={() => setLevel("halfHours")}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-xl font-bold"
            >
              Half Hours
            </button>
            <button
              onClick={() => setLevel("mixed")}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xl font-bold"
            >
              Mixed Practice
            </button>
          </div>
        </div>
      )}

      {/* Game board */}
      {level && !completedGame && (
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full text-black">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {levels[level].name} - Choose the Clock
            </h2>
            <div className="text-lg font-semibold">
              Question: {currentQuestion + 1}/{totalQuestions} • Score: {score}
            </div>
          </div>

          <div className="text-2xl font-bold text-center mb-6">
            Which clock shows {currentTime}?
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            {clockOptions.map((time, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg ${
                  feedback.includes("Correct") && time === currentTime
                    ? "bg-green-100 border-2 border-green-500"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                {renderClock(time)}
                <div className="text-center mt-2 font-medium">{time}</div>
              </div>
            ))}
          </div>

          {feedback && (
            <div
              className={`mt-4 p-3 rounded-lg text-center ${
                feedback.includes("Correct")
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {feedback}
            </div>
          )}

          {showSuccess && (
            <div className="mt-6 text-center">
              <p className="text-2xl font-bold text-green-600 animate-bounce">
                Great job! 🎉
              </p>
            </div>
          )}
        </div>
      )}

      {/* Completion screen */}
      {completedGame && (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full text-black">
          <h1 className="text-3xl font-bold mb-4 text-green-600">
            🎉 Well Done!
          </h1>
          <p className="text-xl mb-6">
            You completed the game with a score of {score}/{totalQuestions}!
          </p>
          <p className="text-xl mb-6">You earned {rewardAmount} coins! 🎉</p>
          <div className="flex flex-col gap-4">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xl font-bold"
            >
              Play Again
            </button>
            <button
              onClick={() => setLevel(null)}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg text-xl font-bold"
            >
              Choose Different Level
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClockReadingGame;
