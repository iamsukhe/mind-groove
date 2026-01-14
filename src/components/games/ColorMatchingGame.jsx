import { useState } from "react";
import { shuffle } from "lodash";
import confetti from "canvas-confetti";

const colors = [
  { name: "red", code: "#FF0000" },
  { name: "green", code: "#00FF00" },
  { name: "blue", code: "#339aff" },
  { name: "yellow", code: "#FFFF00" },
  { name: "pink", code: "#FFC0CB" },
  { name: "purple", code: "#800080" },
  { name: "brown", code: "#8B4513" },
  { name: "black", code: "#000000" },
  { name: "orange", code: "#FFA500" },
  { name: "white", code: "#FFFFFF" },
  { name: "gray", code: "#808080" },
];

const objects = [
  { name: "Apple", img: "/assets/color-game/apple.png", color: "red" },
  { name: "Banana", img: "/assets/color-game/banana.png", color: "yellow" },
  { name: "Broccoli", img: "/assets/color-game/broccoli.png", color: "green" },
  { name: "Blueberry", img: "/assets/color-game/blueberry.png", color: "blue" },
  { name: "Carrot", img: "/assets/color-game/carrot.png", color: "orange" },
  { name: "Eggplant", img: "/assets/color-game/eggplant.png", color: "purple" },
  { name: "Flamingo", img: "/assets/color-game/flamingo.png", color: "pink" },
  { name: "Bear", img: "/assets/color-game/bear.png", color: "brown" },
  { name: "Panda", img: "/assets/color-game/panda.png", color: "black" },
  { name: "Swan", img: "/assets/color-game/swan.png", color: "white" },
  { name: "Frog", img: "/assets/color-game/frog.png", color: "green" },
  {
    name: "Sunflower",
    img: "/assets/color-game/sunflower.png",
    color: "yellow",
  },
  { name: "Firetruck", img: "/assets/color-game/firetruck.png", color: "red" },
  { name: "Dolphin", img: "/assets/color-game/dolphin.png", color: "gray" },
  { name: "Cloud", img: "/assets/color-game/cloud.png", color: "blue" },
  { name: "Cherry", img: "/assets/color-game/cherry.png", color: "red" },
  { name: "Lemon", img: "/assets/color-game/lemon.png", color: "yellow" },
  { name: "Grape", img: "/assets/color-game/grape.png", color: "purple" },
  { name: "Pumpkin", img: "/assets/color-game/pumpkin.png", color: "orange" },
  { name: "Penguin", img: "/assets/color-game/penguin.png", color: "black" },
  {
    name: "Strawberry",
    img: "/assets/color-game/strawberry.png",
    color: "red",
  },
  { name: "Tree", img: "/assets/color-game/tree.png", color: "green" },
  { name: "Ladybug", img: "/assets/color-game/ladybug.png", color: "red" },
  { name: "Pea", img: "/assets/color-game/pea.png", color: "green" },
  { name: "Octopus", img: "/assets/color-game/octopus.png", color: "purple" },
  {
    name: "Chocolate",
    img: "/assets/color-game/chocolate.png",
    color: "brown",
  },
  { name: "Coal", img: "/assets/color-game/coal.png", color: "black" },
  {
    name: "Ice Cream Cone",
    img: "/assets/color-game/icecream.png",
    color: "brown",
  },
  { name: "Parrot", img: "/assets/color-game/parrot.png", color: "green" },
  { name: "Corn", img: "/assets/color-game/corn.png", color: "yellow" },
  { name: "Whale", img: "/assets/color-game/whale.png", color: "blue" },
  { name: "Crayon", img: "/assets/color-game/crayon.png", color: "red" },
  { name: "Hat", img: "/assets/color-game/hat.png", color: "blue" },
  { name: "Shirt", img: "/assets/color-game/shirt.png", color: "red" },
  { name: "Shoes", img: "/assets/color-game/shoes.png", color: "black" },
  { name: "Car", img: "/assets/color-game/car.png", color: "yellow" },
];

