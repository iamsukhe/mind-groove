import { useState, useEffect } from "react";
import Confetti from "react-confetti";

const punctuationQuestions = [
  {
    sentence: "What time is it",
    options: [".", "?", "!"],
    correct: "?",
    full: "What time is it?",
    hint: "Use a question mark when asking something",
    rule: "Question marks (?) go at the end of questions",
  },
  {
    sentence: "She said hello to me",
    options: [".", "?", "!"],
    correct: ".",
    full: "She said hello to me.",
    hint: "Use a period for regular statements",
    rule: "Periods (.) go at the end of normal sentences",
  },
  {
    sentence: "Watch out",
    options: [".", "?", "!"],
    correct: "!",
    full: "Watch out!",
    hint: "Use an exclamation for strong feelings or warnings",
    rule: "Exclamation marks (!) show excitement or urgency",
  },
  {
    sentence: "My favorite colors are red blue and green",
    options: [",", ";", ":"],
    correct: ",",
    full: "My favorite colors are red, blue, and green.",
    hint: "Use commas to separate items in a list",
    rule: "Commas (,) separate items in a series",
  },
  {
    sentence: "The teacher asked Are you ready",
    options: ["“ ”", "( )", "- -"],
    correct: "“ ”",
    full: "The teacher asked, “Are you ready?”",
    hint: "Use quotation marks around exact words someone says",
    rule: "Quotation marks (“ ”) go around spoken words",
  },
  {
    sentence: "Dont touch that",
    options: ["'", "’", "`"],
    correct: "’",
    full: "Don't touch that!",
    hint: "Use an apostrophe in contractions like don't",
    rule: "Apostrophes (') show missing letters in contractions",
  },
  {
    sentence: "We need milk eggs and bread",
    options: [",", ".", ":"],
    correct: ",",
    full: "We need milk, eggs, and bread.",
    hint: "Remember to separate list items with commas",
    rule: "Use commas between items in a list",
  },
  {
    sentence: "Wow That was amazing",
    options: [",", "!", "?"],
    correct: "!",
    full: "Wow! That was amazing!",
    hint: "Use exclamation marks for excited words",
    rule: "Exclamations (!) show strong feelings",
  },
  {
    sentence: "His birthday is July 4 1990",
    options: [",", ".", ";"],
    correct: ",",
    full: "His birthday is July 4, 1990.",
    hint: "Use a comma between the day and year in dates",
    rule: "Commas separate dates (July 4, 1990)",
  },
  {
    sentence: "The three primary colors are red yellow and blue",
    options: [",", ";", ":"],
    correct: ",",
    full: "The three primary colors are red, yellow, and blue.",
    hint: "Commas help separate items in a list",
    rule: "Always use commas between items in a series",
  },
];

function speak(text, rate = 0.8) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1.1; // Slightly higher pitch for clarity
  speechSynthesis.cancel(); // Cancel any previous speech
  speechSynthesis.speak(utterance);
}

