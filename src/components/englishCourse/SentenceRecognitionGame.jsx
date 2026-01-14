import { useState } from "react";
import Confetti from "react-confetti";

const gameData = {
  level1: [
    {
      correct: "The cat runs.",
      options: ["On the table.", "The cat runs.", "Is running."],
      hint: "Look for a complete thought with a subject (The cat) and action (runs)",
    },
    {
      correct: "I like apples.",
      options: ["Like apples I.", "I like apples.", "Apples like I."],
      hint: "Sentences usually start with 'I' when talking about yourself",
    },
    {
      correct: "She is dancing.",
      options: ["Is dancing.", "She is dancing.", "Dancing is she."],
      hint: "Find the option that tells who is doing the action",
    },
  ],
  level2: [
    {
      correct: "The dog barked loudly.",
      words: ["barked", "The", "dog", "loudly"],
      hint: "Start with 'The', then say what it is, then what it did, then how",
    },
    {
      correct: "We are happy today.",
      words: ["happy", "We", "are", "today"],
      hint: "Start with 'We', then 'are', then how you feel, then when",
    },
    {
      correct: "She reads books quickly.",
      words: ["reads", "She", "books", "quickly"],
      hint: "Start with 'She', then what she does, then what, then how",
    },
  ],
  level3: [
    {
      sentence: "The cat ___ on the mat.",
      correct: "sat",
      options: ["runs", "sat", "eats"],
      full: "The cat sat on the mat.",
      hint: "Think about what cats often do on mats",
    },
    {
      sentence: "I ___ to school every day.",
      correct: "walk",
      options: ["walk", "running", "jumps"],
      full: "I walk to school every day.",
      hint: "What's something you do daily to get to school?",
    },
    {
      sentence: "She ___ a beautiful song.",
      correct: "sang",
      options: ["sang", "eat", "drink"],
      full: "She sang a beautiful song.",
      hint: "What do people do with songs?",
    },
  ],
};

function speak(text) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.8; // Slower speech rate
  utterance.pitch = 1.2; // Slightly higher pitch
  speechSynthesis.speak(utterance);
}

function Level1({ onComplete, onBack, coinCount, setCoinCount }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  const currentQuestion = gameData.level1[current];
  const shuffledOptions = [...currentQuestion.options].sort();

  const handleOptionClick = (option) => {
    setSelected(option);
    const correct = option === currentQuestion.correct;
    setIsCorrect(correct);
    speak(option);
  };

  const nextQuestion = () => {
    setSelected(null);
    setIsCorrect(null);
    setShowHint(false);
    if (current + 1 >= gameData.level1.length) {
      setCoinCount(coinCount + 10); // Reward 10 coins for completing the level
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        onComplete();
      }, 2000);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  if (showInstructions) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-blue-50 relative">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-green-800">
          🟢 Level 1 Instructions
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700">
              <li>Look at all three sentences</li>
              <li>Find the one that sounds complete</li>
              <li>Click on the correct sentence</li>
              <li>Listen to the sentence when you select it</li>
            </ol>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">Example:</h2>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="font-semibold text-gray-800">Which is correct?</p>
              <div className="mt-2 space-y-2">
                <div className="text-black bg-white p-2 rounded border">
                  The dog runs.
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  Runs the dog.
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  Dog the runs.
                </div>
              </div>
              <p className="mt-2 text-green-600 font-semibold">
                "The dog runs." is correct!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="w-full py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold text-lg"
          >
            Start Playing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative bg-blue-50">
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}

      <button
        onClick={onBack}
        className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-md hover:bg-gray-200 transition-all flex items-center text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-1"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
        Levels
      </button>

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="bg-yellow-100 px-3 py-1 rounded-full shadow-sm flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
        <button
          onClick={() => setShowInstructions(true)}
          className="bg-blue-500 text-white p-2 rounded-lg shadow-md hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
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
      </div>

      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-green-800">
        🟢 Level 1: Sentence Recognition
      </h1>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
        <p className="text-xl text-gray-800 font-semibold">
          Which one is a proper sentence?
        </p>
      </div>

      <div className="flex flex-col gap-4 w-full max-w-md">
        {shuffledOptions.map((option, idx) => {
          const isSelected = selected === option;
          const correctClass =
            isSelected && isCorrect
              ? "bg-green-100 border-green-500"
              : isSelected && !isCorrect
              ? "bg-red-100 border-red-500"
              : "bg-white hover:bg-blue-50";

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(option)}
              disabled={!!selected}
              className={`border-2 p-4 rounded-lg font-semibold transition-colors ${correctClass} text-black text-left`}
            >
              <div className="flex items-center">
                <span className="mr-2 text-lg">{idx + 1}.</span>
                <span>{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => setShowHint(!showHint)}
          className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded font-bold flex items-center"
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
          {showHint ? "Hide Hint" : "Get Hint"}
        </button>

        <button
          onClick={() => speak(currentQuestion.correct)}
          className="px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded font-bold flex items-center"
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
        <div className="mt-4 bg-yellow-50 p-3 rounded-lg border border-yellow-200 max-w-md">
          <p className="text-yellow-800 font-medium">{currentQuestion.hint}</p>
        </div>
      )}

      {selected && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div
            className={`text-xl font-bold ${
              isCorrect ? "text-green-600" : "text-red-600"
            }`}
          >
            {isCorrect ? (
              <div className="flex items-center">
                <span className="text-3xl mr-2">🎉</span>
                <span>Great job! That's correct!</span>
              </div>
            ) : (
              <div className="flex items-center">
                <span className="text-3xl mr-2">❌</span>
                <span>Almost! Try again.</span>
              </div>
            )}
          </div>

          {!isCorrect && (
            <button
              onClick={() => {
                setSelected(null);
                setIsCorrect(null);
              }}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold"
            >
              Try Again
            </button>
          )}

          <button
            onClick={nextQuestion}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
          >
            {current + 1 < gameData.level1.length
              ? "Next Question ➡️"
              : "Finish Level 🎉"}
          </button>
        </div>
      )}
    </div>
  );
}

