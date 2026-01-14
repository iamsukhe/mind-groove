import { useEffect, useState, useRef } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const matchingPairs = [
  ["Kettle", "Kettle"],
  ["Fridge", "Fridge"],
  ["Lamp", "Lamp"],
  ["Washing Machine", "Washing Machine"],
  ["Toaster", "Toaster"],
  ["Vacuum cleaner", "Vacuum cleaner"],
  ["Iron", "Iron"],
  ["Television", "Television"],
  ["Microwave", "Microwave"],
  ["Blender", "Blender"],
  ["Oven", "Oven"],
  ["Dishwasher", "Dishwasher"],
  ["Coffee maker", "Coffee maker"],
  ["Hair dryer", "Hair dryer"],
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

export default function HouseholdObjectMatch({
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
  const [showHint, setShowHint] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalRounds, setTotalRounds] = useState(3);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const nodeRadius = 12;
  const edges = useRef([]);
  const activeNode = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);

  const playSuccessSound = () => {
    new Howl({ src: ["/assets/audio/success.mp3"], volume: 0.6 }).play();
  };

  const playErrorSound = () => {
    new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 }).play();
  };

  const playCoinSound = () => {
    new Howl({ src: ["/assets/audio/coin.mp3"], volume: 0.6 }).play();
  };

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

  const startNewRound = () => {
    const selected = shuffle(matchingPairs).slice(0, 4);
    setGamePairs(selected);
    setLeftWords(shuffle(selected.map(([a]) => a)));
    setRightWords(shuffle(selected.map(([, b]) => b)));
    setAllConnected(false);
    setAllCorrect(false);
    edges.current = [];
    setCurrentRound((prev) => prev + 1);
  };

  useEffect(() => {
    const selected = shuffle(matchingPairs).slice(0, 4);
    setGamePairs(selected);
    setLeftWords(shuffle(selected.map(([a]) => a)));
    setRightWords(shuffle(selected.map(([, b]) => b)));
    setTotalRounds(3);
  }, []);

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

      edges.current.forEach(([start, end]) => {
        const isCorrect = gamePairs.some(
          ([w1, w2]) =>
            (w1 === start.word && w2 === end.word) ||
            (w2 === start.word && w1 === end.word)
        );

        ctx.beginPath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = allConnected
          ? isCorrect
            ? "green"
            : "red"
          : "black";
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      });

      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = equalsNode(node, activeNode.current) ? "black" : "gray";
        ctx.fill();
      });

      if (isDragging.current && activeNode.current && mouse.current) {
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = "orange";
        ctx.setLineDash([4, 4]);
        ctx.moveTo(activeNode.current.x, activeNode.current.y);
        ctx.lineTo(mouse.current.x, mouse.current.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      requestAnimationFrame(animate);
    };

    const onMouseDown = (e) => {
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
      mouse.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const closest = findClosestNode(mouse.current);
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
              ([w1, w2]) =>
                (w1 === start.word && w2 === end.word) ||
                (w2 === start.word && w1 === end.word)
            )
          );
          setAllCorrect(allCorrect);
          if (allCorrect) {
            playSuccessSound();
            setScore((prev) => prev + 1);
          } else {
            playErrorSound();
          }
        }
      }
      activeNode.current = null;
    };

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseup", onMouseUp);

    animate();

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseup", onMouseUp);
    };
  }, [leftWords, rightWords, gamePairs, allConnected]);

  const handleNextRound = () => {
    if (currentRound < totalRounds) {
      startNewRound();
    } else {
      // Game over - calculate coins
      const coinsEarned = score * 5; // 5 coins per correct round
      setCoinCount(coinCount + coinsEarned);
      playCoinSound();
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);

      // Reset game
      setCurrentRound(1);
      setScore(0);
      const selected = shuffle(matchingPairs).slice(0, 4);
      setGamePairs(selected);
      setLeftWords(shuffle(selected.map(([a]) => a)));
      setRightWords(shuffle(selected.map(([, b]) => b)));
      setAllConnected(false);
      setAllCorrect(false);
      edges.current = [];
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-green-300 p-6 relative">
      {/* Confetti Celebration */}
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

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
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-20">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-green-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Look at the pictures on the left and words on the right.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Click and drag from a picture to its matching word.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                Connect all pairs to see your results.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  4
                </span>
                Use the hint button if you need help.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  5
                </span>
                Earn 5 coins for each correct round!
              </p>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Got It!
            </button>
          </div>
        </div>
      )}

      {/* Game Header */}
      <div className="text-black flex justify-between items-center w-full max-w-4xl mb-4">
        <div className="text-lg font-semibold">
          Round: {currentRound} / {totalRounds}
        </div>
        <h1 className="text-3xl font-bold text-green-800">
          Match Household Objects
        </h1>
        <div className="text-lg font-semibold">
          Score: {score} / {currentRound - 1}
        </div>
      </div>

      {/* Game Area */}
      <div className="flex gap-6 items-center">
        {/* Left: Images with border */}
        <div className="relative h-[400px] w-[120px]">
          {leftWords.map((word, index) => {
            const top = index * 100 + 50 - 40;
            return (
              <div
                key={word}
                className="absolute left-0 w-full flex flex-col items-center p-2 border border-gray-500 rounded-lg bg-white shadow-sm"
                style={{ top }}
              >
                <img
                  src={`/assets/generalKnowledge/object/${word
                    .toLowerCase()
                    .replace(/\s+/g, "-")}.png`}
                  alt={word}
                  className="w-16 h-16 object-contain"
                />
              </div>
            );
          })}
        </div>

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="border border-gray-400 rounded-md bg-white h-[400px]"
        />

        {/* Right: Words with border */}
        <div className="relative h-[400px] w-[120px]">
          {rightWords.map((word, index) => {
            const top = index * 100 + 50 - 30;
            return (
              <div
                key={word}
                className="absolute right-0 w-full flex justify-center items-center p-2 border border-gray-500 rounded-lg bg-white shadow-sm"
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

      {/* Hint Button */}
      <button
        onClick={() => setShowHint(!showHint)}
        className="mt-4 bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold"
      >
        {showHint ? "Hide Hint" : "Show Hint"}
      </button>

      {/* Hint Content */}
      {showHint && (
        <div className="mt-2 bg-yellow-50 border border-yellow-200 rounded-lg p-3 max-w-md text-center">
          <p className="text-yellow-800">
            <span className="font-bold">Hint:</span> Look at the pictures
            carefully and match them to the words that name them. For example, a
            picture of a kettle matches with the word "Kettle".
          </p>
        </div>
      )}

      {/* Feedback message */}
      {allConnected && (
        <div className="mt-4 flex flex-col items-center">
          <div className="text-xl font-semibold mb-4">
            {allCorrect ? (
              <span className="text-green-700">🎉 All Matches Correct!</span>
            ) : (
              <span className="text-red-600">
                ❌ Some Matches Are Incorrect
              </span>
            )}
          </div>

          {currentRound < totalRounds ? (
            <button
              onClick={handleNextRound}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
            >
              Next Round
            </button>
          ) : (
            <div className="text-center">
              <p className="text-xl font-bold mb-4">
                Game Over! Final Score: {score} / {totalRounds}
              </p>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <p className="text-yellow-800 font-bold">
                  You earned:
                  <span className="flex items-center justify-center mt-1">
                    <img
                      src="/assets/coin.png"
                      alt="Coins"
                      className="w-6 h-6 mr-1"
                    />
                    {score * 5} coins!
                  </span>
                </p>
                <p className="text-sm text-yellow-700 mt-1">
                  Total coins: {coinCount + score * 5}
                </p>
              </div>
              <button
                onClick={handleNextRound}
                className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
              >
                Play Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* Back Button */}
      <img
        src="/assets/back.png"
        alt="Back"
        onClick={onExit}
        className="absolute top-4 left-4 w-12 cursor-pointer hover:scale-105 transition-transform"
      />
    </div>
  );
}
