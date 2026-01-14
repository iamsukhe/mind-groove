import { useEffect, useState, useRef } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const wordPairs = [
  // Synonyms (20 pairs)
  { word1: "happy", word2: "joyful", type: "synonym" },
  { word1: "big", word2: "large", type: "synonym" },
  { word1: "fast", word2: "quick", type: "synonym" },
  { word1: "smart", word2: "intelligent", type: "synonym" },
  { word1: "tiny", word2: "small", type: "synonym" },
  { word1: "begin", word2: "start", type: "synonym" },
  { word1: "angry", word2: "mad", type: "synonym" },
  { word1: "beautiful", word2: "pretty", type: "synonym" },
  { word1: "brave", word2: "courageous", type: "synonym" },
  { word1: "bright", word2: "shiny", type: "synonym" },
  { word1: "calm", word2: "peaceful", type: "synonym" },
  { word1: "clean", word2: "tidy", type: "synonym" },
  { word1: "cold", word2: "chilly", type: "synonym" },
  { word1: "difficult", word2: "hard", type: "synonym" },
  { word1: "funny", word2: "humorous", type: "synonym" },
  { word1: "gift", word2: "present", type: "synonym" },
  { word1: "happy", word2: "glad", type: "synonym" },
  { word1: "help", word2: "assist", type: "synonym" },
  { word1: "idea", word2: "thought", type: "synonym" },
  { word1: "lazy", word2: "idle", type: "synonym" },

  // Antonyms (20 pairs)
  { word1: "hot", word2: "cold", type: "antonym" },
  { word1: "up", word2: "down", type: "antonym" },
  { word1: "light", word2: "dark", type: "antonym" },
  { word1: "loud", word2: "quiet", type: "antonym" },
  { word1: "happy", word2: "sad", type: "antonym" },
  { word1: "full", word2: "empty", type: "antonym" },
  { word1: "big", word2: "little", type: "antonym" },
  { word1: "fast", word2: "slow", type: "antonym" },
  { word1: "clean", word2: "dirty", type: "antonym" },
  { word1: "open", word2: "closed", type: "antonym" },
  { word1: "above", word2: "below", type: "antonym" },
  { word1: "awake", word2: "asleep", type: "antonym" },
  { word1: "buy", word2: "sell", type: "antonym" },
  { word1: "create", word2: "destroy", type: "antonym" },
  { word1: "cry", word2: "laugh", type: "antonym" },
  { word1: "give", word2: "take", type: "antonym" },
  { word1: "love", word2: "hate", type: "antonym" },
  { word1: "true", word2: "false", type: "antonym" },
  { word1: "win", word2: "lose", type: "antonym" },
  { word1: "young", word2: "old", type: "antonym" },
];

const wordColors = [
  "text-red-600",
  "text-blue-600",
  "text-green-600",
  "text-purple-600",
  "text-yellow-600",
  "text-pink-600",
  "text-indigo-600",
  "text-teal-600",
];

function shuffle(array) {
  return array.slice().sort(() => Math.random() - 0.5);
}

