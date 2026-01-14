import { useState, useEffect, useMemo } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const DragDropNumberBonds = ({ onExit, coinCount, setCoinCount }) => {
  // Game configuration with 20 questions per level
  const allQuestions = useMemo(
    () => ({
      easy: [
        { question: "5 + 4", answer: 9, options: [8, 9, 10, 11] },
        { question: "3 + 7", answer: 10, options: [9, 10, 11, 12] },
        { question: "6 + 4", answer: 10, options: [8, 9, 10, 11] },
        { question: "2 + 8", answer: 10, options: [9, 10, 11, 12] },
        { question: "1 + 9", answer: 10, options: [8, 9, 10, 11] },
        { question: "4 + 6", answer: 10, options: [9, 10, 11, 12] },
        { question: "7 + 3", answer: 10, options: [8, 9, 10, 11] },
        { question: "0 + 10", answer: 10, options: [9, 10, 11, 12] },
        { question: "9 + 1", answer: 10, options: [8, 9, 10, 11] },
        { question: "5 + 5", answer: 10, options: [9, 10, 11, 12] },
        { question: "8 + 2", answer: 10, options: [8, 9, 10, 11] },
        { question: "1 + 8", answer: 9, options: [8, 9, 10, 7] },
        { question: "2 + 7", answer: 9, options: [8, 9, 10, 6] },
        { question: "3 + 6", answer: 9, options: [8, 9, 10, 5] },
        { question: "4 + 5", answer: 9, options: [8, 9, 10, 4] },
        { question: "7 + 2", answer: 9, options: [8, 9, 10, 11] },
        { question: "6 + 3", answer: 9, options: [8, 9, 10, 12] },
        { question: "8 + 1", answer: 9, options: [8, 9, 10, 11] },
        { question: "9 + 0", answer: 9, options: [8, 9, 10, 12] },
        { question: "4 + 4", answer: 8, options: [7, 8, 9, 10] },
      ],
      medium: [
        { question: "10 + 5", answer: 15, options: [14, 15, 16, 17] },
        { question: "12 + 8", answer: 20, options: [18, 19, 20, 21] },
        { question: "7 + 9", answer: 16, options: [15, 16, 17, 18] },
        { question: "14 + 6", answer: 20, options: [18, 19, 20, 21] },
        { question: "11 + 9", answer: 20, options: [18, 19, 20, 21] },
        { question: "13 + 7", answer: 20, options: [18, 19, 20, 21] },
        { question: "15 + 5", answer: 20, options: [18, 19, 20, 21] },
        { question: "9 + 11", answer: 20, options: [18, 19, 20, 21] },
        { question: "8 + 12", answer: 20, options: [18, 19, 20, 21] },
        { question: "16 + 4", answer: 20, options: [18, 19, 20, 21] },
        { question: "17 + 3", answer: 20, options: [18, 19, 20, 21] },
        { question: "18 + 2", answer: 20, options: [18, 19, 20, 21] },
        { question: "19 + 1", answer: 20, options: [18, 19, 20, 21] },
        { question: "6 + 14", answer: 20, options: [18, 19, 20, 21] },
        { question: "5 + 15", answer: 20, options: [18, 19, 20, 21] },
        { question: "10 + 10", answer: 20, options: [18, 19, 20, 21] },
        { question: "9 + 8", answer: 17, options: [16, 17, 18, 19] },
        { question: "7 + 10", answer: 17, options: [16, 17, 18, 19] },
        { question: "11 + 6", answer: 17, options: [16, 17, 18, 19] },
        { question: "12 + 5", answer: 17, options: [16, 17, 18, 19] },
      ],
      hard: [
        { question: "15 + 15", answer: 30, options: [28, 29, 30, 31] },
        { question: "23 + 17", answer: 40, options: [38, 39, 40, 41] },
        { question: "18 + 22", answer: 40, options: [38, 39, 40, 41] },
        { question: "25 + 25", answer: 50, options: [48, 49, 50, 51] },
        { question: "30 + 20", answer: 50, options: [48, 49, 50, 51] },
        { question: "35 + 15", answer: 50, options: [48, 49, 50, 51] },
        { question: "40 + 10", answer: 50, options: [48, 49, 50, 51] },
        { question: "45 + 5", answer: 50, options: [48, 49, 50, 51] },
        { question: "10 + 40", answer: 50, options: [48, 49, 50, 51] },
        { question: "20 + 30", answer: 50, options: [48, 49, 50, 51] },
        { question: "12 + 38", answer: 50, options: [48, 49, 50, 51] },
        { question: "27 + 23", answer: 50, options: [48, 49, 50, 51] },
        { question: "32 + 18", answer: 50, options: [48, 49, 50, 51] },
        { question: "19 + 31", answer: 50, options: [48, 49, 50, 51] },
        { question: "24 + 26", answer: 50, options: [48, 49, 50, 51] },
        { question: "37 + 13", answer: 50, options: [48, 49, 50, 51] },
        { question: "42 + 8", answer: 50, options: [48, 49, 50, 51] },
        { question: "29 + 21", answer: 50, options: [48, 49, 50, 51] },
        { question: "16 + 34", answer: 50, options: [48, 49, 50, 51] },
        { question: "11 + 39", answer: 50, options: [48, 49, 50, 51] },
      ],
    }),
    []
  );

  // Game state
  const [level, setLevel] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [draggedNumber, setDraggedNumber] = useState(null);
  const [answers, setAnswers] = useState({});
  const [feedback, setFeedback] = useState("");
  const [score, setScore] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [clickSound, setClickSound] = useState(null);
  const [successSound, setSuccessSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [availableOptions, setAvailableOptions] = useState([]);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinRewardAmount, setCoinRewardAmount] = useState(0);

  const [timer, setTimer] = useState(0);
  const [showVisualPrompt, setShowVisualPrompt] = useState(false);

  // Initialize sounds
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

  // Timer effect
  useEffect(() => {
    let interval;
    if (level && !gameCompleted) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [level, gameCompleted]);

  // Visual prompt for inactivity
  useEffect(() => {
    const promptTimer = setTimeout(() => {
      if (level && !gameCompleted && !showSuccess) {
        setShowVisualPrompt(true);
      }
    }, 10000); // Show prompt after 10 seconds of inactivity

    return () => clearTimeout(promptTimer);
  }, [level, gameCompleted, showSuccess, currentQuestionIndex]);

  // Initialize game when level changes
  useEffect(() => {
    if (level) {
      setGameCompleted(false);
      setScore(0);
      setCurrentQuestionIndex(0);
      setTimer(0);
      setShowConfetti(false);
      setShowCoinReward(false);

      const shuffled = [...allQuestions[level]]
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);
      setSelectedQuestions(shuffled);
      startNewRound(shuffled[0]);
    }
  }, [level, allQuestions]);

  const startNewRound = (question) => {
    setAvailableOptions([...question.options].sort(() => 0.5 - Math.random()));
    setAnswers({});
    setFeedback("");
    setShowSuccess(false);
    setShowVisualPrompt(false);
  };

  const handleDragStart = (number) => {
    clickSound?.play();
    setDraggedNumber(number);
    setShowVisualPrompt(false);
  };

  const handleDrop = (question) => {
    if (!draggedNumber) return;

    clickSound?.play();
    setShowVisualPrompt(false);

    const currentQuestion = selectedQuestions.find(
      (q) => q.question === question
    );

    if (draggedNumber === currentQuestion.answer) {
      // Correct answer
      successSound?.play();
      setAnswers({ ...answers, [question]: draggedNumber });
      setScore(score + 1);
      setFeedback(`Correct! ${question} = ${draggedNumber}`);
      setShowSuccess(true);
      setAvailableOptions(
        availableOptions.filter((num) => num !== draggedNumber)
      );

      // Move to next question after a delay
      setTimeout(() => {
        if (currentQuestionIndex + 1 < selectedQuestions.length) {
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          startNewRound(selectedQuestions[currentQuestionIndex + 1]);
        } else {
          // All questions completed
          const reward = level === "easy" ? 5 : level === "medium" ? 10 : 15;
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
      }, 1500);
    } else {
      // Incorrect answer
      wrongSound?.play();
      setFeedback(`Try again! ${question} ≠ ${draggedNumber}`);
    }

    setDraggedNumber(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const resetGame = () => {
    setLevel(null);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setScore(0);
    setGameCompleted(false);
    setTimer(0);
    setShowInstructions(true);
    setShowConfetti(false);
    setShowCoinReward(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const renderVisualPrompt = () => {
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-xl max-w-md">
          <h3 className="text-2xl font-bold mb-4 text-purple-800">
            Need Help?
          </h3>
          <p className="mb-4">Try dragging one of these numbers:</p>
          <div className="flex justify-center gap-4 mb-4">
            {currentQuestion.options.map((num, i) => (
              <div
                key={i}
                className="w-12 h-12 flex items-center justify-center bg-blue-400 text-white rounded-full text-xl font-bold"
              >
                {num}
              </div>
            ))}
          </div>
          <p className="mb-4">
            The correct answer is between {Math.min(...currentQuestion.options)}{" "}
            and {Math.max(...currentQuestion.options)}
          </p>
          <button
            onClick={() => setShowVisualPrompt(false)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg"
          >
            I'll Try Now
          </button>
        </div>
      </div>
    );
  };

  const renderInstructions = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-2xl w-full">
        <h1 className="text-3xl font-bold mb-6 text-purple-800 text-center">
          How to Play Drag & Drop Math
        </h1>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2 text-blue-700">Game Rules:</h2>
          <ul className="text-black list-disc pl-6 space-y-2 mb-4">
            <li>Drag the correct number to answer the math question</li>
            <li>You will see green feedback when correct</li>
            <li>You'll get to try again if the answer is wrong</li>
            <li>Complete all questions to finish the game</li>
            <li>Earn coins for completing levels!</li>
          </ul>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2 text-blue-700">Visual Help:</h2>
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center text-white text-2xl font-bold mr-4">
              5
            </div>
            <span className="text-black">← Drag numbers like this</span>
          </div>
          <div className="flex items-center">
            <div className="w-64 p-4 border-2 border-dashed border-gray-400 rounded-lg mr-4">
              <div className="text-center text-black">Drop here</div>
            </div>
            <span>← Drop numbers here</span>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-bold mb-2 text-blue-700">
            Choose Your Level:
          </h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <h3 className="font-bold text-green-800">Easy</h3>
              <p className="text-black">Numbers up to 10</p>
              <p className="font-bold text-green-800">Reward: 5 coins</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-lg">
              <h3 className="font-bold text-yellow-800">Medium</h3>
              <p className="text-black">Numbers up to 20</p>
              <p className="font-bold text-yellow-800">Reward: 10 coins</p>
            </div>
            <div className="bg-red-100 p-3 rounded-lg">
              <h3 className="font-bold text-red-800">Hard</h3>
              <p className="text-black">Numbers up to 50</p>
              <p className="font-bold text-red-800">Reward: 15 coins</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setShowInstructions(false)}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xl font-bold"
          >
            Let's Play!
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-purple-300 flex flex-col items-center justify-center p-6 relative">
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
      <div className="absolute top-4 right-4 bg-yellow-100 border-2 border-yellow-400 rounded-full px-4 py-2 flex items-center shadow-md">
        <img src="/assets/coin.png" alt="Coins" className="w-6 h-6 mr-2" />
        <span className="font-bold text-yellow-800">{coinCount}</span>
      </div>

      {/* Back button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
        aria-label="Exit game"
      >
        <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
      </button>

      {/* Help and visual aids buttons */}
      {level && !gameCompleted && (
        <div className="absolute top-16 right-4 flex gap-2">
          <button
            onClick={() => setShowInstructions(true)}
            className="bg-white p-2 rounded-full shadow hover:scale-105 transition text-2xl"
            aria-label="Show instructions"
            title="Show instructions"
          >
            ❓
          </button>
        </div>
      )}

      {/* Instructions modal */}
      {showInstructions && renderInstructions()}

      {/* Visual prompt */}
      {showVisualPrompt && renderVisualPrompt()}

      {/* Level selection */}
      {!level && !showInstructions && (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <h1 className="text-3xl font-bold mb-6 text-purple-800">
            Drag & Drop Math
          </h1>
          <p className="text-black mb-6 text-lg">
            Learn addition by dragging the correct answer to each question!
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setLevel("easy")}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg text-xl font-bold transition-colors"
            >
              Easy (Sums to 10)
            </button>
            <button
              onClick={() => setLevel("medium")}
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-xl font-bold transition-colors"
            >
              Medium (Sums to 20)
            </button>
            <button
              onClick={() => setLevel("hard")}
              className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg text-xl font-bold transition-colors"
            >
              Hard (Sums to 50)
            </button>
          </div>
        </div>
      )}

      {/* Game board */}
      {level &&
        !gameCompleted &&
        selectedQuestions.length > 0 &&
        !showInstructions && (
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-purple-800">
                Drag the correct answer to each question
              </h2>
              <div className="text-lg font-semibold text-black">
                Q: {currentQuestionIndex + 1}/{selectedQuestions.length} •
                Score: {score} • Time: {formatTime(timer)}
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
              <div
                className="bg-green-500 h-4 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    (currentQuestionIndex / selectedQuestions.length) * 100
                  }%`,
                }}
              ></div>
            </div>

            <div className="mb-6">
              <div className="text-xl font-semibold mb-4 text-black">
                Current Question:
              </div>
              <div className="text-3xl font-bold text-center mb-6 text-black">
                {selectedQuestions[currentQuestionIndex].question} = ?
              </div>

              {feedback && (
                <p
                  className={`mt-2 text-lg font-bold text-center ${
                    feedback.includes("Correct")
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>

            {/* Answer options */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {availableOptions.map((number, index) => (
                <div
                  key={index}
                  draggable
                  onDragStart={() => handleDragStart(number)}
                  className={`w-16 h-16 text-2xl font-bold rounded-full bg-blue-500 text-white flex items-center justify-center shadow-md cursor-grab hover:bg-blue-500 transition-colors`}
                  style={{
                    transform:
                      draggedNumber === number ? "scale(1.1)" : "scale(1)",
                    transition: "transform 0.2s",
                  }}
                >
                  {number}
                </div>
              ))}
            </div>

            {/* Drop target */}
            <div className="flex justify-center text-black">
              <div
                onDrop={() =>
                  handleDrop(selectedQuestions[currentQuestionIndex].question)
                }
                onDragOver={handleDragOver}
                className={`p-4 border-2 rounded-lg w-64 ${
                  answers[selectedQuestions[currentQuestionIndex].question]
                    ? "border-green-500 bg-green-100"
                    : "border-dashed border-gray-400 bg-gray-50"
                }`}
              >
                <div className="text-xl font-semibold mb-2 text-center">
                  {selectedQuestions[currentQuestionIndex].question} =
                </div>
                <div className="text-2xl font-bold h-10 text-center">
                  {answers[
                    selectedQuestions[currentQuestionIndex].question
                  ] || <span className="text-gray-400">?</span>}
                </div>
              </div>
            </div>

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
      {gameCompleted && level && !showInstructions && (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full relative">
          {showCoinReward && (
            <div className="absolute -top-4 -right-4 bg-yellow-200 border-2 border-yellow-400 rounded-full px-4 py-2 flex items-center animate-bounce">
              <span className="font-bold text-yellow-800 mr-1">
                +{coinRewardAmount}
              </span>
              <img src="/assets/coin.png" alt="Coin" className="w-6 h-6" />
            </div>
          )}

          <h1 className="text-3xl font-bold mb-4 text-green-600">
            🎉 Well Done!
          </h1>
          <div className="mb-6">
            <p className="text-xl mb-2">
              You completed all questions in {formatTime(timer)}!
            </p>
            <p className="text-xl">
              Your score: {score}/{selectedQuestions.length}
            </p>
            {score === selectedQuestions.length && (
              <p className="text-2xl font-bold text-yellow-500 mt-2">
                Perfect Score! ⭐
              </p>
            )}
            <p className="text-lg font-bold text-yellow-600 mt-4">
              You earned {coinRewardAmount} coins!
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <button
              onClick={resetGame}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-xl font-bold transition-colors"
            >
              Play Again
            </button>
            <button
              onClick={() => setLevel(null)}
              className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg text-xl font-bold transition-colors"
            >
              Choose Different Level
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DragDropNumberBonds;