function Level2({ onComplete, onBack, coinCount, setCoinCount }) {
  const [current, setCurrent] = useState(0);
  const [words, setWords] = useState([]);
  const [isCorrect, setIsCorrect] = useState(null);
  const [draggedWord, setDraggedWord] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  useState(() => {
    setWords(
      [...gameData.level2[current].words].sort(() => Math.random() - 0.5)
    );
  }, [current]);

  const handleDragStart = (e, word) => {
    setDraggedWord(word);
    e.dataTransfer.setData("text/plain", word);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, index) => {
    e.preventDefault();
    if (!draggedWord) return;

    const newWords = [...words];
    const draggedIndex = newWords.indexOf(draggedWord);
    newWords.splice(draggedIndex, 1);
    newWords.splice(index, 0, draggedWord);

    setWords(newWords);
    setDraggedWord(null);
  };

  const checkAnswer = () => {
    const playerSentence = words.join(" ");
    const correct = playerSentence + "." === gameData.level2[current].correct;
    setIsCorrect(correct);
    speak(playerSentence);
  };

  const nextQuestion = () => {
    setIsCorrect(null);
    setShowHint(false);
    if (current + 1 >= gameData.level2.length) {
      setCoinCount(coinCount + 10); // Reward 10 coins for completing the level
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        onComplete();
      }, 2000);
    } else {
      setCurrent((prev) => prev + 1);
      setWords(
        [...gameData.level2[current + 1].words].sort(() => Math.random() - 0.5)
      );
    }
  };

  if (showInstructions) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-blue-50 relative">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-yellow-600">
          🟡 Level 2 Instructions
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700">
              <li>Drag the words to arrange them in order</li>
              <li>Put them together to make a proper sentence</li>
              <li>Click "Check Answer" when you're done</li>
              <li>Listen to your sentence to see if it sounds right</li>
            </ol>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">Example:</h2>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="font-semibold text-gray-800">
                Arrange these words:
              </p>
              <div className="flex gap-2 mt-2 mb-4">
                <div className="text-black bg-white p-2 rounded border">
                  The
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  ball
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  kicked
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  boy
                </div>
              </div>
              <p className="text-green-600 font-semibold">
                "The boy kicked the ball." is correct!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="w-full py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-bold text-lg"
          >
            Start Playing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative bg-blue-50">
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}

      <button
        onClick={onBack}
        className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-md hover:bg-gray-200 transition-all flex items-center text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-1"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
        Levels
      </button>

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="bg-yellow-100 px-3 py-1 rounded-full shadow-sm flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
        <button
          onClick={() => setShowInstructions(true)}
          className="bg-blue-500 text-white p-2 rounded-lg shadow-md hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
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
      </div>

      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-yellow-600">
        🟡 Level 2: Sentence Construction
      </h1>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
        <p className="text-xl text-gray-800 font-semibold">
          Drag words to form a proper sentence
        </p>
      </div>

      <div className="flex gap-2 mb-8 min-h-16 flex-wrap justify-center bg-blue-100 p-4 rounded-lg">
        {words.map((word, index) => (
          <div
            key={`${word}-${index}`}
            draggable
            onDragStart={(e) => handleDragStart(e, word)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            className="px-4 py-2 bg-white border-2 border-blue-400 rounded-lg font-semibold cursor-move shadow-md hover:bg-blue-50 text-black flex items-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 mr-1 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
              />
            </svg>
            {word}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={checkAnswer}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded font-bold flex items-center"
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
              d="M5 13l4 4L19 7"
            />
          </svg>
          Check Answer
        </button>

        <button
          onClick={() => setShowHint(!showHint)}
          className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded font-bold flex items-center"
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
          {showHint ? "Hide Hint" : "Get Hint"}
        </button>

        <button
          onClick={() => speak(gameData.level2[current].correct)}
          className="px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded font-bold flex items-center"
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
        <div className="mt-4 bg-yellow-50 p-3 rounded-lg border border-yellow-200 max-w-md">
          <p className="text-yellow-800 font-medium">
            {gameData.level2[current].hint}
          </p>
        </div>
      )}

      {isCorrect !== null && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div
            className={`text-xl font-bold ${
              isCorrect ? "text-green-600" : "text-red-600"
            }`}
          >
            {isCorrect ? (
              <div className="flex items-center">
                <span className="text-3xl mr-2">🎉</span>
                <span>Perfect! That sounds right!</span>
              </div>
            ) : (
              <div className="flex items-center">
                <span className="text-3xl mr-2">❌</span>
                <span>Not quite. Listen to the correct answer.</span>
              </div>
            )}
          </div>

          <button
            onClick={nextQuestion}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
          >
            {current + 1 < gameData.level2.length
              ? "Next Question ➡️"
              : "Finish Level 🎉"}
          </button>
        </div>
      )}
    </div>
  );
}

