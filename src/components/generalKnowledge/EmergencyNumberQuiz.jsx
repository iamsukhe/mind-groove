import React, { useState, useRef } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const EmergencyNumberQuiz = ({ onExit, coinCount, setCoinCount }) => {
  const clickSound = useRef(new Howl({ src: ["/sounds/click.mp3"] }));
  const correctSound = useRef(new Howl({ src: ["/sounds/success.mp3"] }));
  const wrongSound = useRef(new Howl({ src: ["/sounds/wrong.mp3"] }));
  const coinSound = useRef(new Howl({ src: ["/sounds/coin.mp3"] }));

  const questions = [
    {
      question: "What is the number for the Police in the UK?",
      correctAnswer: "999",
      options: ["911", "999", "112", "123"],
      hint: "This is the main emergency number used in the UK for all emergencies.",
    },
    {
      question: "What number do you call for an Ambulance in the UK?",
      correctAnswer: "999",
      options: ["000", "111", "112", "999"],
      hint: "The same number is used for all emergency services in the UK.",
    },
    {
      question: "What is the number for the Fire Brigade in the UK?",
      correctAnswer: "999",
      options: ["112", "911", "999", "000"],
      hint: "This number connects you to all emergency services who can then transfer your call.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(0);

  const currentQuestion = questions[currentIndex];
  const progressPercentage = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (option) => {
    if (showFeedback) return;
    clickSound.current.play();
    setSelected(option);
    const correct = option === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    correct ? correctSound.current.play() : wrongSound.current.play();
    setShowFeedback(true);
    setShowHint(false);
  };

  const nextQuestion = () => {
    const next = currentIndex + 1;
    if (next < questions.length) {
      setCurrentIndex(next);
      setSelected(null);
      setIsCorrect(null);
      setShowFeedback(false);
    } else {
      // Calculate and award coins
      const reward = 20; // Base reward for completing the quiz
      setRewardEarned(reward);
      setCoinCount((prev) => prev + reward);
      setShowConfetti(true);
      coinSound.current.play();
      setTimeout(() => setShowConfetti(false), 5000);
      setCompleted(true);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelected(null);
      setIsCorrect(null);
      setShowFeedback(false);
      setShowHint(false);
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelected(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setCompleted(false);
    setShowHint(false);
    setRewardEarned(0);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-red-200 flex flex-col items-center justify-center p-6 overflow-auto">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Top Bar with Back Button and Coin Display */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-12 cursor-pointer hover:scale-105 transition-transform"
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

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full">
            <h2 className="text-2xl font-bold text-red-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Read each emergency service question carefully.
              </p>
              <p className="flex items-start">
                <span className="bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click on the correct emergency number from the options.
              </p>
              <p className="flex items-start">
                <span className="bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                You'll see if you're right or wrong immediately.
              </p>
              <p className="flex items-start">
                <span className="bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-red-100 text-red-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Earn coins for completing the quiz!
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Title */}
      <h1 className="text-3xl font-extrabold text-red-900 mb-4 drop-shadow-lg mt-12">
        📞 Emergency Number Quiz
      </h1>

      {!completed ? (
        <>
          {/* Progress Bar */}
          <div className="w-full max-w-md bg-gray-200 rounded-full h-2.5 mb-4">
            <div
              className="bg-red-500 h-2.5 rounded-full"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          {/* Progress Text */}
          <div className="mb-4 text-lg font-semibold text-red-800">
            Question {currentIndex + 1} of {questions.length}
          </div>

          <p className="text-center text-lg text-red-800 mb-6 px-4">
            {currentQuestion.question}
          </p>

          {/* Hint Button */}
          <button
            onClick={() => setShowHint(!showHint)}
            className="mb-4 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold"
          >
            {showHint ? "Hide Hint" : "Show Hint"}
          </button>

          {/* Hint Content */}
          {showHint && (
            <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 max-w-md text-center">
              <p className="text-yellow-800 text-sm">
                <span className="font-bold">Hint:</span> {currentQuestion.hint}
              </p>
            </div>
          )}

          {/* Option Buttons */}
          <div className="grid grid-cols-2 gap-4 max-w-md w-full">
            {currentQuestion.options.map((option) => {
              const isSelected = selected === option;
              let buttonClass = "bg-white text-red-800 hover:bg-red-50";
              if (showFeedback && isSelected) {
                buttonClass =
                  option === currentQuestion.correctAnswer
                    ? "bg-green-500 text-white shadow-md"
                    : "bg-red-500 text-white shadow-md";
              }
              return (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={showFeedback}
                  className={`p-3 rounded-xl font-bold text-lg border-2 border-red-200 transition-all duration-300 ${buttonClass}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Navigation and Feedback */}
          <div className="mt-6 flex flex-col items-center">
            <div className="flex gap-4 mb-4">
              <button
                onClick={prevQuestion}
                disabled={currentIndex === 0}
                className={`px-4 py-2 rounded-lg ${
                  currentIndex === 0
                    ? "bg-gray-300 text-gray-500"
                    : "bg-red-100 text-red-800 hover:bg-red-200"
                }`}
              >
                ← Previous
              </button>
              <button
                onClick={nextQuestion}
                disabled={!showFeedback}
                className={`px-4 py-2 rounded-lg ${
                  !showFeedback
                    ? "bg-gray-300 text-gray-500"
                    : "bg-red-100 text-red-800 hover:bg-red-200"
                }`}
              >
                Next →
              </button>
            </div>

            {showFeedback && (
              <div className="p-4 bg-white rounded-xl shadow-md text-center max-w-md">
                {isCorrect ? (
                  <h2 className="text-green-700 font-bold text-xl mb-2">
                    ✅ Correct!
                  </h2>
                ) : (
                  <>
                    <h2 className="text-red-700 font-bold text-xl mb-2">
                      ❌ Incorrect
                    </h2>
                    <p className="text-gray-800">
                      The correct number is{" "}
                      <strong>{currentQuestion.correctAnswer}</strong>
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="bg-white p-6 rounded-2xl shadow-xl max-w-md text-center">
          <h2 className="text-2xl font-bold text-green-700 mb-4">
            🎉 Well done!
          </h2>
          <p className="text-lg text-gray-700 mb-4">
            You've completed all {questions.length} questions!
          </p>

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
              <p className="text-sm mt-1">Total coins: {coinCount}</p>
            </div>
          )}

          <button
            onClick={resetQuiz}
            className="mt-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default EmergencyNumberQuiz;
