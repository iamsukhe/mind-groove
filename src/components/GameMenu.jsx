import { useState, useRef, useEffect } from "react";
import { Howl } from "howler";

import ColorMatchingGame from "./games/ColorMatchingGame";
import NoteGame from "./games/NoteGame";
import EmotionMatchGame from "./games/EmotionMatchGame";
import PuzzleBoard from "./games/PuzzleBoard";
import BubblePopGame from "./games/BubblePopGame";
import MazeRunner from "./games/MazeRunner";
import FishingPond from "./games/FishingPond";

function GameMenu({ onClose, coinCount, setCoinCount }) {
  const clickSoundRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [selectedGame, setSelectedGame] = useState(null);

  useEffect(() => {
    clickSoundRef.current = new Howl({
      src: ["/assets/audio/click.mp3"],
      volume: 0.5,
    });
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    setMousePosition({
      x: e.clientX / window.innerWidth - 0.5,
      y: e.clientY / window.innerHeight - 0.5,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const handleGameClick = (gameId) => {
    clickSoundRef.current?.play();
    setSelectedGame(gameId);
  };

  const handleClose = () => {
    clickSoundRef.current?.play();
    onClose();
  };

  const games = [
    {
      id: "emotion-match",
      name: "Memory Game",
      imgSrc: "/assets/game-menu/memory-banner.png",
      component: EmotionMatchGame,
    },
    {
      id: "puzzle",
      name: "Puzzle Game",
      imgSrc: "/assets/game-menu/puzzle-banner.png",
      component: PuzzleBoard,
    },
    {
      id: "color-matching",
      name: "Color Match",
      imgSrc: "/assets/game-menu/color-banner.png",
      component: ColorMatchingGame,
    },
    {
      id: "fish-pond",
      name: "Fish Pond",
      imgSrc: "/assets/game-menu/fish-banner.png",
      component: FishingPond,
    },
    {
      id: "bubble-pop",
      name: "Bubble Pop",
      imgSrc: "/assets/game-menu/bubble-banner.png",
      component: BubblePopGame,
    },
    {
      id: "maze-runner",
      name: "Maze Runner",
      imgSrc: "/assets/game-menu/maze-banner.png",
      component: MazeRunner,
    },
  ];

  // Find the selected game component
  const SelectedGameComponent = games.find(
    (game) => game.id === selectedGame
  )?.component;

  // If a game is selected, render that component
  if (SelectedGameComponent) {
    return (
      <SelectedGameComponent
        onExit={() => {
          setSelectedGame(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  }

  // Otherwise render the game menu
  return (
    <div
      className={`fixed inset-0 flex items-center justify-center p-2 md:p-4 transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Parallax Background */}
      <div
        className="fixed top-0 left-0 w-full h-full z-[-2]"
        style={{
          backgroundImage: "url('/assets/game-menu/bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `translate(${mousePosition.x * 15}px, ${
            mousePosition.y * 15
          }px)`,
          filter: `blur(${Math.abs(mousePosition.x) * 0.3}px) brightness(0.6)`,
          transition: "transform 0.3s ease-out, filter 0.3s ease-out",
        }}
      />
      <div className="absolute inset-0 bg-black opacity-40 pointer-events-none z-[-1]" />

      {/* Content Container */}
      <div className="rounded-xl p-4 md:p-6 max-w-md w-full flex flex-col items-center bg-white bg-opacity-90 backdrop-blur-sm">
        {/* Logo */}
        <img
          src="/assets/game-menu/logo.png"
          alt="Game Menu Logo"
          className="w-40 md:w-48 mb-4 md:mb-6 cursor-pointer hover:scale-105 transition-transform duration-300"
        />

        {/* Game thumbnails grid */}
        <div className="grid grid-cols-2 gap-3 md:gap-4 mb-6 w-full">
          {games.map((game) => (
            <div
              key={game.id}
              onClick={() => handleGameClick(game.id)}
              className="cursor-pointer rounded-md overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 w-full aspect-[4/3]"
            >
              <img
                src={game.imgSrc}
                alt={game.name}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>

        {/* Back button */}
        <img
          src="/assets/game-menu/back.png"
          alt="Back to Start"
          onClick={handleClose}
          className="w-16 md:w-20 mb-2 md:mb-4 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
}

export default GameMenu;
