import { useState, useEffect } from "react";

const grammarQuestions = [
  {
    sentence: "She has ___ umbrella in her bag.",
    options: ["a", "an", "the"],
    correct: "an",
    full: "She has an umbrella in her bag.",
    hint: "Use 'an' before words that start with vowel sounds like 'umbrella'",
    rule: "We use 'an' before words that start with vowel sounds (a, e, i, o, u)",
  },
  {
    sentence: "I ___ like carrots.",
    options: ["doesn't", "don't", "isn't"],
    correct: "don't",
    full: "I don't like carrots.",
    hint: "Use 'don't' with 'I' when talking about things you don't like",
    rule: "With 'I' and 'you', we use 'don't' for negative sentences",
  },
  {
    sentence: "Can you see ___ over there?",
    options: ["they", "them", "their"],
    correct: "them",
    full: "Can you see them over there?",
    hint: "Use 'them' when referring to people as the object of the sentence",
    rule: "'Them' is the object pronoun we use after verbs",
  },
  {
    sentence: "They ___ playing in the garden.",
    options: ["was", "were", "is"],
    correct: "were",
    full: "They were playing in the garden.",
    hint: "Use 'were' when talking about multiple people in the past",
    rule: "With 'they', we use 'were' for past tense",
  },
  {
    sentence: "He ___ to school yesterday.",
    options: ["go", "went", "goes"],
    correct: "went",
    full: "He went to school yesterday.",
    hint: "Use 'went' when talking about something that happened in the past",
    rule: "'Went' is the past tense of 'go'",
  },
  {
    sentence: "We will go swimming ___ it doesn't rain.",
    options: ["because", "if", "and"],
    correct: "if",
    full: "We will go swimming if it doesn't rain.",
    hint: "Use 'if' when something might happen but isn't certain",
    rule: "We use 'if' for conditions that might happen",
  },
  {
    sentence: "I will call you ___ I get home.",
    options: ["before", "after", "when"],
    correct: "when",
    full: "I will call you when I get home.",
    hint: "Use 'when' for things that will definitely happen at a certain time",
    rule: "'When' is used for definite future events",
  },
  {
    sentence: "She ___ a book every night before bed.",
    options: ["read", "reads", "reading"],
    correct: "reads",
    full: "She reads a book every night before bed.",
    hint: "Use 'reads' when talking about what one person does regularly",
    rule: "With 'she/he', we add 's' to verbs in present tense",
  },
  {
    sentence: "We ___ finished our homework already.",
    options: ["have", "has", "having"],
    correct: "have",
    full: "We have finished our homework already.",
    hint: "Use 'have' with 'we' when talking about completed actions",
    rule: "'Have' is used with 'we' in present perfect tense",
  },
  {
    sentence: "If it ___ tomorrow, we'll stay indoors.",
    options: ["rains", "rain", "raining"],
    correct: "rains",
    full: "If it rains tomorrow, we'll stay indoors.",
    hint: "Use 'rains' when talking about possible future weather",
    rule: "With 'it', we use 'rains' for present tense",
  },
];

function speak(text, rate = 0.8) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1.1; // Slightly higher pitch for clarity
  speechSynthesis.cancel(); // Cancel any previous speech
  speechSynthesis.speak(utterance);
}