function Level3({ onComplete, onBack, coinCount, setCoinCount }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showCelebration, setShowCelebration] = useState(false);

  const currentQuestion = gameData.level3[current];

  const handleOptionClick = (option) => {
    setSelected(option);
    const correct = option === currentQuestion.correct;
    setIsCorrect(correct);
    speak(currentQuestion.sentence.replace("___", option));
  };

  const nextQuestion = () => {
    setSelected(null);
    setIsCorrect(null);
    setShowHint(false);
    if (current + 1 >= gameData.level3.length) {
      setCoinCount(coinCount + 10); // Reward 10 coins for completing the level
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        onComplete();
      }, 2000);
    } else {
      setCurrent((prev) => prev + 1);
    }
  };

  if (showInstructions) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-blue-50 relative">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 text-blue-600">
          🔵 Level 3 Instructions
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-md max-w-md">
          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">
              How to Play:
            </h2>
            <ol className="list-decimal pl-5 space-y-2 text-gray-700">
              <li>Read the sentence with the blank</li>
              <li>Choose the word that makes the most sense</li>
              <li>Click on your answer</li>
              <li>Listen to the complete sentence</li>
            </ol>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold mb-3 text-blue-600">Example:</h2>
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="font-semibold text-gray-800">
                The dog ___ in the yard.
              </p>
              <div className="flex gap-2 mt-2">
                <div className="text-black bg-white p-2 rounded border">
                  ran
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  ate
                </div>
                <div className="text-black bg-white p-2 rounded border">
                  slept
                </div>
              </div>
              <p className="mt-2 text-green-600 font-semibold">
                "The dog ran in the yard." makes sense!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowInstructions(false)}
            className="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-bold text-lg"
          >
            Start Playing
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 relative bg-blue-50">
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}

      <button
        onClick={onBack}
        className="absolute top-4 left-4 bg-white p-2 rounded-lg shadow-md hover:bg-gray-200 transition-all flex items-center text-black"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 mr-1"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
            clipRule="evenodd"
          />
        </svg>
        Levels
      </button>

      <div className="absolute top-4 right-4 flex items-center gap-2">
        <div className="bg-yellow-100 px-3 py-1 rounded-full shadow-sm flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
        <button
          onClick={() => setShowInstructions(true)}
          className="bg-blue-500 text-white p-2 rounded-lg shadow-md hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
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
      </div>

      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-blue-600">
        🔵 Level 3: Fill in the Blank
      </h1>

      <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
        <p className="text-xl text-gray-800 font-semibold text-center">
          Choose the correct word to complete the sentence
        </p>
      </div>

      <div className="text-black text-2xl mb-8 font-semibold text-center bg-white p-4 rounded-lg border-2 border-blue-300">
        {currentQuestion.sentence}
      </div>

      <div className="flex flex-wrap gap-4 justify-center mb-8">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selected === option;
          const correctClass =
            isSelected && isCorrect
              ? "bg-green-100 border-green-500"
              : isSelected && !isCorrect
              ? "bg-red-100 border-red-500"
              : "bg-white hover:bg-blue-50";

          return (
            <button
              key={idx}
              onClick={() => handleOptionClick(option)}
              disabled={!!selected}
              className={`border-2 p-4 rounded-lg font-semibold transition-colors ${correctClass} text-black min-w-[100px]`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => setShowHint(!showHint)}
          className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-white rounded font-bold flex items-center"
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
          {showHint ? "Hide Hint" : "Get Hint"}
        </button>

        <button
          onClick={() => speak(currentQuestion.full)}
          className="px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded font-bold flex items-center"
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
        <div className="mt-4 bg-yellow-50 p-3 rounded-lg border border-yellow-200 max-w-md">
          <p className="text-yellow-800 font-medium">{currentQuestion.hint}</p>
        </div>
      )}

      {selected && (
        <div className="mt-6 flex flex-col items-center gap-4">
          <div
            className={`text-xl font-bold ${
              isCorrect ? "text-green-600" : "text-red-600"
            }`}
          >
            {isCorrect ? (
              <div className="flex items-center">
                <span className="text-3xl mr-2">🎉</span>
                <span>Excellent! That makes sense!</span>
              </div>
            ) : (
              <div className="flex items-center">
                <span className="text-3xl mr-2">❌</span>
                <span>Let's try another word.</span>
              </div>
            )}
          </div>

          {!isCorrect && (
            <button
              onClick={() => {
                setSelected(null);
                setIsCorrect(null);
              }}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold"
            >
              Try Again
            </button>
          )}

          <button
            onClick={nextQuestion}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-bold"
          >
            {current + 1 < gameData.level3.length
              ? "Next Question ➡️"
              : "Finish Game 🎉"}
          </button>
        </div>
      )}
    </div>
  );
}

