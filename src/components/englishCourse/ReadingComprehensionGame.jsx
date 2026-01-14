import { useState, useEffect } from "react";
import Confetti from "react-confetti";

const readingPassages = [
  {
    title: "The Beach Day",
    text: "Emma and Jake went to the beach with their parents. They built a big sandcastle and collected colorful shells. After lunch, they swam in the cool ocean water. Before leaving, they watched the beautiful sunset together.",
    questions: [
      {
        question: "Who went to the beach?",
        options: ["Only Emma", "Emma and Jake", "Just their parents"],
        correct: "Emma and Jake",
        explanation:
          "The text says 'Emma and Jake went to the beach with their parents.'",
      },
      {
        question: "What did they build?",
        options: ["A treehouse", "A sandcastle", "A snowman"],
        correct: "A sandcastle",
        explanation: "The text mentions 'They built a big sandcastle.'",
      },
      {
        question: "Where did they swim?",
        options: ["In a pool", "In the ocean", "In a lake"],
        correct: "In the ocean",
        explanation: "The text states 'they swam in the cool ocean water.'",
      },
    ],
  },
  {
    title: "The Lost Puppy",
    text: "While walking home from school, Mia found a small brown puppy by the park. It had no collar and looked scared. Mia waited with the puppy for 30 minutes, but no owner came. She decided to take it home and help find its family.",
    questions: [
      {
        question: "Where did Mia find the puppy?",
        options: ["At school", "By the park", "In her backyard"],
        correct: "By the park",
        explanation:
          "The text says 'Mia found a small brown puppy by the park.'",
      },
      {
        question: "How long did Mia wait?",
        options: ["10 minutes", "30 minutes", "1 hour"],
        correct: "30 minutes",
        explanation:
          "The text states 'Mia waited with the puppy for 30 minutes.'",
      },
      {
        question: "Why did Mia take the puppy home?",
        options: ["To keep it", "To find its family", "To sell it"],
        correct: "To find its family",
        explanation:
          "The text mentions 'She decided to take it home and help find its family.'",
      },
    ],
  },
  {
    title: "The Rainy Picnic",
    text: "The Johnson family planned a picnic in the forest. They packed sandwiches, fruit, and lemonade. Just as they started eating, dark clouds appeared. Heavy rain began falling, so they quickly packed up and ate their picnic at home instead.",
    questions: [
      {
        question: "What did the Johnsons plan to do?",
        options: ["Go swimming", "Have a picnic", "Visit a museum"],
        correct: "Have a picnic",
        explanation:
          "The text begins with 'The Johnson family planned a picnic in the forest.'",
      },
      {
        question: "What food did they NOT pack?",
        options: ["Sandwiches", "Fruit", "Pizza"],
        correct: "Pizza",
        explanation: "The text mentions sandwiches and fruit but not pizza.",
      },
      {
        question: "Why did they go home?",
        options: [
          "They forgot something",
          "It started raining",
          "They got tired",
        ],
        correct: "It started raining",
        explanation:
          "The text says 'Heavy rain began falling, so they quickly packed up.'",
      },
    ],
  },
];

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.9;
  speechSynthesis.speak(utterance);
}