const ColorMatchingGame = ({ onExit }) => {
  const [questions, setQuestions] = useState([]);
  const [colorOptions, setColorOptions] = useState([]);
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [start, setStart] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);

  const speak = (text) => {
    const speakWithVoice = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1.5;
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(
        (v) =>
          v.name.toLowerCase().includes("child") ||
          v.name.toLowerCase().includes("female")
      );
      utterance.voice = preferredVoice || voices[0];
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => speakWithVoice();
    } else {
      speakWithVoice();
    }
  };

  const startGame = () => {
    const shuffled = [...objects].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, 10);
    setQuestions(selected);

    const first = selected[0];
    const wrongColors = colors
      .filter((c) => c.name !== first.color)
      .sort(() => 0.5 - Math.random())
      .slice(0, 2);
    const options = shuffle([
      ...wrongColors,
      colors.find((c) => c.name === first.color),
    ]);
    setColorOptions(options);

    setIndex(0);
    setScore(0);
    setMessage("");

    speak(`What color is the ${selected[0].name}?`);
    setStart(true);
    setGameOver(false);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleColorClick = (colorName) => {
    const current = questions[index];
    if (!current) return;

    if (colorName === current.color) {
      setMessage("Correct! 🎉");
      setScore((prev) => prev + 1);
      triggerConfetti();
      speak(`You are correct! ${current.name} is ${current.color}.`);
      setTimeout(() => {
        const nextIndex = index + 1;
        if (nextIndex >= questions.length) {
          setGameOver(true);
          setStart(false);
        } else {
          const next = questions[nextIndex];
          const wrongColors = colors
            .filter((c) => c.name !== next.color)
            .sort(() => 0.5 - Math.random())
            .slice(0, 2);
          const options = shuffle([
            ...wrongColors,
            colors.find((c) => c.name === next.color),
          ]);
          setColorOptions(options);
          setIndex(nextIndex);
          setMessage("");
          speak(`What color is the ${next.name}?`);
        }
      }, 4000);
    } else {
      setMessage("Try again!");
    }
  };

  if (!start || questions.length === 0) {
    return (
      <div
        className="relative w-screen h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/color-game-bg.jpg')" }}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-30 flex flex-col justify-center items-center space-y-6">
          {gameOver && (
            <div className="text-white text-3xl font-bold">
              Game Over! Final Score: {score}
            </div>
          )}
          <img
            src="/assets/play-button.png"
            alt="Start Game"
            onClick={startGame}
            className="w-[140px] h-auto cursor-pointer drop-shadow-lg transition hover:scale-105"
          />
        </div>
      </div>
    );
  }

  const current = questions[index];

  return (
    <div
      className="w-screen h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: "url('/assets/color-game-bg.jpg')" }}
    >
      {/* Black Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-10"></div>

      {/* Close Button */}
      <button
        onClick={onExit}
        className="absolute top-4 right-4 z-50 bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-red-700 transition"
        aria-label="Close Game"
      >
        ✕
      </button>

      {/* White Card */}
      <div className="bg-white rounded-xl shadow-2xl p-10 w-[95%] max-w-xl text-black z-40 flex flex-col items-center space-y-8">
        {/* Color Options */}
        <div className="flex gap-6 justify-center flex-wrap">
          {colorOptions.map((color) => (
            <div
              key={color.name}
              onClick={() => handleColorClick(color.name)}
              className="w-20 h-20 rounded-full cursor-pointer border-4 border-white shadow-lg transition-transform hover:scale-110"
              style={{ backgroundColor: color.code }}
            ></div>
          ))}
        </div>

        {/* Object */}
        <div className="text-center">
          <img
            src={current.img}
            alt={current.name}
            className="w-44 h-auto object-contain mx-auto mb-4"
          />
          <div className="text-2xl font-semibold">{current.name}</div>
          {message && (
            <div className="mt-3 text-lg font-bold text-purple-700">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ColorMatchingGame;
