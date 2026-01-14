import { useState, useEffect, useCallback } from "react";
import confetti from "canvas-confetti";

const DIRECTIONS = [
  { x: 0, y: -1, name: "Up" },
  { x: 1, y: 0, name: "Right" },
  { x: 0, y: 1, name: "Down" },
  { x: -1, y: 0, name: "Left" },
];

function generateMaze(rows, cols) {
  const maze = Array.from({ length: rows }, () =>
    Array(cols)
      .fill(null)
      .map(() => ({
        visited: false,
        walls: [true, true, true, true], // Top, Right, Bottom, Left
      }))
  );

  function carve(r, c) {
    maze[r][c].visited = true;
    const dirs = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
    for (const i of dirs) {
      const nr = r + DIRECTIONS[i].y;
      const nc = c + DIRECTIONS[i].x;
      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !maze[nr][nc].visited
      ) {
        maze[r][c].walls[i] = false;
        maze[nr][nc].walls[(i + 2) % 4] = false; // Remove opposite wall
        carve(nr, nc);
      }
    }
  }

  carve(0, 0);
  return maze;
}

export default function MazeRunner({ onExit, rows = 10, cols = 10 }) {
  const [maze, setMaze] = useState([]);
  const [player, setPlayer] = useState({ r: 0, c: 0 });
  const [gameWon, setGameWon] = useState(false);
  const [cellSize, setCellSize] = useState(30);
  const [showInstructions, setShowInstructions] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [moveCount, setMoveCount] = useState(0);
  const [isMoving, setIsMoving] = useState(false);

  // Generate a new maze and reset player position
  const resetGame = useCallback(() => {
    const newMaze = generateMaze(rows, cols);
    setMaze(newMaze);
    setPlayer({ r: 0, c: 0 });
    setGameWon(false);
    setGameStarted(true);
    setMoveCount(0);

    // Animate maze generation
    const cells = document.querySelectorAll(".maze-cell");
    cells.forEach((cell, index) => {
      cell.style.opacity = "0";
      cell.style.transform = "scale(0.5)";
      cell.style.transition = `opacity 0.3s ease ${
        index * 0.01
      }s, transform 0.3s ease ${index * 0.01}s`;
      setTimeout(() => {
        cell.style.opacity = "1";
        cell.style.transform = "scale(1)";
      }, 100);
    });
  }, [rows, cols]);

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem("mazeHighScore");
    if (savedHighScore) setHighScore(parseInt(savedHighScore));
  }, []);

  // Calculate cell size based on screen dimensions
  useEffect(() => {
    const updateCellSize = () => {
      const maxWidth = window.innerWidth * 0.9;
      const maxHeight = window.innerHeight * 0.6;
      const size = Math.min(
        50,
        Math.floor(maxWidth / cols),
        Math.floor(maxHeight / rows)
      );
      setCellSize(Math.max(20, size));
    };

    updateCellSize();
    window.addEventListener("resize", updateCellSize);
    return () => window.removeEventListener("resize", updateCellSize);
  }, [rows, cols]);

  // Confetti when game is won
  useEffect(() => {
    if (gameWon) {
      // Big center burst
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Side bursts
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.7 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.7 },
        });
      }, 300);

      // Calculate score (inverse of move count, higher is better)
      const score = Math.max(0, 1000 - moveCount * 10);
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem("mazeHighScore", score.toString());
      }
    }
  }, [gameWon, moveCount, highScore]);

  const movePlayer = useCallback(
    (dirIndex) => {
      if (gameWon || !gameStarted || isMoving) return;

      const { r, c } = player;
      if (!maze[r]?.[c]?.walls[dirIndex]) {
        const nr = r + DIRECTIONS[dirIndex].y;
        const nc = c + DIRECTIONS[dirIndex].x;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
          setIsMoving(true);
          setPlayer({ r: nr, c: nc });
          setMoveCount((prev) => prev + 1);

          // Add movement trail effect
          const playerElement = document.querySelector(".player");
          if (playerElement) {
            playerElement.style.transition = "all 0.2s ease-out";
            setTimeout(() => {
              if (playerElement) playerElement.style.transition = "";
            }, 200);
          }

          if (nr === rows - 1 && nc === cols - 1) {
            setTimeout(() => setGameWon(true), 200);
          }

          setTimeout(() => setIsMoving(false), 200);
        }
      } else {
        // Wall hit effect
        const cellElement = document.querySelector(`.cell-${r}-${c}`);
        if (cellElement) {
          cellElement.classList.add("animate-shake");
          setTimeout(() => {
            cellElement.classList.remove("animate-shake");
          }, 500);
        }
      }
    },
    [player, maze, rows, cols, gameWon, gameStarted, isMoving]
  );

  // Keyboard Controls
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowUp") movePlayer(0);
      else if (e.key === "ArrowRight") movePlayer(1);
      else if (e.key === "ArrowDown") movePlayer(2);
      else if (e.key === "ArrowLeft") movePlayer(3);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [movePlayer]);

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white bg-opacity-10"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 15 + 10}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Start Screen */}
      {!gameStarted && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50">
          <div className="relative bg-gradient-to-br from-indigo-800 to-purple-900 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl animate-pop-in overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-purple-600 opacity-20 blur-xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-blue-600 opacity-20 blur-xl"></div>

            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300 mb-6">
              Maze Runner
            </h1>
            <p className="text-xl text-white/80 mb-6">
              Navigate from start to finish in the shortest path!
            </p>

            <div className="relative z-10">
              <div className="flex justify-center mb-8">
                <div className="relative w-32 h-32">
                  {/* Mini maze visualization */}
                  <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5">
                    {[0, 1, 2].flatMap((r) =>
                      [0, 1, 2].map((c) => (
                        <div
                          key={`${r}-${c}`}
                          className={`maze-cell ${
                            r === 0 && c === 0
                              ? "bg-green-400"
                              : r === 2 && c === 2
                              ? "bg-red-400"
                              : "bg-white/20"
                          }`}
                        ></div>
                      ))
                    )}
                  </div>
                  <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-blue-400 animate-pulse"></div>
                </div>
              </div>

              <p className="text-lg text-white/70 mb-6">
                Current High Score:{" "}
                <span className="font-bold text-yellow-300">{highScore}</span>
              </p>

              <div className="flex flex-col gap-4">
                <button
                  onClick={resetGame}
                  className="relative px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-full text-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg overflow-hidden group"
                >
                  <span className="relative z-10">Start Game</span>
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                </button>

                <button
                  onClick={onExit}
                  className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full text-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg backdrop-blur-sm"
                >
                  Exit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Game Won Screen */}
      {gameWon && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-50">
          <div className="relative bg-gradient-to-br from-emerald-700 to-green-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl overflow-hidden">
            {/* Confetti remains */}
            <div className="absolute inset-0 opacity-20">
              {Array.from({ length: 30 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute rounded-sm bg-yellow-300"
                  style={{
                    width: "8px",
                    height: "8px",
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }}
                />
              ))}
            </div>

            <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-green-300 mb-4">
              You Won!
            </h2>
            <div className="space-y-2 mb-6">
              <p className="text-xl text-white/90">
                Moves: <span className="font-bold">{moveCount}</span>
              </p>
              <p className="text-xl text-white/90">
                Score:{" "}
                <span className="font-bold text-yellow-300">
                  {Math.max(0, 1000 - moveCount * 10)}
                </span>
              </p>
              {highScore === Math.max(0, 1000 - moveCount * 10) && (
                <p className="text-lg font-bold text-yellow-300 animate-pulse">
                  New High Score!
                </p>
              )}
            </div>

            <div className="flex gap-4 justify-center">
              <button
                onClick={resetGame}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                Play Again
              </button>
              <button
                onClick={onExit}
                className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-lg backdrop-blur-sm"
              >
                Exit Game
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game UI */}
      {gameStarted && !gameWon && (
        <div className="h-full flex flex-col items-center justify-center p-4 relative z-10">
          {/* Back Button */}
          {gameStarted && (
            <div className="absolute top-4 left-4 right-2 flex justify-between items-center z-10">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (onExit) {
                    onExit();
                  } else {
                    console.warn("onExit prop is not provided");
                  }
                }}
                className="flex items-center gap-2 bg-black bg-opacity-40 hover:bg-opacity-60 text-white px-4 py-2 rounded-full transition-all backdrop-blur-sm shadow-lg"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Exit
              </button>
            </div>
          )}
          {/* Header */}
          <div className="w-full max-w-4xl flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
              Maze Runner
            </h1>
            <div className="flex items-center gap-4">
              <div className="text-white font-medium bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm">
                <span className="text-blue-300">Moves:</span> {moveCount} |{" "}
                <span className="text-yellow-300">High Score:</span> {highScore}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowInstructions(!showInstructions)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all backdrop-blur-sm flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {showInstructions ? "Hide Help" : "Help"}
                </button>
                <button
                  onClick={resetGame}
                  className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all backdrop-blur-sm flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
                      clipRule="evenodd"
                    />
                  </svg>
                  New Maze
                </button>
              </div>
            </div>
          </div>

          {/* Instructions */}
          {showInstructions && (
            <div className="w-full max-w-4xl mb-6 p-6 bg-black/40 rounded-xl shadow-md backdrop-blur-sm border border-white/10 animate-slide-down">
              <h2 className="text-white text-2xl font-semibold mb-4 flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                    clipRule="evenodd"
                  />
                </svg>
                How to Play
              </h2>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-2">
                  <span className="text-blue-300">•</span>
                  <span>
                    Use <span className="font-bold">arrow keys</span> or{" "}
                    <span className="font-bold">on-screen buttons</span> to
                    navigate
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-300">•</span>
                  <span>
                    Start at the{" "}
                    <span className="font-bold text-green-300">green cell</span>{" "}
                    (top-left corner)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-300">•</span>
                  <span>
                    Reach the{" "}
                    <span className="font-bold text-red-300">red cell</span>{" "}
                    (bottom-right corner) to win
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  <span>Black lines are walls you can't pass through</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-300">•</span>
                  <span>
                    Try to complete the maze in as few moves as possible
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-300">•</span>
                  <span>
                    Score ={" "}
                    <span className="font-bold">1000 - (10 × moves)</span>{" "}
                    (Higher is better)
                  </span>
                </li>
              </ul>
            </div>
          )}

          {/* Maze Grid */}
          <div className="relative bg-white/5 p-6 rounded-2xl shadow-2xl backdrop-blur-sm border border-white/10">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
                gap: 0,
                border: "3px solid rgba(255,255,255,0.2)",
                backgroundColor: "rgba(255,255,255,0.05)",
                borderRadius: "6px",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}
            >
              {maze.flatMap((row, r) =>
                row.map((cell, c) => (
                  <div
                    key={`${r}-${c}`}
                    className={`maze-cell cell-${r}-${c}`}
                    style={{
                      width: cellSize,
                      height: cellSize,
                      borderTop: cell.walls[0]
                        ? "2px solid rgba(255,255,255,0.3)"
                        : "none",
                      borderRight: cell.walls[1]
                        ? "2px solid rgba(255,255,255,0.3)"
                        : "none",
                      borderBottom: cell.walls[2]
                        ? "2px solid rgba(255,255,255,0.3)"
                        : "none",
                      borderLeft: cell.walls[3]
                        ? "2px solid rgba(255,255,255,0.3)"
                        : "none",
                      position: "relative",
                      backgroundColor:
                        r === 0 && c === 0
                          ? "rgba(72, 187, 120, 0.6)" // Start cell
                          : r === rows - 1 && c === cols - 1
                          ? "rgba(239, 68, 68, 0.6)" // End cell
                          : "transparent",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {player.r === r && player.c === c && (
                      <div
                        className="player"
                        style={{
                          width: cellSize * 0.7,
                          height: cellSize * 0.7,
                          background:
                            "radial-gradient(circle, #3b82f6 0%, #6366f1 100%)",
                          borderRadius: "50%",
                          position: "absolute",
                          top: cellSize * 0.15,
                          left: cellSize * 0.15,
                          boxShadow:
                            "0 0 10px rgba(59, 130, 246, 0.7), 0 0 20px rgba(99, 102, 241, 0.5)",
                          zIndex: 2,
                        }}
                      />
                    )}

                    {/* Cell glow effect when player is nearby */}
                    {Math.abs(player.r - r) <= 1 &&
                      Math.abs(player.c - c) <= 1 && (
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            boxShadow: `0 0 ${
                              10 +
                              (2 -
                                (Math.abs(player.r - r) +
                                  Math.abs(player.c - c)) *
                                  5)
                            }px rgba(59, 130, 246, 0.2)`,
                            transition: "box-shadow 0.3s ease",
                            zIndex: 1,
                          }}
                        />
                      )}
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex flex-col items-center gap-6">
            <div className="flex flex-col items-center gap-3">
              <button
                onClick={() => movePlayer(0)}
                className="w-16 h-16 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-3xl text-white shadow-lg active:scale-95 transition-all backdrop-blur-sm hover:shadow-blue-300/30"
              >
                ⬆
              </button>
              <div className="flex gap-6">
                <button
                  onClick={() => movePlayer(3)}
                  className="w-16 h-16 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-3xl text-white shadow-lg active:scale-95 transition-all backdrop-blur-sm hover:shadow-blue-300/30"
                >
                  ⬅
                </button>
                <button
                  onClick={() => movePlayer(2)}
                  className="w-16 h-16 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-3xl text-white shadow-lg active:scale-95 transition-all backdrop-blur-sm hover:shadow-blue-300/30"
                >
                  ⬇
                </button>
                <button
                  onClick={() => movePlayer(1)}
                  className="w-16 h-16 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full text-3xl text-white shadow-lg active:scale-95 transition-all backdrop-blur-sm hover:shadow-blue-300/30"
                >
                  ➡
                </button>
              </div>
            </div>
            <p className="text-white/70 text-sm">or use keyboard arrow keys</p>
          </div>
        </div>
      )}

      {/* Animations */}
      <style jsx="true">{`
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

        @keyframes slide-down {
          0% {
            transform: translateY(-20px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-100px) translateX(20px);
          }
          100% {
            transform: translateY(0) translateX(0);
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          10%,
          30%,
          50%,
          70%,
          90% {
            transform: translateX(-3px);
          }
          20%,
          40%,
          60%,
          80% {
            transform: translateX(3px);
          }
        }

        .animate-pop-in {
          animation: pop-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }

        .animate-slide-down {
          animation: slide-down 0.3s ease-out forwards;
        }

        .animate-shake {
          animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}</style>
    </div>
  );
}
