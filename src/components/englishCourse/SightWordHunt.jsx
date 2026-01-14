import { useState, useEffect, useCallback } from "react";
import Confetti from "react-confetti";

// Game configurations for different levels
const gameLevels = {
  easy: {
    words: [
      "a",
      "b",
      "c",
      "d",
      "e",
      "f",
      "g",
      "h",
      "i",
      "j",
      "k",
      "l",
      "m",
      "n",
      "o",
      "p",
      "q",
      "r",
      "s",
      "t",
      "u",
      "v",
      "w",
      "x",
      "y",
      "z",
    ],
    gridSize: { x: 8, y: 6 },
    type: "letter",
    wordsToFind: 10,
    cellSize: 50,
    description: "Find matching letters",
    instructions: [
      "Look for the highlighted letter",
      "Click on the matching letter",
      "Listen to the letter sound",
    ],
    coinReward: 5,
  },
  medium: {
    words: ["cat", "bat", "rat", "hat", "mat", "sat", "pat", "fat"],
    gridSize: { x: 10, y: 8 },
    type: "word",
    wordsToFind: 8,
    cellSize: 40,
    description: "Find 3-letter words",
    instructions: [
      "Find all letters of the word in order",
      "Click on each letter from left to right",
      "The word will be read aloud when complete",
    ],
    coinReward: 10,
  },
  hard: {
    words: ["the", "and", "said", "look", "you", "come", "we", "see"],
    gridSize: { x: 12, y: 10 },
    type: "word",
    wordsToFind: 8,
    cellSize: 35,
    distractors: ["was", "are", "not", "but", "for", "all", "can", "had"],
    description: "Find sight words",
    instructions: [
      "Find the complete word shown at the top",
      "Words may be hidden left-to-right or top-to-bottom",
      "Use hints if you need help finding words",
    ],
    coinReward: 15,
  },
};

const useWordPositions = (words, gridSize, level, wordsToFindCount) => {
  const getRandomPositions = useCallback(() => {
    const positions = [];
    const usedPositions = new Set();

    // Select random words to find for this game
    const shuffledWords = [...words].sort(() => 0.5 - Math.random());
    const wordsToFind = shuffledWords.slice(0, wordsToFindCount);

    // Place all target words
    for (const word of wordsToFind) {
      let placed = false;
      let attempts = 0;
      const maxAttempts = 200;

      while (!placed && attempts < maxAttempts) {
        attempts++;
        const pos = {
          x: Math.floor(
            Math.random() * (gridSize.x - (level === "easy" ? 0 : word.length))
          ),
          y: Math.floor(Math.random() * gridSize.y),
        };

        // Check if position is available
        let canPlace = true;
        for (let i = 0; i < (level === "easy" ? 1 : word.length); i++) {
          const posKey = `${pos.x + i},${pos.y}`;
          if (usedPositions.has(posKey) || pos.x + i >= gridSize.x) {
            canPlace = false;
            break;
          }
        }

        if (canPlace) {
          if (level === "easy") {
            positions.push({ word, x: pos.x, y: pos.y, isTarget: true });
            usedPositions.add(`${pos.x},${pos.y}`);
          } else {
            for (let i = 0; i < word.length; i++) {
              positions.push({
                word: word[i],
                x: pos.x + i,
                y: pos.y,
                isTarget: true,
                fullWord: word,
                letterIndex: i,
              });
              usedPositions.add(`${pos.x + i},${pos.y}`);
            }
          }

          // Mark adjacent positions as used
          for (let dx = -1; dx <= (level === "easy" ? 1 : word.length); dx++) {
            for (let dy = -1; dy <= 1; dy++) {
              if (level === "easy" || (dx >= 0 && dx < word.length)) {
                usedPositions.add(`${pos.x + dx},${pos.y + dy}`);
              }
            }
          }
          placed = true;
        }
      }

      if (!placed) {
        console.error(`Failed to place target word: ${word}`);
      }
    }

    // Place distractors for hard level
    if (level === "hard") {
      for (const word of gameLevels.hard.distractors) {
        let placed = false;
        let attempts = 0;
        const maxAttempts = 100;

        while (!placed && attempts < maxAttempts) {
          attempts++;
          const pos = {
            x: Math.floor(Math.random() * (gridSize.x - word.length)),
            y: Math.floor(Math.random() * gridSize.y),
          };

          let canPlace = true;
          for (let i = 0; i < word.length; i++) {
            const posKey = `${pos.x + i},${pos.y}`;
            if (usedPositions.has(posKey) || pos.x + i >= gridSize.x) {
              canPlace = false;
              break;
            }
          }

          if (canPlace) {
            for (let i = 0; i < word.length; i++) {
              positions.push({
                word: word[i],
                x: pos.x + i,
                y: pos.y,
                isTarget: false,
                fullWord: word,
                letterIndex: i,
              });
              usedPositions.add(`${pos.x + i},${pos.y}`);
            }
            placed = true;
          }
        }
      }
    }

    return { positions, wordsToFind };
  }, [words, gridSize.x, gridSize.y, level, wordsToFindCount]);

  return getRandomPositions;
};