export default function PunctuationPracticeGame({
  onExit,
  coinCount,
  setCoinCount,
}) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showRule, setShowRule] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [visualFeedback, setVisualFeedback] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [coinsEarned, setCoinsEarned] = useState(0);

  const question = punctuationQuestions[current];

  useEffect(() => {
    if (showInstructions) {
      speak("Welcome to Punctuation Practice! Let's learn how to play.", 0.7);
    }
  }, [showInstructions]);

  const handleSelect = (option) => {
    setSelected(option);
    const correct = option === question.correct;
    setIsCorrect(correct);

    // Visual feedback animation
    setVisualFeedback(correct ? "correct" : "incorrect");
    setTimeout(() => setVisualFeedback(null), 1000);

    speak(question.sentence + option, 0.8);
    if (correct) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIsCorrect(null);
    setShowHint(false);
    setShowRule(false);
    if (current + 1 < punctuationQuestions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      // Game completed - calculate coins earned
      const earned = Math.floor(correctCount * 2); // 2 coins per correct answer
      setCoinsEarned(earned);
      setCoinCount((prev) => prev + earned);
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        setCurrent(-1); // game completed
        speak("Great job completing the game! You did very well!", 0.7);
      }, 3000);
    }
  };

  const handleTryAgain = () => {
    setSelected(null);
    setIsCorrect(null);
    setShowHint(false);
    setShowRule(false);
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setIsCorrect(null);
    setCorrectCount(0);
    setShowHint(false);
    setShowRule(false);
  };

  if (showInstructions) {
    return (
      <div className="w-screen h-screen bg-blue-50 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-2xl w-full">
          <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
            ✏️ Welcome to Punctuation Practice!
          </h1>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 text-blue-600">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>Read the sentence with the missing punctuation</li>
              <li>
                Choose the punctuation mark that completes the sentence
                correctly
              </li>
              <li>Click on your answer to check if it's right</li>
              <li>Listen to the complete sentence with punctuation</li>
              <li>Use hints if you need help</li>
            </ol>
          </div>

          <div className="mb-8 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h2 className="text-xl font-bold mb-2 text-blue-600">Example:</h2>
            <p className="font-semibold text-gray-800 mb-2">
              Where are you going_
            </p>
            <div className="flex gap-3 justify-center mb-3">
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                .
              </button>
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                ?
              </button>
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                !
              </button>
            </div>
            <p className="text-green-600 font-semibold">
              "Where are you going?" is correct because it's a question!
            </p>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setShowInstructions(false)}
              className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-lg"
            >
              Start Playing
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (current === -1) {
    return (
      <div className="w-screen h-screen bg-blue-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-lg w-full relative">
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

          <h1 className="text-3xl font-bold text-blue-700 mb-4">
            🎉 Amazing Work!
          </h1>

          <div className="mb-6">
            <p className="text-lg text-gray-700 mb-2">
              You've completed Punctuation Practice!
            </p>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              ✅ {correctCount} / {punctuationQuestions.length}
            </div>
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{
                  width: `${
                    (correctCount / punctuationQuestions.length) * 100
                  }%`,
                }}
              ></div>
            </div>
            <p className="text-lg font-bold text-yellow-600 mt-4">
              🪙 Earned {coinsEarned} coins!
            </p>
          </div>

          {correctCount === punctuationQuestions.length ? (
            <div className="animate-bounce text-5xl mb-4">🏆</div>
          ) : correctCount >= punctuationQuestions.length * 0.7 ? (
            <div className="text-4xl mb-4">⭐</div>
          ) : null}

          <div className="flex flex-col gap-3">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold flex items-center justify-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Play Again
            </button>
            <button
              onClick={onExit}
              className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-full font-bold flex items-center justify-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300 flex items-center justify-center px-4 relative">
      {/* Celebration confetti */}
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}

      {/* Visual feedback overlay */}
      {visualFeedback === "correct" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-green-100 bg-opacity-70 rounded-full p-10 animate-ping"></div>
        </div>
      )}
      {visualFeedback === "incorrect" && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-red-100 bg-opacity-70 rounded-full p-10 animate-ping"></div>
        </div>
      )}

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

      <div className="max-w-xl w-full flex flex-col items-center text-black">
        <div className="bg-white p-6 rounded-xl shadow-lg w-full mb-4 border-4 border-blue-500">
          <h1 className="text-3xl font-bold mb-2 text-blue-700 text-center">
            ✏️ Punctuation Practice
          </h1>

          <div className="w-full bg-blue-100 rounded-full h-4 mb-4">
            <div
              className="bg-blue-500 h-4 rounded-full transition-all duration-300"
              style={{
                width: `${
                  ((current + 1) / punctuationQuestions.length) * 100
                }%`,
              }}
            ></div>
          </div>

          <p className="text-md font-semibold text-gray-800 mb-4 text-center">
            Question {current + 1} of {punctuationQuestions.length} — ✅{" "}
            {correctCount}
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md w-full mb-6 border-2 border-gray-300">
          <div className="bg-gray-100 p-4 rounded-lg mb-4">
            <p className="text-2xl font-bold text-center">
              {question.sentence}
              <span className="text-red-500 animate-pulse">_</span>
            </p>
          </div>

          <p className="text-lg font-semibold mb-4 text-center">
            Choose the correct punctuation:
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-4">
            {question.options.map((opt, idx) => {
              const isSelectedOpt = selected === opt;
              const resultClass =
                isSelectedOpt && isCorrect
                  ? "bg-green-100 border-green-500 text-green-800"
                  : isSelectedOpt && !isCorrect
                  ? "bg-red-100 border-red-500 text-red-800"
                  : "bg-blue-100 hover:bg-blue-200 text-gray-800";

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(opt)}
                  disabled={!!selected}
                  className={`transition-all duration-200 border-2 px-6 py-3 rounded-xl font-bold text-2xl ${resultClass} min-w-[60px]`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-3 justify-center mt-4">
            <button
              onClick={() => {
                setShowHint(!showHint);
                setShowRule(false);
              }}
              className={`px-4 py-2 rounded font-bold flex items-center ${
                showHint
                  ? "bg-yellow-500 text-white"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              Hint
            </button>

            <button
              onClick={() => {
                setShowRule(!showRule);
                setShowHint(false);
              }}
              className={`px-4 py-2 rounded font-bold flex items-center ${
                showRule
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 text-blue-800"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Punctuation Rule
            </button>

            <button
              onClick={() => speak(question.full)}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-bold flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
              Hear Answer
            </button>
          </div>

          {showHint && (
            <div className="mt-4 bg-yellow-50 p-3 rounded-lg border border-yellow-200">
              <p className="text-yellow-800 font-medium">{question.hint}</p>
            </div>
          )}

          {showRule && (
            <div className="mt-4 bg-blue-50 p-3 rounded-lg border border-blue-200">
              <p className="text-blue-800 font-medium">{question.rule}</p>
            </div>
          )}
        </div>

        {selected && (
          <div className="w-full bg-white p-4 rounded-xl shadow-md border-2 border-gray-300">
            <div
              className={`text-xl font-bold mb-4 text-center ${
                isCorrect ? "text-green-600" : "text-red-600"
              }`}
            >
              {isCorrect ? (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl">🎉</span>
                  <span>Perfect! That's correct!</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl">❌</span>
                  <span>Correct answer: {question.full}</span>
                </div>
              )}
            </div>

            <div className="flex justify-center gap-4">
              {!isCorrect && (
                <button
                  onClick={handleTryAgain}
                  className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-bold"
                >
                  Try Again
                </button>
              )}

              <button
                onClick={handleNext}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold"
              >
                {current + 1 < punctuationQuestions.length
                  ? "Next Question"
                  : "Finish Game"}
              </button>
            </div>
          </div>
        )}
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