export default function GrammarFixItGame({ onExit, coinCount, setCoinCount }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showRule, setShowRule] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [visualFeedback, setVisualFeedback] = useState(null);

  const question = grammarQuestions[current];

  useEffect(() => {
    if (showInstructions) {
      speak(
        "Welcome to the Grammar Fix-It Game! Let's learn how to play.",
        0.7
      );
    }
  }, [showInstructions]);

  const handleSelect = (option) => {
    setSelected(option);
    const correct = option === question.correct;
    setIsCorrect(correct);

    // Visual feedback animation
    setVisualFeedback(correct ? "correct" : "incorrect");
    setTimeout(() => setVisualFeedback(null), 1000);

    speak(question.sentence.replace("___", option), 0.8);
    if (correct) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIsCorrect(null);
    setShowHint(false);
    setShowRule(false);
    if (current + 1 < grammarQuestions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setCurrent(-1); // game completed
      setCoinCount(coinCount + correctCount);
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
            ✍️ Welcome to Grammar Fix-It!
          </h1>

          <div className="mb-8">
            <h2 className="text-xl font-bold mb-3 text-blue-600">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-3 text-gray-700">
              <li>Read the sentence with the missing word</li>
              <li>Choose the word that makes the sentence correct</li>
              <li>Click on your answer to check if it's right</li>
              <li>Listen to the complete sentence</li>
              <li>Use hints if you need help</li>
            </ol>
          </div>

          <div className="mb-8 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h2 className="text-xl font-bold mb-2 text-blue-600">Example:</h2>
            <p className="font-semibold text-gray-800 mb-2">
              She ___ to school every day.
            </p>
            <div className="flex gap-3 justify-center mb-3">
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                go
              </button>
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                goes
              </button>
              <button className="text-black px-4 py-2 bg-white border-2 border-gray-300 rounded-lg">
                going
              </button>
            </div>
            <p className="text-green-600 font-semibold">
              "She goes to school every day." is correct!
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
      <div className="w-screen h-screen bg-green-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-lg w-full relative">
          {/* Coin display */}
          <div className="absolute top-4 left-4  bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-6 h-6 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-3xl font-bold text-green-700 mb-4">
            🎉 Amazing Work!
          </h1>

          <div className="mb-6">
            <p className="text-lg text-gray-700 mb-2">
              You've completed the Grammar Fix-It Game!
            </p>
            <div className="text-4xl font-bold text-blue-600 mb-4">
              ✅ {correctCount} / {grammarQuestions.length}
            </div>
            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 transition-all duration-500"
                style={{
                  width: `${(correctCount / grammarQuestions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          {correctCount === grammarQuestions.length ? (
            <div className="animate-bounce text-5xl mb-4">🏆</div>
          ) : correctCount >= grammarQuestions.length * 0.7 ? (
            <div className="text-4xl mb-4">⭐</div>
          ) : null}

          <div className="flex flex-col gap-3">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold flex items-center justify-center gap-2"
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
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Back to Menu
            </button>
          </div>

          {/* Coins earned message */}
          <div className="mt-6 text-xl font-bold text-green-600">
            You earned 10 coins for completing the game!
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 flex items-center justify-center px-4 relative">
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

      {/* Help button */}
      <button
        onClick={() => setShowInstructions(true)}
        className="absolute top-4 right-4 bg-blue-500 text-white p-2 rounded-full shadow hover:bg-blue-600"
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
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </button>

      <div className="max-w-xl w-full flex flex-col items-center text-black">
        <h1 className="text-3xl font-bold mb-2 text-yellow-800">
          ✍️ Grammar Fix-It
        </h1>

        <div className="w-full bg-white bg-opacity-50 rounded-full h-4 mb-4">
          <div
            className="bg-yellow-500 h-4 rounded-full transition-all duration-300"
            style={{
              width: `${((current + 1) / grammarQuestions.length) * 100}%`,
            }}
          ></div>
        </div>

        <p className="text-md font-semibold text-gray-800 mb-4">
          Question {current + 1} of {grammarQuestions.length} — ✅{" "}
          {correctCount}
        </p>

        <div className="bg-white p-6 rounded-xl shadow-md w-full mb-6">
          <p className="text-xl font-bold mb-6 text-center">
            {question.sentence}
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-4">
            {question.options.map((opt, idx) => {
              const isSelectedOpt = selected === opt;
              const resultClass =
                isSelectedOpt && isCorrect
                  ? "bg-green-100 border-green-500"
                  : isSelectedOpt && !isCorrect
                  ? "bg-red-100 border-red-500"
                  : "bg-white hover:bg-yellow-50";

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(opt)}
                  disabled={!!selected}
                  className={`transition-all duration-200 border-2 px-6 py-3 rounded-xl font-semibold text-lg ${resultClass} flex-1 min-w-[100px]`}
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
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
              Grammar Rule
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
          <div className="w-full bg-white p-4 rounded-xl shadow-md">
            <div
              className={`text-xl font-bold mb-4 text-center ${
                isCorrect ? "text-green-600" : "text-red-600"
              }`}
            >
              {isCorrect ? (
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl">🎉</span>
                  <span>Great job! That's correct!</span>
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
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
              >
                {current + 1 < grammarQuestions.length
                  ? "Next Question"
                  : "Finish Game"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Coin display */}
      <div className="absolute top-4 right-16 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>
    </div>
  );
}