export default function ReadingComprehensionGame({
  onExit,
  coinCount,
  setCoinCount,
}) {
  const [currentPassage, setCurrentPassage] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showPassage, setShowPassage] = useState(true);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const passage = readingPassages[currentPassage];
  const question = passage.questions[currentQuestion];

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

  const handleSelect = (option) => {
    setSelected(option);
    const correct = option === question.correct;
    setIsCorrect(correct);
    if (correct) {
      setCorrectCount((prev) => prev + 1);
      setCoinCount((prev) => prev + 5); // Reward 5 coins for each correct answer
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIsCorrect(null);

    if (currentQuestion + 1 < passage.questions.length) {
      setCurrentQuestion((prev) => prev + 1);
    } else if (currentPassage + 1 < readingPassages.length) {
      setCurrentPassage((prev) => prev + 1);
      setCurrentQuestion(0);
      setShowPassage(true);
      setCoinCount((prev) => prev + 20); // Reward 20 coins for completing a passage
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else {
      setCurrentPassage(-1); // game completed
      setCoinCount((prev) => prev + 50); // Reward 50 coins for completing all passages
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  };

  const handleTryAgain = () => {
    setSelected(null);
    setIsCorrect(null);
  };

  const handleRestart = () => {
    setCurrentPassage(0);
    setCurrentQuestion(0);
    setSelected(null);
    setIsCorrect(null);
    setCorrectCount(0);
    setShowPassage(true);
  };

  if (currentPassage === -1) {
    const totalQuestions = readingPassages.reduce(
      (total, passage) => total + passage.questions.length,
      0
    );

    return (
      <div className="w-screen h-screen bg-blue-100 flex items-center justify-center px-4 relative">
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

          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-3xl font-bold text-blue-700 mb-4">
            🎉 Reading Complete!
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            You've finished all the reading comprehension activities!
          </p>
          <p className="text-xl font-semibold text-black mb-6">
            ✅ Score: {correctCount} / {totalQuestions}
          </p>
          <div className="flex flex-col gap-4">
            <button
              onClick={handleRestart}
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold"
            >
              🔁 Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showInstructions) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center px-4 relative">
        <button
          onClick={onExit}
          className="absolute top-4 left-4 bg-white p-2 rounded-full shadow hover:scale-105 transition"
          aria-label="Exit game"
        >
          <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
        </button>

        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full">
          <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            📚 Reading Comprehension Guide
          </h1>

          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold mb-4 text-blue-800">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>
                <strong>Read the passage</strong> carefully or listen to it by
                clicking the 🔊 button
              </li>
              <li>
                <strong>Answer questions</strong> about what you read by
                selecting the correct option
              </li>
              <li>
                <strong>Check your answer</strong> - You'll see if you got it
                right or wrong
              </li>
              <li>
                <strong>Read the explanation</strong> to understand why an
                answer is correct
              </li>
              <li>
                <strong>Continue</strong> to the next question when you're ready
              </li>
            </ol>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg mb-6">
            <h2 className="text-xl font-bold mb-4 text-yellow-800">
              Tips for Success:
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Read the passage slowly and carefully</li>
              <li>You can read it more than once if needed</li>
              <li>
                Look back at the passage if you're not sure about an answer
              </li>
              <li>
                Use the 🔊 button to hear questions and answers read aloud
              </li>
              <li>Take your time - there's no rush!</li>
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

  if (showPassage) {
    return (
      <div className="w-screen h-screen bg-gradient-to-br from-indigo-100 to-indigo-300 flex items-center justify-center px-4 relative">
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

        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>

        <div className="max-w-2xl w-full flex flex-col items-center text-black bg-white p-8 rounded-xl shadow-lg relative z-10">
          <div className="absolute top-2 left-2 text-sm font-semibold text-gray-500">
            Passage {currentPassage + 1} of {readingPassages.length}
          </div>

          <h1 className="text-3xl font-bold mb-4 text-indigo-800">
            📖 {passage.title}
          </h1>

          <div className="text-lg mb-8 leading-relaxed text-justify">
            {passage.text}
          </div>

          <div className="flex gap-4 flex-wrap justify-center">
            <button
              onClick={() => {
                speak(passage.text);
              }}
              className="px-4 py-2 bg-indigo-400 hover:bg-indigo-500 text-white rounded font-bold flex items-center gap-2"
              aria-label="Hear passage read aloud"
            >
              🔊 Hear Passage
            </button>

            <button
              onClick={() => setShowPassage(false)}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded font-bold flex items-center gap-2"
            >
              Continue to Questions
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-indigo-100 to-indigo-300 flex items-center justify-center px-4 relative">
      {showConfetti && isCorrect && (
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

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      <div className="max-w-xl w-full flex flex-col items-center text-black relative z-10">
        <div className="w-full bg-white bg-opacity-80 rounded-lg p-4 mb-4">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full"
              style={{
                width: `${
                  ((currentPassage * passage.questions.length +
                    currentQuestion +
                    1) /
                    (readingPassages.length * passage.questions.length)) *
                  100
                }%`,
              }}
            ></div>
          </div>
          <div className="flex justify-between text-sm mt-1">
            <span>Progress</span>
            <span>
              {currentPassage * passage.questions.length + currentQuestion + 1}{" "}
              /{readingPassages.length * passage.questions.length}
            </span>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-2 text-indigo-800">
          📚 Reading Comprehension
        </h1>
        <p className="text-md font-semibold text-gray-800 mb-2">
          Passage {currentPassage + 1} of {readingPassages.length} • Question{" "}
          {currentQuestion + 1} of {passage.questions.length}
        </p>
        <p className="text-lg font-semibold mb-4 text-center">
          {question.question}
        </p>

        <div className="flex flex-wrap gap-4 justify-center mb-6">
          {question.options.map((opt, idx) => {
            const isSelectedOpt = selected === opt;
            const resultClass =
              isSelectedOpt && isCorrect
                ? "bg-green-200 border-green-500"
                : isSelectedOpt && !isCorrect
                ? "bg-red-200 border-red-500"
                : "bg-white hover:bg-indigo-100";

            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt)}
                disabled={!!selected}
                className={`transition-all duration-200 border-2 px-6 py-3 rounded-xl font-semibold text-lg ${resultClass}`}
                aria-label={`Option ${idx + 1}: ${opt}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        <div className="flex gap-4 mb-4 flex-wrap justify-center">
          <button
            onClick={() => {
              speak(question.question);
              if (selected)
                speak(
                  `You selected ${selected}. ${
                    isCorrect
                      ? "Correct!"
                      : "Incorrect. The answer is " + question.correct
                  }`
                );
            }}
            className="px-4 py-2 bg-indigo-400 hover:bg-indigo-500 text-white rounded font-bold flex items-center gap-2"
            aria-label="Hear question and answer feedback"
          >
            🔊 Hear Question
          </button>

          {selected && (
            <>
              {isCorrect ? (
                <button
                  onClick={handleNext}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold"
                >
                  {currentQuestion + 1 < passage.questions.length
                    ? "Next Question"
                    : currentPassage + 1 < readingPassages.length
                    ? "Next Passage"
                    : "Finish"}
                </button>
              ) : (
                <>
                  <button
                    onClick={handleTryAgain}
                    className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded font-bold flex items-center gap-2"
                  >
                    🔁 Try Again
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold"
                  >
                    Continue
                  </button>
                </>
              )}
            </>
          )}
        </div>

        {selected && (
          <div className="mt-2 text-lg text-center bg-white p-4 rounded-lg shadow">
            {isCorrect ? (
              <div className="text-green-700 font-bold flex items-center justify-center gap-2">
                <span className="text-2xl">🎉</span> Correct! +5 coins
              </div>
            ) : (
              <div className="text-red-600 font-bold flex items-center justify-center gap-2">
                <span className="text-2xl">❌</span> Incorrect
              </div>
            )}
            <p className="mt-2 text-gray-800">{question.explanation}</p>
          </div>
        )}

        <div className="flex gap-4 mt-4">
          <button
            onClick={() => setShowPassage(true)}
            className="text-indigo-700 underline hover:text-indigo-900"
            aria-label="Review passage"
          >
            ↻ Review Passage
          </button>
        </div>
      </div>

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
}
