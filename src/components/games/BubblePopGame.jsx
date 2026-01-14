import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

const BUBBLE_COLORS = [
  "#77DD77",
  "#AEC6CF",
  "#FFB347",
  "#FF6961",
  "#F49AC2",
  "#B39EB5",
  "#FFD1DC",
  "#84B6F4",
];
const POP_SOUND = "/assets/sounds/pop.mp3";
const GAME_OVER_SOUND = "/assets/sounds/game-over.mp3";

const BubblePopGame = ({ onExit }) => {
  const [bubbles, setBubbles] = useState([]);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const bubbleId = useRef(0);
  const spawnInterval = useRef(null);
  const timeoutRefs = useRef([]);
  const difficultyLevel = useRef(1);

  const playSound = (sound) => {
    const audio = new Audio(sound);
    audio.volume = 0.3;
    audio.play().catch(() => {});
  };

  const clearAllTimeouts = () => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current = [];
  };

  const createBubble = () => {
    if (gameOver || isPaused) return;

    const id = bubbleId.current++;
    const left = 5 + Math.random() * 85;
    const size = 40 + Math.random() * 50;
    const color =
      BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)];
    const speed = (10 + Math.random() * 10) / difficultyLevel.current;

    const newBubble = { id, left, size, color, speed };
    setBubbles((prev) => [...prev, newBubble]);

    const timeout = setTimeout(() => {
      setBubbles((prev) => prev.filter((b) => b.id !== id));
      setMissed((prev) => {
        const newMissed = prev + 1;
        if (newMissed >= 5 && !gameOver) {
          endGame();
        }
        return newMissed;
      });
    }, speed * 1000);

    timeoutRefs.current.push(timeout);
  };

  const handlePop = (id) => {
    if (gameOver || isPaused) return;

    const newScore = score + 1;
    setScore(newScore);

    if (newScore >= 20 && difficultyLevel.current === 1) {
      difficultyLevel.current = 1.5;
    } else if (newScore >= 40 && difficultyLevel.current === 1.5) {
      difficultyLevel.current = 2;
    }

    if (newScore > highScore) {
      setHighScore(newScore);
    }

    playSound(POP_SOUND);
    confetti({
      particleCount: Math.min(30 + score, 100),
      spread: 40,
      origin: { y: 0.8 },
      colors: [BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)]],
    });

    setBubbles((prev) => prev.filter((b) => b.id !== id));
  };

  const startGame = () => {
    clearInterval(spawnInterval.current);
    clearAllTimeouts();
    bubbleId.current = 0;
    setBubbles([]);
    setScore(0);
    setMissed(0);
    setGameOver(false);
    setGameStarted(true);
    setIsPaused(false);
    difficultyLevel.current = 1;

    spawnInterval.current = setInterval(createBubble, 800);
  };

  const endGame = () => {
    setGameOver(true);
    setGameStarted(false);
    clearInterval(spawnInterval.current);
    clearAllTimeouts();
    playSound(GAME_OVER_SOUND);
  };

  const togglePause = () => {
    setIsPaused((prev) => {
      const next = !prev;
      if (next) {
        clearInterval(spawnInterval.current);
      } else {
        spawnInterval.current = setInterval(createBubble, 800);
      }
      return next;
    });
  };

  useEffect(() => {
    const savedHighScore = localStorage.getItem("bubblePopHighScore");
    if (savedHighScore) setHighScore(parseInt(savedHighScore));

    return () => {
      clearInterval(spawnInterval.current);
      clearAllTimeouts();
    };
  }, []);

  useEffect(() => {
    if (highScore > 0) {
      localStorage.setItem("bubblePopHighScore", highScore.toString());
    }
  }, [highScore]);

  return (
    <div className="w-screen h-screen bg-gradient-to-b from-sky-400 to-blue-600 relative overflow-hidden">
      {/* Game Over Screen */}
      {gameOver && (
        <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50">
          <div className="bg-white text-black rounded-xl p-8 max-w-md w-full text-center shadow-2xl animate-pop-in">
            <h2 className="text-4xl font-bold text-red-600 mb-4">Game Over!</h2>
            <div className="mb-6">
              <p className="text-2xl mb-2">
                Your Score:{" "}
                <span className="font-bold text-blue-600">{score}</span>
              </p>
              <p className="text-xl">
                High Score:{" "}
                <span className="font-bold text-purple-600">{highScore}</span>
              </p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={startGame}
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Main Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Start Screen */}
      {!gameStarted && !gameOver && (
        <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center z-50">
          <div className="bg-white text-black rounded-xl p-8 max-w-md w-full text-center shadow-2xl animate-fade-in">
            <h1 className="text-5xl font-bold text-blue-600 mb-6 animate-bounce">
              Bubble Pop!
            </h1>
            <p className="text-xl mb-4">Pop as many bubbles as you can!</p>
            <p className="text-xl mb-6 text-red-500 font-medium">
              But don't miss more than 5!
            </p>
            <div className="mb-8">
              <p className="text-2xl font-semibold text-purple-600">
                High Score: {highScore}
              </p>
            </div>
            <button
              onClick={startGame}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-10 rounded-full text-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Start Game
            </button>
          </div>
        </div>
      )}

      {/* Game UI */}
      {gameStarted && (
        <>
          {/* Close and Pause */}
          <button
            onClick={onExit}
            className="absolute top-4 right-4 z-50 bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-red-700 transition-all transform hover:scale-110 active:scale-95"
          >
            ✕
          </button>
          <button
            onClick={togglePause}
            className="absolute top-4 right-16 z-50 bg-yellow-500 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-yellow-600 transition-all transform hover:scale-110 active:scale-95"
          >
            {isPaused ? "▶" : "⏸"}
          </button>

          {/* Score HUD */}
          <div className="absolute top-4 left-4 z-40 bg-white text-black bg-opacity-90 px-6 py-3 rounded-full font-bold text-lg shadow-md flex gap-6 backdrop-blur-sm">
            <div>
              Score: <span className="text-blue-600">{score}</span>
            </div>
            <div>
              Missed:{" "}
              <span className={missed >= 3 ? "text-red-600" : "text-gray-600"}>
                {missed}/5
              </span>
            </div>
            <div>
              Level:{" "}
              <span className="text-green-600">
                {difficultyLevel.current === 1
                  ? "Easy"
                  : difficultyLevel.current === 1.5
                  ? "Medium"
                  : "Hard"}
              </span>
            </div>
          </div>

          {/* Pause Overlay */}
          {isPaused && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
              <div className="bg-white text-black bg-opacity-90 px-8 py-4 rounded-full font-bold text-2xl shadow-lg">
                Game Paused
              </div>
            </div>
          )}

          {/* Bubbles */}
          {bubbles.map((bubble) => (
            <div
              key={bubble.id}
              onClick={() => handlePop(bubble.id)}
              className="absolute rounded-full cursor-pointer transition-transform hover:scale-110 shadow-lg animate-float"
              style={{
                left: `${bubble.left}%`,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                backgroundColor: bubble.color,
                bottom: 0,
                animation: `rise ${bubble.speed}s linear forwards`,
                zIndex: 20,
                boxShadow: `inset 0 -8px 20px rgba(255,255,255,0.5), inset 0 8px 20px rgba(0,0,0,0.1)`,
              }}
            />
          ))}

          {/* Ocean Floor */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-800 to-blue-900 z-10">
            <div className="absolute bottom-0 left-0 right-0 h-4 bg-blue-900"></div>
            <div className="absolute -top-4 left-0 right-0 h-4 bg-blue-500 opacity-30 rounded-full"></div>
          </div>
        </>
      )}

      {/* Animations */}
      <style jsx="true">{`
        @keyframes rise {
          to {
            transform: translateY(-110vh);
            opacity: 0;
          }
        }
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        @keyframes pop-in {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          80% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-pop-in {
          animation: pop-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default BubblePopGame;
