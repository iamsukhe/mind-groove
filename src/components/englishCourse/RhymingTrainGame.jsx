import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Howl } from "howler";

const rhymingPairs = [
  ["cat", "hat"],
  ["sun,", "fun".replace(",", "")], // minor guard in case of pasted comma
  ["dog", "log"],
  ["ball", "tall"],
  ["bed", "red"],
  ["car", "star"],
  ["fox", "box"],
  ["cake", "lake"],
  ["tree", "bee"],
  ["moon", "spoon"],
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

export default function RhymingTrainGame({ onExit, coinCount, setCoinCount }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  // --- Responsive sizing state ---
  const [gameHeight, setGameHeight] = useState(400);
  const [canvasWidth, setCanvasWidth] = useState(360);
  const [columnWidth, setColumnWidth] = useState(120);
  const [nodeRadius, setNodeRadius] = useState(12);

  // Core game state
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

  // Sounds
  const [clickSound] = useState(
    () => new Howl({ src: ["/assets/audio/click.mp3"], volume: 0.4 })
  );
  const [successSound] = useState(
    () => new Howl({ src: ["/assets/audio/success.mp3"], volume: 0.6 })
  );
  const [wrongSound] = useState(
    () => new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 })
  );

  // Drawing / interaction refs
  const edges = useRef([]);
  const activeNode = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);

  // Generate a fresh puzzle
  const reseed = () => {
    const selected = shuffle(rhymingPairs).slice(0, 4);
    setGamePairs(selected);
    setLeftWords(shuffle(selected.map(([a]) => a)));
    setRightWords(shuffle(selected.map(([, b]) => b)));
  };

  useEffect(() => {
    reseed();
  }, []);

  // --- Responsive sizing via ResizeObserver ---
  useLayoutEffect(() => {
    if (!wrapperRef.current) return;

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;
      const w = rect.width;

      const isIPadWidth = w >= 768 && w < 1024;
      const isDesktop = w >= 1024;

      if (isIPadWidth) {
        // Smaller everything on iPad
        const nextHeight = Math.round(Math.min(460, Math.max(300, w * 0.44)));
        const nextCanvas = Math.round(Math.min(500, Math.max(300, w * 0.4)));
        const nextCol = Math.round(Math.min(140, Math.max(95, w * 0.16)));
        setGameHeight(nextHeight);
        setCanvasWidth(nextCanvas);
        setColumnWidth(nextCol);
        setNodeRadius(10);
      } else if (isDesktop) {
        // Roomier on desktop
        const nextHeight = Math.round(Math.min(560, Math.max(360, w * 0.5)));
        const nextCanvas = Math.round(Math.min(600, Math.max(380, w * 0.46)));
        const nextCol = Math.round(Math.min(190, Math.max(120, w * 0.17)));
        setGameHeight(nextHeight);
        setCanvasWidth(nextCanvas);
        setColumnWidth(nextCol);
        setNodeRadius(12);
      } else {
        // Phones (keep readable)
        const nextHeight = Math.round(Math.min(500, Math.max(340, w * 0.6)));
        const nextCanvas = Math.round(Math.min(560, Math.max(320, w * 0.86)));
        const nextCol = Math.round(Math.min(150, Math.max(110, w * 0.42)));
        setGameHeight(nextHeight);
        setCanvasWidth(nextCanvas);
        setColumnWidth(nextCol);
        setNodeRadius(12);
      }
    });

    ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, []);

  // Set up & animate canvas
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.floor(canvasWidth * dpr);
    canvas.height = Math.floor(gameHeight * dpr);
    canvas.style.width = `${canvasWidth}px`;
    canvas.style.height = `${gameHeight}px`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rowHeight = gameHeight / 4;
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
        x: canvasWidth - margin,
        y: i * rowHeight + rowHeight / 2,
        side: "right",
      })),
    ];

    const findClosestNode = (mousePos, threshold = nodeRadius + 4) =>
      nodes.find(
        (node) =>
          Math.abs(mousePos.x - node.x) < threshold &&
          Math.abs(mousePos.y - node.y) < threshold
      );

    const equalsNode = (n1, n2) => n1 && n2 && n1.x === n2.x && n1.y === n2.y;

    const animate = () => {
      ctx.clearRect(0, 0, canvasWidth, gameHeight);

      // Draw edges
      edges.current.forEach(([start, end]) => {
        const isCorrect = gamePairs.some(
          ([w1, w2]) =>
            (w1 === start.word && w2 === end.word) ||
            (w2 === start.word && w1 === end.word)
        );

        ctx.beginPath();
        ctx.lineWidth = 3; // slightly thinner overall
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

      // Dragging preview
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

    // Shared connect logic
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
          const ok = edges.current.every(([start, end]) =>
            gamePairs.some(
              ([w1, w2]) =>
                (w1 === start.word && w2 === end.word) ||
                (w2 === start.word && w1 === end.word)
            )
          );
          setAllCorrect(ok);
          if (ok) {
            successSound.play();
            const newGamesCompleted = gamesCompleted + 1;
            setGamesCompleted(newGamesCompleted);
            const coinsEarned = 5;
            setRewardAmount(coinsEarned);
            setCoinCount(coinCount + coinsEarned);
            setShowCoinReward(true);
            setTimeout(() => setShowCoinReward(false), 2000);
          } else {
            wrongSound.play();
          }
        }
      }
      activeNode.current = null;
    };

    // Helpers
    const getMousePos = (e) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const getTouchPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const t = e.touches[0] || e.changedTouches[0];
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    };

    // Mouse handlers
    const onMouseDown = (e) => {
      clickSound.play();
      mouse.current = getMousePos(e);
      activeNode.current = findClosestNode(mouse.current);
      isDragging.current = true;
    };
    const onMouseMove = (e) => {
      mouse.current = getMousePos(e);
    };
    const onMouseUp = (e) => {
      isDragging.current = false;
      tryConnect(getMousePos(e));
    };

    // Touch handlers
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
      isDragging.current = false;
      tryConnect(getTouchPos(e));
    };

    // Bind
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
    canvasWidth,
    gameHeight,
    nodeRadius,
  ]);

  const resetGame = () => {
    clickSound.play();
    reseed();
    edges.current = [];
    setAllConnected(false);
    setAllCorrect(false);
  };

  const startGame = () => {
    clickSound.play();
    setShowInstructions(false);
  };

  // Column item positions (mirror canvas rows)
  const leftItemTop = useMemo(() => {
    const rowH = gameHeight / 4;
    return (i) =>
      Math.round(i * rowH + rowH / 2 - Math.min(38, gameHeight * 0.085)); // slightly tighter
  }, [gameHeight]);

  const rightItemTop = useMemo(() => {
    const rowH = gameHeight / 4;
    return (i) =>
      Math.round(i * rowH + rowH / 2 - Math.min(28, gameHeight * 0.07)); // slightly tighter
  }, [gameHeight]);

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-start md:justify-center bg-gradient-to-br from-green-100 to-green-300 p-3 md:p-4 lg:p-6 relative overflow-hidden">
      {/* Back Button */}
      <button
        onClick={onExit}
        className="absolute top-2.5 left-2.5 md:top-3 md:left-3 bg-white p-1.5 md:p-2 rounded-full shadow-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-green-500"
        aria-label="Go back"
      >
        <img
          src="/assets/back.png"
          alt="Back"
          className="w-9 h-9 md:w-9 md:h-9 lg:w-12 lg:h-12"
        />
      </button>

      {/* Coin display */}
      <div className="absolute top-2.5 right-2.5 md:top-3 md:right-3 bg-white/90 px-2.5 py-1.5 md:px-3 md:py-1.5 rounded-full shadow-md flex items-center">
        <img
          src="/assets/coin.png"
          alt="Coins"
          className="w-6 h-6 md:w-6 md:h-6 mr-1"
        />
        <span className="font-bold text-yellow-600 text-base md:text-sm lg:text-xl">
          {coinCount}
        </span>
      </div>

      {/* Coin reward notification */}
      {showCoinReward && (
        <div className="absolute top-20 right-4 bg-green-100 border border-green-400 text-green-700 px-3 py-1.5 rounded animate-bounce text-sm md:text-xs lg:text-base">
          +{rewardAmount}{" "}
          <img
            src="/assets/coin.png"
            alt="Coin"
            className="w-4 h-4 inline ml-1"
          />
        </div>
      )}

      {/* Instructions Modal */}
      {showInstructions && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-20 p-3 md:p-4">
          <div className="bg-white rounded-xl p-4 md:p-5 max-w-md w-full shadow-xl animate-fade-in">
            <h2 className="text-lg md:text-base lg:text-2xl font-bold mb-3 text-green-700 text-center">
              🚂 Match Rhyming Words with a Line
            </h2>

            <div className="space-y-3 mb-5 md:mb-4 text-sm md:text-xs lg:text-base">
              <div className="flex items-start gap-2.5">
                <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs">
                  1
                </div>
                <p className="text-gray-700">
                  <strong>Look at the pictures on the left</strong> and{" "}
                  <strong>words on the right</strong>.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs">
                  2
                </div>
                <p className="text-gray-700">
                  <strong>Click and drag</strong> from a picture to the word
                  that rhymes with it.
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="bg-green-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs">
                  3
                </div>
                <p className="text-gray-700">
                  <strong>Connect all four pairs</strong> to complete the game!
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="bg-blue-500 text-white rounded-full w-5 h-5 flex items-center justify-center flex-shrink-0 text-xs">
                  💡
                </div>
                <p className="text-gray-700">
                  <strong>Listen carefully</strong> — rhyming words sound
                  similar at the end!
                </p>
              </div>
            </div>

            <div className="flex justify-between">
              {currentStep > 0 ? (
                <button
                  onClick={() => {
                    clickSound.play();
                    setCurrentStep((prev) => Math.max(0, prev - 1));
                  }}
                  className="px-3 py-1.5 md:px-3 md:py-1.5 text-sm md:text-xs bg-gray-300 rounded-lg hover:bg-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              {currentStep < 2 ? (
                <button
                  onClick={() => {
                    clickSound.play();
                    setCurrentStep((prev) => prev + 1);
                  }}
                  className="px-3 py-1.5 md:px-3 md:py-1.5 text-sm md:text-xs bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Next →
                </button>
              ) : (
                <button
                  onClick={startGame}
                  className="px-5 py-1.5 md:px-4 md:py-1.5 text-sm md:text-xs bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  Start Game!
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Game Title */}
      <h1 className="text-xl md:text-base lg:text-3xl font-bold mb-2.5 md:mb-3 lg:mb-4 text-green-800 text-center px-2">
        🚂 Match Rhyming Words with a Line
      </h1>

      {/* Progress Tracker */}
      {!showInstructions && (
        <div className="bg-white/80 px-3 py-1.5 rounded-full mb-2.5 md:mb-3 lg:mb-4 shadow-sm">
          <p className="text-gray-700 font-medium text-sm md:text-xs lg:text-base">
            Games completed:{" "}
            <span className="text-green-600">{gamesCompleted}</span>
          </p>
        </div>
      )}

      {/* Visual Guide */}
      {!allConnected && !showInstructions && (
        <div className="bg-blue-50 p-2.5 rounded-lg mb-2.5 md:mb-3 lg:mb-4 max-w-md text-center">
          <p className="text-blue-800 font-medium text-sm md:text-xs lg:text-base">
            👇 Click and drag from a picture to its rhyming word!
          </p>
        </div>
      )}

      {/* Game Area Wrapper (responsive) */}
      <div
        ref={wrapperRef}
        className="
          w-full max-w-screen-lg
          flex flex-col md:flex-row
          items-center md:items-stretch
          justify-center gap-3.5 md:gap-4 lg:gap-6
        "
      >
        {/* Left Column: Images */}
        <div
          className="relative bg-white rounded-lg shadow-sm border border-gray-300"
          style={{ height: gameHeight, width: columnWidth }}
        >
          {leftWords.map((word, index) => (
            <div
              key={word}
              className="absolute left-0 w-full flex flex-col items-center p-1.5 md:p-1.5 rounded-lg transition-all"
              style={{ top: leftItemTop(index) }}
            >
              <img
                src={`/assets/rhyming/${word}.png`}
                alt={word}
                className="w-12 h-12 md:w-12 md:h-12 lg:w-16 lg:h-16 object-contain"
              />
              <span
                className={`mt-1 text-sm md:text-xs lg:text-base font-bold ${
                  wordColors[index % wordColors.length]
                }`}
              >
                {word}
              </span>
            </div>
          ))}
        </div>

        {/* Canvas */}
        <div className="relative">
          <canvas
            ref={canvasRef}
            className="border-2 border-gray-400 rounded-md bg-white"
          />
          {!allConnected && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="bg-white/80 px-3 py-1.5 rounded-lg text-gray-600 text-sm md:text-xs lg:text-base">
                Draw lines here
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Words */}
        <div
          className="relative bg-white rounded-lg shadow-sm border border-gray-300"
          style={{ height: gameHeight, width: columnWidth }}
        >
          {rightWords.map((word, index) => (
            <div
              key={word}
              className="absolute right-0 w-full flex justify-center items-center p-1.5 md:p-1.5 rounded-lg transition-all"
              style={{ top: rightItemTop(index) }}
            >
              <span
                className={`text-base md:text-sm lg:text-lg font-bold ${
                  wordColors[(index + 4) % wordColors.length]
                } text-center`}
              >
                {word}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback message */}
      {allConnected && (
        <div className="mt-4 md:mt-5 lg:mt-6 text-lg md:text-base lg:text-xl font-semibold animate-bounce px-3 text-center">
          {allCorrect ? (
            <div className="flex flex-col items-center">
              <span className="text-green-700 text-xl md:text-lg lg:text-2xl">
                🎉 All Matches Correct! 🎉
              </span>
              <p className="text-gray-700 mt-2 text-sm md:text-xs lg:text-base">
                Great job finding all the rhyming pairs!
              </p>
              <div className="mt-2 text-yellow-600 font-bold text-sm md:text-xs lg:text-base">
                +5{" "}
                <img
                  src="/assets/coin.png"
                  alt="Coin"
                  className="w-4 h-4 inline"
                />{" "}
                earned!
              </div>
              <button
                onClick={resetGame}
                className="mt-3 md:mt-3.5 lg:mt-4 px-5 py-1.5 md:px-4 md:py-1.5 lg:px-6 lg:py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-xs lg:text-base"
              >
                Play Again
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-red-600 text-xl md:text-lg lg:text-2xl">
                ❌ Some Matches Are Incorrect
              </span>
              <p className="text-gray-700 mt-2 text-sm md:text-xs lg:text-base">
                Try again! Listen for words that sound similar.
              </p>
              <button
                onClick={resetGame}
                className="mt-3 md:mt-3.5 lg:mt-4 px-5 py-1.5 md:px-4 md:py-1.5 lg:px-6 lg:py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-xs lg:text-base"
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
          className="fixed md:absolute bottom-3.5 right-3.5 bg-yellow-400 hover:bg-yellow-500 text-white p-2.5 md:p-2.5 rounded-full shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500"
          aria-label="Show instructions"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7 md:h-7 md:w-7 lg:h-8 lg:w-8"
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