export default function SynonymAntonymGame({
  onExit,
  coinCount,
  setCoinCount,
}) {
  const canvasRef = useRef();
  const [gamePairs, setGamePairs] = useState([]);
  const [leftWords, setLeftWords] = useState([]);
  const [rightWords, setRightWords] = useState([]);
  const [allConnected, setAllConnected] = useState(false);
  const [allCorrect, setAllCorrect] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [gamesCompleted, setGamesCompleted] = useState(0);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [rewardAmount, setRewardAmount] = useState(0);
  const [clickSound] = useState(
    new Howl({ src: ["/assets/audio/click.mp3"], volume: 0.4 })
  );
  const [successSound] = useState(
    new Howl({ src: ["/assets/audio/success.mp3"], volume: 0.6 })
  );
  const [wrongSound] = useState(
    new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 })
  );
  const [selectedType, setSelectedType] = useState(null);
  const [showCelebration, setShowCelebration] = useState(false);

  const nodeRadius = 12;
  const edges = useRef([]);
  const activeNode = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);

  useEffect(() => {
    if (!selectedType) return;

    const filteredPairs = wordPairs.filter(
      (pair) => pair.type === selectedType
    );
    const selected = shuffle(filteredPairs).slice(0, 4);
    setGamePairs(selected);
    setLeftWords(shuffle(selected.map(({ word1 }) => word1)));
    setRightWords(shuffle(selected.map(({ word2 }) => word2)));
  }, [selectedType]);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = 360;
    canvas.height = 400;
    const rowHeight = canvas.height / 4;
    const margin = nodeRadius * 2.5;

    const nodes = [
      ...leftWords.map((word, i) => ({
        word,
        x: margin,
        y: i * rowHeight + rowHeight / 2,
        side: "left",
      })),
      ...rightWords.map((word, i) => ({
        word,
        x: canvas.width - margin,
        y: i * rowHeight + rowHeight / 2,
        side: "right",
      })),
    ];

    const findClosestNode = (mousePos, threshold = nodeRadius) =>
      nodes.find(
        (node) =>
          Math.abs(mousePos.x - node.x) < threshold &&
          Math.abs(mousePos.y - node.y) < threshold
      );

    const equalsNode = (n1, n2) => n1 && n2 && n1.x === n2.x && n1.y === n2.y;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw edges
      edges.current.forEach(([start, end]) => {
        const isCorrect = gamePairs.some(
          ({ word1, word2 }) =>
            (word1 === start.word && word2 === end.word) ||
            (word2 === start.word && word1 === end.word)
        );

        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = allConnected
          ? isCorrect
            ? "#10B981"
            : "#EF4444"
          : "#4B5563";
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      });

      // Draw nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = equalsNode(node, activeNode.current)
          ? "#1F2937"
          : "#4B5563";
        ctx.fill();
      });

      // Draw dragging line
      if (isDragging.current && activeNode.current && mouse.current) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "#F59E0B";
        ctx.setLineDash([4, 4]);
        ctx.moveTo(activeNode.current.x, activeNode.current.y);
        ctx.lineTo(mouse.current.x, mouse.current.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      requestAnimationFrame(animate);
    };

    // Shared logic
    const tryConnect = (pos) => {
      const closest = findClosestNode(pos);

      if (
        activeNode.current &&
        closest &&
        activeNode.current.side !== closest.side &&
        !edges.current.some(
          ([start, end]) =>
            (start.word === activeNode.current.word &&
              end.word === closest.word) ||
            (start.word === closest.word &&
              end.word === activeNode.current.word)
        )
      ) {
        edges.current.push([activeNode.current, closest]);

        if (edges.current.length === 4) {
          setAllConnected(true);
          const allCorrect = edges.current.every(([start, end]) =>
            gamePairs.some(
              ({ word1, word2 }) =>
                (word1 === start.word && word2 === end.word) ||
                (word2 === start.word && word1 === end.word)
            )
          );
          setAllCorrect(allCorrect);
          if (allCorrect) {
            successSound.play();
            const newGamesCompleted = gamesCompleted + 1;
            setGamesCompleted(newGamesCompleted);
            const coinsEarned = 5; // 5 coins per correct game
            setRewardAmount(coinsEarned);
            setCoinCount(coinCount + coinsEarned);
            setShowCoinReward(true);
            setShowCelebration(true);
            setTimeout(() => {
              setShowCelebration(false);
              setShowCoinReward(false);
            }, 3000);
          } else {
            wrongSound.play();
          }
        }
      }
      activeNode.current = null;
    };

    // Mouse handlers
    const onMouseDown = (e) => {
      clickSound.play();
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      activeNode.current = findClosestNode(mouse.current);
      isDragging.current = true;
    };

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const onMouseUp = (e) => {
      isDragging.current = false;
      const rect = canvas.getBoundingClientRect();
      const pos = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      tryConnect(pos);
    };

    // Touch handlers
    const getTouchPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0] || e.changedTouches[0];
      return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
    };

    const handleTouchStart = (e) => {
      e.preventDefault();
      mouse.current = getTouchPos(e);
      activeNode.current = findClosestNode(mouse.current);
      isDragging.current = true;
      clickSound.play();
    };

    const handleTouchMove = (e) => {
      e.preventDefault();
      mouse.current = getTouchPos(e);
    };

    const handleTouchEnd = (e) => {
      e.preventDefault();
      const pos = getTouchPos(e);
      isDragging.current = false;
      tryConnect(pos);
    };

    // Add event listeners
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseup", onMouseUp);

    canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
    canvas.addEventListener("touchend", handleTouchEnd, { passive: false });

    animate();

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseup", onMouseUp);

      canvas.removeEventListener("touchstart", handleTouchStart);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleTouchEnd);
    };
  }, [
    leftWords,
    rightWords,
    gamePairs,
    allConnected,
    gamesCompleted,
    coinCount,
    setCoinCount,
    clickSound,
    successSound,
    wrongSound,
  ]);

  const resetGame = () => {
    clickSound.play();
    const filteredPairs = wordPairs.filter(
      (pair) => pair.type === selectedType
    );
    const selected = shuffle(filteredPairs).slice(0, 4);
    setGamePairs(selected);
    setLeftWords(shuffle(selected.map(({ word1 }) => word1)));
    setRightWords(shuffle(selected.map(({ word2 }) => word2)));
    edges.current = [];
    setAllConnected(false);
    setAllCorrect(false);
    setShowCelebration(false);
  };

  const startGame = (type) => {
    clickSound.play();
    setSelectedType(type);
    setShowInstructions(false);
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300 p-6 relative">
      {/* Confetti Celebration */}
      {showCelebration && <Confetti recycle={false} numberOfPieces={500} />}

      {/* Back Button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Go back"
      >
        <img src="/assets/back.png" alt="Back" className="w-12 h-12" />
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
          />{" "}
          earned!
        </div>
      )}

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20 p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl animate-fade-in">
            <h2 className="text-2xl font-bold mb-4 text-blue-700 text-center">
              🔤 Match Synonyms & Antonyms
            </h2>

            <div className="space-y-4 mb-6">
              <div
                className={`flex items-start gap-3 ${
                  currentStep >= 0 ? "" : "opacity-50"
                }`}
              >
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  1
                </div>
                <p className="text-gray-700">
                  <strong>Choose the type of word pairs</strong> - synonyms
                  (similar meaning) or antonyms (opposite meaning).
                </p>
              </div>

              <div
                className={`flex items-start gap-3 ${
                  currentStep >= 1 ? "" : "opacity-50"
                }`}
              >
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  2
                </div>
                <p className="text-gray-700">
                  <strong>Click and drag</strong> to connect words that match
                  the selected type.
                </p>
              </div>

              <div
                className={`flex items-start gap-3 ${
                  currentStep >= 2 ? "" : "opacity-50"
                }`}
              >
                <div className="bg-blue-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0">
                  3
                </div>
                <p className="text-gray-700">
                  <strong>Connect all four pairs</strong> to complete the game!
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => startGame("synonym")}
                className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                Synonyms
              </button>
              <button
                onClick={() => startGame("antonym")}
                className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
              >
                Antonyms
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Title */}
      {!showInstructions && (
        <h1 className="text-3xl font-bold mb-4 text-blue-800 text-center">
          🔤 Word Relationships Game
        </h1>
      )}

      {/* Progress Tracker */}
      {!showInstructions && (
        <div className="bg-white bg-opacity-80 px-4 py-2 rounded-full mb-4 shadow-sm">
          <p className="text-gray-700 font-medium">
            Games completed:{" "}
            <span className="text-blue-600">{gamesCompleted}</span>
          </p>
        </div>
      )}

      {/* Visual Guide */}
      {!allConnected && !showInstructions && (
        <div className="bg-blue-50 p-3 rounded-lg mb-4 max-w-md text-center">
          <p className="text-blue-800 font-medium">
            👇 Click and drag to connect related words!
          </p>
        </div>
      )}

      {/* Game Area */}
      <div className="flex gap-6 items-center">
        {/* Left: Words */}
        <div className="relative h-[400px] w-[120px]">
          {leftWords.map((word, index) => {
            const top = index * 100 + 50 - 30;
            return (
              <div
                key={word}
                className="absolute left-0 w-full flex justify-center items-center p-2 border-2 border-gray-500 rounded-lg bg-white shadow-sm transition-all hover:shadow-md"
                style={{ top }}
              >
                <span
                  className={`text-lg font-bold ${
                    wordColors[index % wordColors.length]
                  } text-center`}
                >
                  {word}
                </span>
              </div>
            );
          })}
        </div>

        {/* Canvas */}
        <div className="relative">
          <canvas
            ref={canvasRef}
            className="border-2 border-gray-400 rounded-md bg-white h-[400px]"
          />
          {!allConnected && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="bg-white bg-opacity-80 px-4 py-2 rounded-lg text-gray-600">
                Draw lines here
              </p>
            </div>
          )}
        </div>

        {/* Right: Words */}
        <div className="relative h-[400px] w-[120px]">
          {rightWords.map((word, index) => {
            const top = index * 100 + 50 - 30;
            return (
              <div
                key={word}
                className="absolute right-0 w-full flex justify-center items-center p-2 border-2 border-gray-500 rounded-lg bg-white shadow-sm transition-all hover:shadow-md"
                style={{ top }}
              >
                <span
                  className={`text-lg font-bold ${
                    wordColors[(index + 4) % wordColors.length]
                  } text-center`}
                >
                  {word}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feedback message */}
      {allConnected && (
        <div className="mt-6 text-xl font-semibold animate-bounce">
          {allCorrect ? (
            <div className="flex flex-col items-center">
              <span className="text-green-700 text-2xl">
                🎉 All Matches Correct! 🎉
              </span>
              <p className="text-gray-700 mt-2">
                Great job finding all the word relationships!
              </p>
              <div className="mt-2 text-yellow-600 font-bold">
                +5{" "}
                <img
                  src="/assets/coin.png"
                  alt="Coin"
                  className="w-5 h-5 inline"
                />{" "}
                earned!
              </div>
              <button
                onClick={resetGame}
                className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Play Again
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-red-600 text-2xl">
                ❌ Some Matches Are Incorrect
              </span>
              <p className="text-gray-700 mt-2">
                Try again! Remember synonyms mean similar things, antonyms mean
                opposites.
              </p>
              <button
                onClick={resetGame}
                className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* Help Button */}
      {!showInstructions && !allConnected && (
        <button
          onClick={() => {
            clickSound.play();
            setShowInstructions(true);
            setCurrentStep(0);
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
