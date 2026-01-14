import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const countingActivities = {
  basic: [
    {
      type: "forward",
      range: [1, 10],
      prompt: "Count from 1 to 10",
      inputs: 10,
      answer: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    },
    {
      type: "backward",
      range: [10, 1],
      prompt: "Count down from 10 to 1",
      inputs: 10,
      answer: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    },
    {
      type: "objects",
      objects: ["🍎", "🍎", "🍎", "🍎"],
      prompt: "How many apples are there?",
      answer: "4",
    },
    {
      type: "objects",
      objects: ["🐶", "🐶", "🐶", "🐶", "🐶", "🐶"],
      prompt: "Count the dogs",
      answer: "6",
    },
    {
      type: "objects",
      objects: ["✏️", "✏️", "✏️"],
      prompt: "How many pencils do you see?",
      answer: "3",
    },
  ],
  skip: [
    {
      type: "forward",
      step: 2,
      range: [2, 20],
      prompt: "Count in 2s to 20",
      inputs: 10,
      answer: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
    },
    {
      type: "forward",
      step: 5,
      range: [5, 50],
      prompt: "Count in 5s to 50",
      inputs: 10,
      answer: [5, 10, 15, 20, 25, 30, 35, 40, 45, 50],
    },
    {
      type: "forward",
      step: 10,
      range: [10, 100],
      prompt: "Count in 10s to 100",
      inputs: 10,
      answer: [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    },
    {
      type: "sequence",
      sequence: [10, 20, null, null],
      inputs: 2,
      answer: [30, 40],
      prompt: "Complete the sequence: 10, 20, __, __",
    },
    {
      type: "sequence",
      sequence: [3, 6, null, null, null],
      inputs: 3,
      answer: [9, 12, 15],
      prompt: "Complete the pattern: 3, 6, __, __, __",
    },
  ],
};

export default function CountingGame({ onExit, coinCount, setCoinCount }) {
  const [mode, setMode] = useState(null);
  const [currentActivity, setCurrentActivity] = useState(0);
  const [numberInputs, setNumberInputs] = useState(Array(10).fill(""));
  const [feedback, setFeedback] = useState("");
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [visualFeedback, setVisualFeedback] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const activities = mode ? countingActivities[mode] : [];
  const activity = activities[currentActivity];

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

  useEffect(() => {
    // Reset inputs when activity changes
    setNumberInputs(Array(activity?.inputs || 10).fill(""));
    setFeedback("");
    setIsCorrect(null);
  }, [currentActivity, mode, activity?.inputs]);

  const playSound = (sound) => {
    new Howl({
      src: [`/assets/audio/${sound}.mp3`],
      volume: 0.5,
    }).play();
  };

  const speak = (text) => {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 1.2;
    speechSynthesis.speak(utterance);
  };

  const handleNumberInputChange = (index, value) => {
    const newInputs = [...numberInputs];
    newInputs[index] = value;
    setNumberInputs(newInputs);
  };

  const checkAnswer = () => {
    if (activity.type === "objects") {
      const correct = numberInputs[0] === activity.answer;
      if (correct) {
        playSound("success");
        setFeedback("🎉 Correct! Well done! +5 coins");
        setIsCorrect(true);
        setScore(score + 1);
        setVisualFeedback("success");
        setCoinCount((prev) => prev + 5);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        playSound("wrong");
        setFeedback("❌ Try again!");
        setIsCorrect(false);
        setVisualFeedback("error");
      }
      return;
    } else if (activity.type === "sequence") {
      const userAnswers = numberInputs
        .slice(0, activity.inputs)
        .map((input) => parseInt(input) || 0);

      const correct =
        JSON.stringify(userAnswers) === JSON.stringify(activity.answer);

      if (correct) {
        playSound("success");
        setFeedback("🎉 Perfect! You completed the sequence! +5 coins");
        setIsCorrect(true);
        setScore(score + 1);
        setVisualFeedback("success");
        setCoinCount((prev) => prev + 5);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        playSound("wrong");
        setFeedback("❌ Try again!");
        setIsCorrect(false);
        setVisualFeedback("error");
      }
    } else {
      const userAnswers = numberInputs.map((input) => parseInt(input) || 0);
      const correct =
        JSON.stringify(userAnswers.slice(0, activity.answer.length)) ===
        JSON.stringify(activity.answer);

      if (correct) {
        playSound("success");
        setFeedback("🎉 Perfect counting! +5 coins");
        setIsCorrect(true);
        setScore(score + 1);
        setVisualFeedback("success");
        setCoinCount((prev) => prev + 5);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2000);
      } else {
        playSound("wrong");
        setFeedback("❌ Some numbers are incorrect");
        setIsCorrect(false);
        setVisualFeedback("error");

        const newInputs = numberInputs.map((input, index) => {
          if (index >= activity.answer.length) return input;
          const num = parseInt(input) || 0;
          return num === activity.answer[index] ? input : "";
        });
        setNumberInputs(newInputs);
      }
    }
  };

  const handleNext = () => {
    if (currentActivity + 1 < activities.length) {
      setCurrentActivity(currentActivity + 1);
      setCoinCount((prev) => prev + 10); // Reward for completing activity
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    } else {
      setCurrentActivity(-1); // Game completed
      setCoinCount((prev) => prev + 50); // Large reward for completing all activities
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleRestart = () => {
    setCurrentActivity(0);
    setScore(0);
    setShowInstructions(true);
  };

  const showCorrectAnswer = () => {
    const newInputs = [...numberInputs];
    if (activity.type === "sequence") {
      activity.answer.forEach((num, index) => {
        newInputs[index] = num.toString();
      });
    } else {
      activity.answer.forEach((num, index) => {
        newInputs[index] = num.toString();
      });
    }
    setNumberInputs(newInputs);
    speak(activity.answer.join(", "));
  };

  const clearAllInputs = () => {
    setNumberInputs(Array(activity.inputs || 10).fill(""));
    setFeedback("");
    setIsCorrect(null);
  };

  if (!mode) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-6 relative">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={200}
          />
        )}

        <button
          onClick={onExit}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
          aria-label="Exit game"
        >
          <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
        </button>

        <div className="absolute top-4 right-4 flex items-center bg-yellow-100 px-3 py-1 rounded-full">
          <span className="font-bold text-yellow-700">{coinCount}</span>
          <span className="ml-1">🪙</span>
        </div>

        <h1 className="text-3xl font-bold mb-8 text-blue-800 text-center">
          Counting Practice
        </h1>

        <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mb-8">
          <h2 className="text-xl font-bold mb-4 text-blue-700">Game Guide:</h2>
          <ol className="list-decimal pl-5 space-y-2 text-gray-700">
            <li>
              <strong>Choose a mode</strong> - Basic counting or skip counting
            </li>
            <li>
              <strong>Read/listen</strong> to the counting prompt
            </li>
            <li>
              <strong>Enter your answers</strong> in the boxes provided
            </li>
            <li>
              <strong>Check your answer</strong> to see if you're correct
            </li>
            <li>
              <strong>Use the 🔊 button</strong> to hear questions and answers
            </li>
          </ol>
        </div>

        <div className="flex flex-col gap-6 items-center">
          <button
            onClick={() => setMode("basic")}
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xl font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2"
            aria-label="Basic counting mode"
          >
            <span className="text-2xl">🔢</span> Basic Counting
          </button>

          <button
            onClick={() => setMode("skip")}
            className="px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white rounded-xl text-xl font-bold shadow-lg transition-all hover:scale-105 flex items-center gap-2"
            aria-label="Skip counting mode"
          >
            <span className="text-2xl">✨</span> Skip Counting
          </button>

          <button
            onClick={() => setShowHelp(true)}
            className="text-blue-600 underline mt-4 hover:text-blue-800"
            aria-label="Show help"
          >
            What's the difference between modes?
          </button>

          {showHelp && (
            <div className="bg-white p-6 rounded-lg shadow-lg mt-4 max-w-md">
              <h3 className="font-bold text-lg mb-2 text-center">
                About Counting Modes
              </h3>
              <div className="mb-4">
                <p className="font-semibold text-green-600">
                  🔢 Basic Counting:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>Counting forward (1, 2, 3...)</li>
                  <li>Counting backward (10, 9, 8...)</li>
                  <li>Counting objects (🍎🍎🍎 = 3)</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-purple-600">
                  ✨ Skip Counting:
                </p>
                <ul className="list-disc pl-5 space-y-1 text-gray-700">
                  <li>Counting by 2s (2, 4, 6...)</li>
                  <li>Counting by 5s (5, 10, 15...)</li>
                  <li>Counting by 10s (10, 20, 30...)</li>
                  <li>Completing number patterns</li>
                </ul>
              </div>
              <button
                onClick={() => setShowHelp(false)}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg w-full"
              >
                Got it!
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (showInstructions) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center px-4 relative">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={100}
          />
        )}

        <button
          onClick={onExit}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
          aria-label="Exit game"
        >
          <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
        </button>

        <div className="absolute top-4 right-4 flex items-center bg-yellow-100 px-3 py-1 rounded-full">
          <span className="font-bold text-yellow-700">{coinCount}</span>
          <span className="ml-1">🪙</span>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full">
          <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            {mode === "basic" ? "🔢 Basic Counting" : "✨ Skip Counting"} Guide
          </h1>

          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold mb-4 text-blue-800">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>
                <strong>Read the prompt</strong> or listen by clicking the 🔊
                button
              </li>
              <li>
                <strong>Enter your answers</strong> in the boxes provided
              </li>
              <li>
                <strong>Click "Check Answer"</strong> when you're done
              </li>
              <li>
                <strong>See feedback</strong> - Green means correct, red means
                try again
              </li>
              <li>
                <strong>Use the buttons</strong> to show answers, clear inputs,
                or hear numbers
              </li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-800">
              Tips for Success:
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Take your time - there's no rush</li>
              <li>Use the 🔊 button to hear numbers read aloud</li>
              <li>Click on objects to hear their count</li>
              <li>If stuck, use "Show Answer" to learn the correct sequence</li>
              <li>Practice makes perfect!</li>
            </ul>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setShowInstructions(false)}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold text-lg"
            >
              I'm Ready to Start!
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentActivity === -1) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center px-4 relative">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={500}
          />
        )}

        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-lg w-full relative z-10">
          <button
            onClick={onExit}
            className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
            aria-label="Exit game"
          >
            <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
          </button>

          <div className="absolute top-4 right-4 flex items-center bg-yellow-100 px-3 py-1 rounded-full">
            <span className="font-bold text-yellow-700">{coinCount}</span>
            <span className="ml-1">🪙</span>
          </div>

          <h1 className="text-3xl font-bold text-blue-700 mb-4">
            🎉 Great Job!
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            You completed all {activities.length} activities!
          </p>
          <p className="text-xl font-semibold text-black mb-6">
            ✅ Final Score: {score} / {activities.length}
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold"
            >
              🔁 Play Again
            </button>
            <button
              onClick={() => setMode(null)}
              className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-bold"
            >
              Change Mode
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex flex-col items-center justify-center p-6 relative">
      {/* Visual feedback overlay */}
      {visualFeedback === "success" && (
        <div className="absolute inset-0 bg-green-500 bg-opacity-20 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-8xl animate-bounce">🎉</div>
        </div>
      )}
      {visualFeedback === "error" && (
        <div className="absolute inset-0 bg-red-500 bg-opacity-20 flex items-center justify-center z-10 pointer-events-none">
          <div className="text-8xl animate-pulse">❌</div>
        </div>
      )}

      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={100}
        />
      )}

      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
        aria-label="Exit game"
      >
        <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
      </button>

      <button
        onClick={() => setShowInstructions(true)}
        className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
        aria-label="Show instructions"
      >
        <span className="text-xl">❓</span>
      </button>

      <div className="absolute top-4 right-16 flex items-center bg-yellow-100 px-3 py-1 rounded-full">
        <span className="font-bold text-yellow-700">{coinCount}</span>
        <span className="ml-1">🪙</span>
      </div>

      <div className="max-w-xl w-full flex flex-col items-center text-black bg-white p-8 rounded-xl shadow-lg relative z-10">
        <div className="w-full bg-gray-100 p-2 rounded-lg mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium">Progress</span>
            <span className="text-sm font-medium">
              Activity {currentActivity + 1} of {activities.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full"
              style={{
                width: `${(currentActivity / activities.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-4 text-blue-800 text-center">
          {mode === "basic" ? "🔢 Basic Counting" : "✨ Skip Counting"}
        </h1>

        <div className="flex justify-between items-center w-full mb-6">
          <div className="text-lg font-semibold">{activity.prompt}</div>
          <button
            onClick={() => speak(activity.prompt)}
            className="p-2 bg-blue-100 rounded-full hover:bg-blue-200"
            aria-label="Hear prompt"
          >
            🔊
          </button>
        </div>

        {activity.type === "objects" && (
          <>
            <div className="flex flex-wrap gap-4 justify-center mb-6">
              {activity.objects.map((obj, i) => (
                <span
                  key={i}
                  className="text-4xl hover:scale-110 transition-transform cursor-pointer"
                  onClick={() => speak((i + 1).toString())}
                  aria-label={`Object ${i + 1}`}
                >
                  {obj}
                </span>
              ))}
            </div>
            <div className="w-full mb-6">
              <input
                value={numberInputs[0]}
                onChange={(e) => handleNumberInputChange(0, e.target.value)}
                placeholder="Enter the number"
                className="text-white px-4 py-2 border-2 border-blue-300 rounded-lg w-full text-center text-lg bg-blue-500 placeholder-white"
                aria-label="Answer input"
              />
            </div>
          </>
        )}

        {(activity.type === "forward" || activity.type === "backward") && (
          <div className="w-full mb-6">
            <div className="grid grid-cols-5 gap-2 mb-4">
              {Array.from({ length: activity.inputs }).map((_, index) => (
                <div key={index} className="flex flex-col items-center">
                  <input
                    value={numberInputs[index]}
                    onChange={(e) =>
                      handleNumberInputChange(index, e.target.value)
                    }
                    className={`text-white w-12 h-12 border-2 rounded-lg text-center text-xl ${
                      isCorrect === false &&
                      numberInputs[index] &&
                      parseInt(numberInputs[index]) !== activity.answer[index]
                        ? "border-red-500 bg-red-50"
                        : "border-blue-300"
                    }`}
                    aria-label={`Number input ${index + 1}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={showCorrectAnswer}
                className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                aria-label="Show correct answer"
              >
                Show Answer
              </button>
              <button
                onClick={clearAllInputs}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                aria-label="Clear all inputs"
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {activity.type === "sequence" && (
          <div className="mb-6 text-xl flex justify-center items-center flex-wrap">
            {activity.sequence.map((num, i) => (
              <span key={i} className="mx-2">
                {num === null ? (
                  <input
                    className="text-white w-16 border-b-2 border-blue-500 text-center text-xl"
                    onChange={(e) => {
                      const inputIndex = activity.sequence
                        .slice(0, i)
                        .filter((x) => x === null).length;
                      handleNumberInputChange(inputIndex, e.target.value);
                    }}
                    value={
                      numberInputs[
                        activity.sequence.slice(0, i).filter((x) => x === null)
                          .length
                      ] || ""
                    }
                    aria-label={`Sequence input ${i + 1}`}
                  />
                ) : (
                  <span className="text-2xl">{num}, </span>
                )}
              </span>
            ))}
          </div>
        )}

        <div className="mt-6 flex gap-4 flex-wrap justify-center">
          <button
            onClick={checkAnswer}
            className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold"
            aria-label="Check answer"
          >
            Check Answer
          </button>

          {isCorrect && (
            <button
              onClick={handleNext}
              className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
              aria-label="Next challenge"
            >
              Next Challenge
            </button>
          )}
        </div>

        {feedback && (
          <div
            className={`mt-4 p-3 rounded-lg text-center ${
              isCorrect
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {feedback}
          </div>
        )}

        <div className="mt-6 text-lg font-semibold">
          Score: {score} / {activities.length}
        </div>
      </div>
    </div>
  );
}
