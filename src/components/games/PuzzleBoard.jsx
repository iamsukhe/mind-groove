import { useState } from "react";
import { JigsawPuzzle } from "react-jigsaw-puzzle/lib";
import "react-jigsaw-puzzle/lib/jigsaw-puzzle.css";
import confetti from "canvas-confetti";

// Image list outside component
const puzzleImages = [
  "rocket.jpg",
  "astronaut.jpg",
  "car.jpg",
  "cartoon.jpg",
  "aeiou.jpg",
  "a.jpg",
];

export default function PuzzleBoard({ onExit }) {
  const [isCompleted, setIsCompleted] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0); // used to force re-render
  const [currentImage, setCurrentImage] = useState(() => {
    const randomIndex = Math.floor(Math.random() * puzzleImages.length);
    return `/assets/puzzle/${puzzleImages[randomIndex]}`;
  });

  const handleSolved = () => {
    setIsCompleted(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handlePlayAgain = () => {
    const newImage = `/assets/puzzle/${
      puzzleImages[Math.floor(Math.random() * puzzleImages.length)]
    }`;
    setCurrentImage(newImage);
    setIsCompleted(false);
    setRefreshKey((prev) => prev + 1); // re-render the puzzle with new key
  };

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 p-4">
      {/* Close Button */}
      <button
        onClick={onExit}
        className="absolute top-4 right-4 z-50 bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-red-700 transition"
        aria-label="Close Game"
      >
        ✕
      </button>

      <div className="text-center text-white w-full flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 drop-shadow-lg">
          🧩 Jigsaw Puzzle
        </h1>

        <div className="relative bg-white rounded-2xl shadow-2xl p-4 w-[90vw] max-w-[600px] aspect-square overflow-hidden">
          {/* Background preview image (blurred) */}
          <div
            className="absolute inset-0 z-0 opacity-20 blur-sm bg-center bg-cover"
            style={{ backgroundImage: `url(${currentImage})` }}
          />

          {/* Puzzle on top */}
          <div className="relative z-10">
            <JigsawPuzzle
              key={refreshKey}
              imageSrc={currentImage}
              rows={2}
              columns={2}
              onSolved={handleSolved}
            />
          </div>
        </div>

        {/* Completion Message or Instructions */}
        {isCompleted ? (
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 z-30 flex flex-col justify-center items-center space-y-6">
            <p className="mt-6 text-xl font-semibold text-green-300 animate-pulse">
              🎉 Puzzle Completed!
            </p>
            <img
              src="assets/play-again.png"
              alt="Play Again"
              onClick={handlePlayAgain}
              className="w-[140px] h-auto cursor-pointer drop-shadow-lg transition hover:scale-105"
            />
          </div>
        ) : (
          <p className="mt-6 text-sm text-purple-200">
            Drag and drop the pieces to complete the puzzle!
          </p>
        )}
      </div>
    </div>
  );
}