export default function SightWordHunt({ onExit, coinCount, setCoinCount }) {
  const [level, setLevel] = useState(null);
  const [wordsPositions, setWordsPositions] = useState([]);
  const [wordsToFind, setWordsToFind] = useState([]);
  const [foundWords, setFoundWords] = useState([]);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [hintAvailable, setHintAvailable] = useState(true);
  const [hintWord, setHintWord] = useState(null);
  const [timer, setTimer] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [score, setScore] = useState(0);
  const [showInstructions, setShowInstructions] = useState(false);
  const [currentInstructionStep, setCurrentInstructionStep] = useState(0);
  const [showVisualPrompt, setShowVisualPrompt] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [coinsEarned, setCoinsEarned] = useState(0);

  const config = level ? gameLevels[level] : {};
  const currentTarget = wordsToFind[currentTargetIndex] || "";
  const getRandomPositions = useWordPositions(
    config.words || [],
    config.gridSize || { x: 0, y: 0 },
    level,
    config.wordsToFind || 0
  );

  const initializeGame = useCallback(() => {
    if (!level) return;

    const { positions, wordsToFind } = getRandomPositions();
    setWordsPositions(positions);
    setWordsToFind(wordsToFind);
    setFoundWords([]);
    setCurrentTargetIndex(0);
    setGameComplete(false);
    setShowCelebration(false);
    setHintAvailable(true);
    setHintWord(null);
    setTimer(0);
    setIsRunning(true);
    setScore(0);
    setProgress(0);
    setShowInstructions(false);
    setCurrentInstructionStep(0);
    setShowCoinReward(false);
  }, [getRandomPositions, level]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  // Update progress when foundWords changes
  useEffect(() => {
    if (wordsToFind.length > 0) {
      const newProgress = (foundWords.length / wordsToFind.length) * 100;
      setProgress(newProgress);
    }
  }, [foundWords, wordsToFind]);

  const speakWord = useCallback((word) => {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, []);

  const handleWordClick = useCallback(
    (word, fullWord) => {
      if (!isRunning || gameComplete) return;

      // For easy level (letters)
      if (level === "easy") {
        if (word !== currentTarget) {
          setScore((prev) => Math.max(0, prev - 2));
          return;
        }

        if (wordsToFind.includes(word) && !foundWords.includes(word)) {
          const newFoundWords = [...foundWords, word];
          setFoundWords(newFoundWords);
          setScore((prev) => prev + 10);
          speakWord(word);

          // Visual feedback
          setShowVisualPrompt(true);
          setTimeout(() => setShowVisualPrompt(false), 1000);

          // Check if all words found
          if (newFoundWords.length === wordsToFind.length) {
            const coinsEarned = Math.floor(
              config.coinReward * (1 + score / 100)
            );
            setCoinsEarned(coinsEarned);
            setCoinCount((prev) => prev + coinsEarned);
            setGameComplete(true);
            setShowCelebration(true);
            setIsRunning(false);
            setShowCoinReward(true);
            return;
          }

          // Move to next target
          if (currentTargetIndex < wordsToFind.length - 1) {
            setCurrentTargetIndex((prev) => prev + 1);
            setHintAvailable(true);
          }
        }
      }
      // For word levels
      else {
        if (!fullWord || fullWord !== currentTarget) {
          setScore((prev) => Math.max(0, prev - 2));
          return;
        }

        const wordLetters = wordsPositions.filter(
          (pos) => pos.fullWord === fullWord && pos.isTarget
        );

        const allClicked = wordLetters.every(
          (letter) =>
            foundWords.some((fw) => fw === fullWord) ||
            document
              .querySelector(
                `[data-fullword="${fullWord}"][data-x="${letter.x}"][data-y="${letter.y}"]`
              )
              ?.classList.contains("bg-green-100")
        );

        if (!allClicked && !foundWords.includes(fullWord)) {
          wordLetters.forEach((letter) => {
            const element = document.querySelector(
              `[data-fullword="${fullWord}"][data-x="${letter.x}"][data-y="${letter.y}"]`
            );
            if (element) {
              element.classList.add("bg-green-100", "border-green-400");
            }
          });

          const newFoundWords = [...foundWords, fullWord];
          setFoundWords(newFoundWords);
          setScore((prev) => prev + 10);
          speakWord(fullWord);

          // Visual feedback
          setShowVisualPrompt(true);
          setTimeout(() => setShowVisualPrompt(false), 1000);

          // Check if all words found
          if (newFoundWords.length === wordsToFind.length) {
            const coinsEarned = Math.floor(
              config.coinReward * (1 + score / 100)
            );
            setCoinsEarned(coinsEarned);
            setCoinCount((prev) => prev + coinsEarned);
            setGameComplete(true);
            setShowCelebration(true);
            setIsRunning(false);
            setShowCoinReward(true);
            return;
          }

          // Move to next target
          if (currentTargetIndex < wordsToFind.length - 1) {
            setCurrentTargetIndex((prev) => prev + 1);
            setHintAvailable(true);
          }
        }
      }
    },
    [
      isRunning,
      gameComplete,
      currentTarget,
      wordsToFind,
      foundWords,
      currentTargetIndex,
      speakWord,
      level,
      wordsPositions,
      config.coinReward,
      setCoinCount,
      score,
    ]
  );

  const giveHint = useCallback(() => {
    if (!hintAvailable || !currentTarget) return;

    const targetPositions =
      level === "easy"
        ? wordsPositions.filter((w) => w.word === currentTarget && w.isTarget)
        : wordsPositions.filter(
            (w) => w.fullWord === currentTarget && w.isTarget
          );

    if (targetPositions.length === 0) return;

    setHintWord(currentTarget);
    setHintAvailable(false);
    setScore((prev) => Math.max(0, prev - 5));

    // Highlight the first letter of the word
    if (level !== "easy") {
      const firstLetter = targetPositions.find((pos) => pos.letterIndex === 0);
      if (firstLetter) {
        const element = document.querySelector(
          `[data-fullword="${currentTarget}"][data-x="${firstLetter.x}"][data-y="${firstLetter.y}"]`
        );
        if (element) {
          element.classList.add("animate-pulse");
          setTimeout(() => {
            element.classList.remove("animate-pulse");
          }, 3000);
        }
      }
    }

    setTimeout(() => {
      setHintWord(null);
    }, 5000);
  }, [hintAvailable, currentTarget, wordsPositions, level]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const selectLevel = (selectedLevel) => {
    setLevel(selectedLevel);
    setShowInstructions(true);
  };

  const nextInstructionStep = () => {
    if (currentInstructionStep < config.instructions.length - 1) {
      setCurrentInstructionStep(currentInstructionStep + 1);
    } else {
      setShowInstructions(false);
    }
  };

  const prevInstructionStep = () => {
    if (currentInstructionStep > 0) {
      setCurrentInstructionStep(currentInstructionStep - 1);
    }
  };

  if (!level) {
    return (
      <div className="relative w-screen min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-8 text-yellow-800">
          Sight Word Hunt
        </h1>

        <div className="bg-white rounded-xl p-8 shadow-lg max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">
            Select Difficulty Level
          </h2>

          <div className="space-y-4">
            <button
              onClick={() => selectLevel("easy")}
              className="w-full bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span className="text-2xl">🔤</span>
              <span>Easy (Letters)</span>
            </button>

            <button
              onClick={() => selectLevel("medium")}
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-xl font-bold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span className="text-2xl">📝</span>
              <span>Medium (3-Letter Words)</span>
            </button>

            <button
              onClick={() => selectLevel("hard")}
              className="w-full bg-red-500 hover:bg-red-600 text-white text-xl font-bold py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <span className="text-2xl">🔍</span>
              <span>Hard (Sight Words)</span>
            </button>
          </div>

          {/* Exit */}
          <img
            src="/assets/back.png"
            alt="Back"
            onClick={onExit}
            className="absolute top-4 left-4 w-16 cursor-pointer hover:scale-105 transition-transform"
          />
        </div>
      </div>
    );
  }

  const gridWidth = config.gridSize.x * config.cellSize;
  const gridHeight = config.gridSize.y * config.cellSize;

  return (
    <div className="relative w-screen min-h-screen bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 flex flex-col items-center">
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}
      {showVisualPrompt && (
        <div className="fixed inset-0 flex items-center justify-center z-40 pointer-events-none">
          <div className="bg-green-500 text-white text-4xl font-bold p-6 rounded-full animate-ping opacity-75">
            ✓
          </div>
        </div>
      )}

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-8 max-w-md w-full shadow-xl">
            <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">
              {level.charAt(0).toUpperCase() + level.slice(1)} Level
              Instructions
            </h2>

            <div className="mb-6">
              <p className="text-lg font-semibold mb-2 text-gray-700">
                {config.description}
              </p>

              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-blue-800 font-medium">
                  {config.instructions[currentInstructionStep]}
                </p>
              </div>

              {level === "easy" && (
                <div className="flex justify-center mb-4">
                  <div className="bg-blue-100 border-2 border-blue-400 text-blue-700 rounded-md w-12 h-12 flex items-center justify-center text-2xl font-bold">
                    A
                  </div>
                </div>
              )}

              {level === "medium" && (
                <div className="flex justify-center mb-4 gap-1">
                  <div className="bg-blue-100 border-2 border-blue-400 text-blue-700 rounded-md w-10 h-10 flex items-center justify-center font-bold">
                    C
                  </div>
                  <div className="bg-blue-100 border-2 border-blue-400 text-blue-700 rounded-md w-10 h-10 flex items-center justify-center font-bold">
                    A
                  </div>
                  <div className="bg-blue-100 border-2 border-blue-400 text-blue-700 rounded-md w-10 h-10 flex items-center justify-center font-bold">
                    T
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-between">
              {currentInstructionStep > 0 ? (
                <button
                  onClick={prevInstructionStep}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  ← Back
                </button>
              ) : (
                <div></div>
              )}

              <button
                onClick={nextInstructionStep}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                {currentInstructionStep < config.instructions.length - 1
                  ? "Next →"
                  : "Start Game"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl flex justify-between items-center mb-4">
        <button
          onClick={() => setLevel(null)}
          className="bg-white p-2 rounded-lg shadow-md hover:bg-gray-200 transition-all flex items-center text-black"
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
        <div className="text-center">
          <h1 className="text-3xl font-bold text-yellow-800">
            {level.charAt(0).toUpperCase() + level.slice(1)} Level
          </h1>
        </div>

        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-2xl mb-4 bg-white rounded-lg shadow-md p-1">
        <div className="relative h-6 bg-gray-200 rounded-md overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-gray-800">
              {Math.round(progress)}% Complete
            </span>
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl mb-4">
        <div className="flex justify-between items-center bg-white rounded-lg p-3 shadow-md">
          <div className="text-lg font-semibold text-blue-600">
            Found: {foundWords.length} / {wordsToFind.length}
          </div>
          <div className="text-lg font-semibold text-purple-600">
            Time: {formatTime(timer)}
          </div>
          <div className="text-lg font-semibold text-green-600">
            Score: {score}
          </div>
        </div>
      </div>

      <div className="w-full max-w-2xl mb-4">
        <div className="flex justify-between items-center bg-white rounded-lg p-3 shadow-md">
          <button
            onClick={giveHint}
            disabled={!hintAvailable || !currentTarget}
            className={`px-3 py-1 rounded-lg transition-colors flex items-center gap-1 ${
              hintAvailable && currentTarget
                ? "bg-yellow-500 hover:bg-yellow-600 text-white"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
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
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            Hint
          </button>
          <div className="text-center">
            {currentTarget && (
              <div className="flex flex-col items-center">
                <p className="text-sm text-gray-500">
                  Find this {level === "easy" ? "letter" : "word"}:
                </p>
                <p className="text-xl font-bold text-blue-600">
                  "{currentTarget}"
                </p>
              </div>
            )}
          </div>
          <button
            onClick={initializeGame}
            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg transition-colors flex items-center gap-1"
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
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Restart
          </button>
        </div>
      </div>

      <div
        className="relative mx-auto bg-white border-2 border-gray-200 rounded-xl shadow-lg overflow-hidden mb-4"
        style={{
          width: `${gridWidth}px`,
          height: `${gridHeight}px`,
          display: "grid",
          gridTemplateColumns: `repeat(${config.gridSize.x}, 1fr)`,
          gridTemplateRows: `repeat(${config.gridSize.y}, 1fr)`,
          gap: "1px",
          background: "#f5f5f5",
        }}
      >
        {[...Array(config.gridSize.x * config.gridSize.y)].map((_, idx) => {
          const x = idx % config.gridSize.x;
          const y = Math.floor(idx / config.gridSize.x);
          return (
            <div
              key={idx}
              className="bg-white hover:bg-gray-50 transition-colors"
              style={{
                width: "100%",
                height: "100%",
                gridColumn: x + 1,
                gridRow: y + 1,
              }}
            />
          );
        })}

        {wordsPositions.map(({ word, x, y, isTarget, fullWord }) => {
          const isFound =
            level === "easy"
              ? foundWords.includes(word)
              : fullWord && foundWords.includes(fullWord);

          return (
            <div
              key={`${word}-${x}-${y}`}
              data-word={word}
              data-fullword={fullWord}
              data-x={x}
              data-y={y}
              onClick={() => handleWordClick(word, fullWord)}
              className={`absolute cursor-pointer select-none font-bold rounded-md flex items-center justify-center transition-all ${
                isFound
                  ? "bg-green-100 border-2 border-green-400 text-green-800 line-through opacity-70"
                  : isTarget
                  ? "bg-blue-100 border-2 border-blue-400 text-blue-700 hover:bg-blue-200 hover:scale-105"
                  : "bg-gray-100 border-2 border-gray-300 text-gray-500 hover:bg-gray-200"
              } ${
                hintWord === (level === "easy" ? word : fullWord)
                  ? "bg-yellow-100 border-yellow-400 text-yellow-800 animate-pulse"
                  : ""
              }`}
              style={{
                top: `${y * config.cellSize + 6}px`,
                left: `${x * config.cellSize + 6}px`,
                width: `${config.cellSize - 12}px`,
                height: `${config.cellSize - 12}px`,
                position: "absolute",
                zIndex: 10,
                fontSize: level === "easy" ? "1.5rem" : "1rem",
              }}
            >
              {word}
            </div>
          );
        })}
      </div>

      <div className="w-full max-w-md bg-white rounded-lg p-4 shadow-md">
        <h2 className="text-xl font-bold mb-3 text-center text-blue-600">
          {foundWords.length > 0
            ? level === "easy"
              ? "Letters Found"
              : "Words Found"
            : `Find the ${
                level === "easy" ? "letter" : "word"
              } "${currentTarget}"`}
        </h2>
        <div className="flex flex-wrap justify-center gap-2 min-h-12">
          {foundWords.length > 0 ? (
            foundWords.map((word, index) => (
              <div
                key={index}
                className={`${
                  level === "easy" ? "text-2xl px-4 py-2" : "px-3 py-1"
                } bg-green-100 text-green-800 rounded-full font-medium flex items-center`}
              >
                {word}
                <button
                  onClick={() => speakWord(word)}
                  className="ml-2 text-green-600 hover:text-green-800"
                  aria-label="Speak word"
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
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </button>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">
              {`Click on "${currentTarget}" to start!`}
            </p>
          )}
        </div>
      </div>

      {showCelebration && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-xl text-center max-w-md w-full">
            <h2 className="text-4xl font-bold text-green-600 mb-4">
              🎉 Level Complete! 🎉
            </h2>
            <div className="text-black b-6">
              <p className="text-xl mb-2">
                You found all {wordsToFind.length}{" "}
                {level === "easy" ? "letters" : "words"}!
              </p>
              <p className="text-lg mb-2">⏱️ Time: {formatTime(timer)}</p>
              <p className="text-lg mb-2">🏆 Score: {score}</p>
              {showCoinReward && (
                <p className="text-xl text-yellow-600 font-bold mb-4">
                  🪙 Earned {coinsEarned} coins! 🪙
                </p>
              )}
              {score >= 90 && (
                <p className="text-xl text-yellow-600 font-bold">
                  ⭐ Gold Star! ⭐
                </p>
              )}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => {
                  setShowCelebration(false);
                  initializeGame();
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors flex-1"
              >
                Play Again
              </button>
              <button
                onClick={() => setLevel(null)}
                className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors flex-1"
              >
                New Level
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
