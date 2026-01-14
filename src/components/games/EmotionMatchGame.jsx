import { useEffect, useState } from "react";

const emotionImages = [
  { emotion: "Happy", image: "/assets/emotions/happy.jpg" },
  { emotion: "Sad", image: "/assets/emotions/sad.jpg" },
  { emotion: "Angry", image: "/assets/emotions/angry.jpg" },
  { emotion: "Scared", image: "/assets/emotions/scared.jpg" },
  { emotion: "Nervous", image: "/assets/emotions/nervous.jpg" },
];

const EmotionMatchGame = ({ onExit }) => {
  const [shuffled, setShuffled] = useState([]);
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Shuffle emotion images
    const shuffledImages = [...emotionImages].sort(() => Math.random() - 0.5);
    setShuffled(shuffledImages);
  }, []);

  const handleGuess = (guess) => {
    const correctEmotion = shuffled[current].emotion;
    const isCorrect = guess === correctEmotion;
    setFeedback(isCorrect ? "Correct!" : "Try Again");
    if (isCorrect) {
      setScore(score + 1);
      setTimeout(() => {
        setFeedback(null);
        setCurrent((prev) => prev + 1);
      }, 1000);
    } else {
      setTimeout(() => setFeedback(null), 1000);
    }
  };

  if (current >= shuffled.length) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 p-6 text-center">
        <h1 className="text-5xl font-extrabold text-green-300 mb-6 drop-shadow-lg">
          🎉 Well Done!
        </h1>
        <p className="text-2xl text-white mb-8">
          Your score: {score} / {shuffled.length}
        </p>
        <button
          onClick={onExit}
          className="px-8 py-4 bg-blue-600 text-white rounded-2xl shadow-lg hover:bg-blue-700 transition"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  const currentImage = shuffled[current];

  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 to-purple-800 p-6">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-[90vw] max-w-lg flex flex-col items-center relative">
        <h1 className="text-4xl font-extrabold mb-6 text-gray-900 drop-shadow-sm">
          Emotion Match Game
        </h1>

        <p className="text-lg text-gray-700 mb-4 font-semibold">
          Score: {score}
        </p>

        <div className="w-72 h-72 rounded-xl overflow-hidden shadow-lg mb-6">
          <img
            src={currentImage.image}
            alt="Emotion"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-2 gap-6 w-full mb-6">
          {emotionImages.map((e) => (
            <button
              key={e.emotion}
              onClick={() => handleGuess(e.emotion)}
              className="py-3 bg-yellow-400 text-gray-900 font-semibold rounded-xl shadow hover:bg-yellow-500 transition"
            >
              {e.emotion}
            </button>
          ))}
        </div>

        {feedback && (
          <div
            className={`text-2xl font-bold ${
              feedback === "Correct!" ? "text-green-600" : "text-red-600"
            } mb-4`}
          >
            {feedback}
          </div>
        )}

        <button
          onClick={onExit}
          className="absolute bottom-6 right-6 bg-red-600 text-white px-5 py-3 rounded-2xl shadow-lg hover:bg-red-700 transition"
        >
          Exit
        </button>
      </div>
    </div>
  );
};

export default EmotionMatchGame;