export default function LanguageGame({ onExit, coinCount, setCoinCount }) {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showFinalCelebration, setShowFinalCelebration] = useState(false);

  const startLevel = (level) => {
    setCurrentLevel(level);
    setGameStarted(true);
  };

  const completeLevel = () => {
    if (currentLevel < 3) {
      setCurrentLevel(currentLevel + 1);
    } else {
      setShowFinalCelebration(true);
      setTimeout(() => {
        setShowFinalCelebration(false);
        setGameCompleted(true);
      }, 3000);
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setGameCompleted(false);
    setCurrentLevel(1);
    setCoinCount(0);
  };

  const handleBackToLevels = () => {
    setGameStarted(false);
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-100 to-blue-300">
      {showFinalCelebration && (
        <div className="fixed inset-0 z-50">
          <Confetti recycle={false} numberOfPieces={500} />
        </div>
      )}

      {!gameStarted && (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 relative">
          <button
            onClick={onExit}
            className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:scale-105 transition-transform"
          >
            <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
          </button>

          <div className="absolute top-4 right-4 bg-yellow-100 px-4 py-2 rounded-full shadow-sm flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-8 text-blue-800">
            Language Learning Game
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-green-300 flex flex-col">
              <div className="flex-grow">
                <h2 className="text-2xl font-bold mb-4 text-green-600">
                  🟢 Level 1: Easy
                </h2>
                <p className="mb-4 text-gray-700">
                  Recognize proper sentences from a set of options.
                </p>
                <ul className="list-disc pl-5 mb-4 text-gray-600 text-sm">
                  <li>Simple sentences</li>
                  <li>Clear choices</li>
                  <li>Audio feedback</li>
                </ul>
              </div>
              <button
                onClick={() => startLevel(1)}
                className="w-full py-2 bg-green-500 hover:bg-green-600 text-white rounded font-bold mt-4"
              >
                Start Easy
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-yellow-300 flex flex-col">
              <div className="flex-grow">
                <h2 className="text-2xl font-bold mb-4 text-yellow-600">
                  🟡 Level 2: Medium
                </h2>
                <p className="mb-4 text-gray-700">
                  Construct sentences by dragging words into the correct order.
                </p>
                <ul className="list-disc pl-5 mb-4 text-gray-600 text-sm">
                  <li>Word arrangement</li>
                  <li>Drag and drop</li>
                  <li>Build sentences</li>
                </ul>
              </div>
              <button
                onClick={() => startLevel(2)}
                className="w-full py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded font-bold mt-4"
              >
                Start Medium
              </button>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border-2 border-blue-300 flex flex-col">
              <div className="flex-grow">
                <h2 className="text-2xl font-bold mb-4 text-blue-600">
                  🔵 Level 3: Hard
                </h2>
                <p className="mb-4 text-gray-700">
                  Fill in the blanks to complete sentences correctly.
                </p>
                <ul className="list-disc pl-5 mb-4 text-gray-600 text-sm">
                  <li>Missing words</li>
                  <li>Context clues</li>
                  <li>Grammar practice</li>
                </ul>
              </div>
              <button
                onClick={() => startLevel(3)}
                className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-bold mt-4"
              >
                Start Hard
              </button>
            </div>
          </div>
        </div>
      )}

      {gameCompleted && (
        <div className="w-screen h-screen bg-gradient-to-br from-purple-100 to-purple-300 flex flex-col items-center justify-center p-6 relative">
          <button
            onClick={onExit}
            className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:scale-105 transition-transform"
          >
            <img src="/assets/back.png" alt="Back" className="w-10 h-10" />
          </button>

          <div className="absolute top-4 right-4 bg-yellow-100 px-4 py-2 rounded-full shadow-sm flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full text-center">
            <h1 className="text-3xl font-bold mb-6 text-purple-600">
              🎉 Amazing Work! 🎉
            </h1>
            <p className="text-xl mb-6 text-gray-700">
              You've completed all levels of the Language Learning Game!
            </p>
            <div className="mb-8">
              <div className="inline-block p-4 bg-yellow-100 rounded-full animate-bounce">
                <span className="text-5xl">🏆</span>
              </div>
            </div>
            <p className="text-lg font-bold text-yellow-600 mb-6">
              You earned {coinCount} coins!{" "}
              <img
                src="/assets/coin.png"
                alt="Coins"
                className="w-8 h-8 mr-1"
              />
            </p>
            <div className="flex flex-col gap-3">
              <button
                onClick={resetGame}
                className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-full font-bold text-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-full font-bold text-lg"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {currentLevel === 1 && (
        <Level1
          onComplete={completeLevel}
          onBack={handleBackToLevels}
          coinCount={coinCount}
          setCoinCount={setCoinCount}
        />
      )}
      {currentLevel === 2 && (
        <Level2
          onComplete={completeLevel}
          onBack={handleBackToLevels}
          coinCount={coinCount}
          setCoinCount={setCoinCount}
        />
      )}
      {currentLevel === 3 && (
        <Level3
          onComplete={completeLevel}
          onBack={handleBackToLevels}
          coinCount={coinCount}
          setCoinCount={setCoinCount}
        />
      )}
    </div>
  );
}
