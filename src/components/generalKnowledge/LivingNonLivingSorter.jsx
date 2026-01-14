import { useState } from "react";
import Confetti from "react-confetti";

const allItems = [
  {
    id: 1,
    name: "Bird",
    type: "living",
    image: "/assets/generalKnowledge/living-vs-nonliving/bird.png",
  },
  {
    id: 2,
    name: "Car",
    type: "nonliving",
    image: "/assets/generalKnowledge/living-vs-nonliving/car.png",
  },
  {
    id: 3,
    name: "Flower",
    type: "living",
    image: "/assets/generalKnowledge/living-vs-nonliving/flower.png",
  },
  {
    id: 4,
    name: "Book",
    type: "nonliving",
    image: "/assets/generalKnowledge/living-vs-nonliving/book.png",
  },
  {
    id: 5,
    name: "Dog",
    type: "living",
    image: "/assets/generalKnowledge/living-vs-nonliving/dog.png",
  },
  {
    id: 6,
    name: "Ball",
    type: "nonliving",
    image: "/assets/generalKnowledge/living-vs-nonliving/ball.png",
  },
  {
    id: 7,
    name: "Bottle",
    type: "nonliving",
    image: "/assets/generalKnowledge/living-vs-nonliving/bottle.png",
  },
  {
    id: 8,
    name: "Cat",
    type: "living",
    image: "/assets/generalKnowledge/living-vs-nonliving/cat.png",
  },
];

const LivingNonLivingSorter = ({ onExit, coinCount, setCoinCount }) => {
  const [livingItems, setLivingItems] = useState([]);
  const [nonLivingItems, setNonLivingItems] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [history, setHistory] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [rewardEarned, setRewardEarned] = useState(0);

  const remainingItems = allItems.filter(
    (it) =>
      !livingItems.some((i) => i.id === it.id) &&
      !nonLivingItems.some((i) => i.id === it.id)
  );

  const currentIndex = allItems.length - remainingItems.length + 1;
  const progressPercentage = ((currentIndex - 1) / allItems.length) * 100;
  const isDone = remainingItems.length === 0;

  /* ---------- drag & drop logic ---------- */
  const handleDrop = (e, category) => {
    e.preventDefault();
    const item = JSON.parse(e.dataTransfer.getData("item"));
    const ok = item.type === category;

    if (ok) {
      setFeedback(`✅ Correct! ${item.name} is ${category}.`);
      if (category === "living") setLivingItems((p) => [...p, item]);
      else setNonLivingItems((p) => [...p, item]);
      setHistory((h) => [...h, { ...item, category }]);

      // Check if completed and award coins
      if (remainingItems.length === 1) {
        const reward = 15; // Base reward for completing the activity
        setRewardEarned(reward);
        setCoinCount((prev) => prev + reward);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } else {
      setFeedback(`❌ Oops! ${item.name} is not ${category}.`);
    }
  };

  const handleDragStart = (e, item) =>
    e.dataTransfer.setData("item", JSON.stringify(item));

  /* ---------- Previous ---------- */
  const goBack = () => {
    if (history.length === 0) return;
    const last = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFeedback("");
    if (last.category === "living")
      setLivingItems((p) => p.filter((i) => i.id !== last.id));
    else setNonLivingItems((p) => p.filter((i) => i.id !== last.id));
  };

  /* ---------- Hint ---------- */
  const showHint = () => {
    if (!remainingItems.length) return;
    const next = remainingItems[0];
    setFeedback(`💡 Hint: ${next.name} is ${next.type}`);
  };

  /* ---------- Reset Game ---------- */
  const resetGame = () => {
    setLivingItems([]);
    setNonLivingItems([]);
    setHistory([]);
    setFeedback("");
    setRewardEarned(0);
  };

  /* ---------- render ---------- */
  return (
    <div className="fixed inset-0 bg-green-100 flex flex-col items-center justify-center p-2">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}

      {/* Back and Coin Display */}
      <div className="absolute top-2 left-2 right-2 flex justify-between items-center z-20">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-10 cursor-pointer hover:scale-105"
        />
        {/* Coin display */}
        <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
          <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
          <span className="font-bold text-yellow-600">{coinCount}</span>
        </div>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-green-900 mb-1 mt-12">
        🌱 Living vs Non-Living
      </h1>

      {/* Step-by-step guide */}
      <div className="bg-white rounded-md px-3 py-1 mb-2 text-s text-black max-w-sm">
        <b>Step-by-step:</b> 1️⃣ Look at the picture. 2️⃣ Ask: "Does it grow, eat
        or breathe?" 3️⃣ Drag it into the correct box. Use ⬅ Previous if you need
        to fix a mistake. Press Hint at any time for help.
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-md bg-gray-200 rounded-full h-2.5 mb-2">
        <div
          className="bg-green-500 h-2.5 rounded-full"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 mb-2">
        <button
          onClick={goBack}
          disabled={history.length === 0}
          className="bg-blue-500 text-white text-xs px-2 py-1 rounded disabled:opacity-50"
        >
          ⬅ Previous
        </button>
        <span className="bg-white rounded-full px-3 py-1 text-sm text-black">
          Item {currentIndex} of {allItems.length}
        </span>
        <button
          onClick={showHint}
          disabled={isDone}
          className="bg-yellow-300 text-black text-xs px-2 py-1 rounded"
        >
          Hint
        </button>
      </div>

      {/* Drop zones */}
      <div className="flex flex-col md:flex-row gap-4 max-w-3xl w-full mb-3">
        {/* Living */}
        <div
          onDrop={(e) => handleDrop(e, "living")}
          onDragOver={(e) => e.preventDefault()}
          className="bg-white rounded-xl border-2 border-green-400 border-dashed flex-1 min-h-[180px] p-3 flex flex-col items-center"
        >
          <h2 className="text-lg font-bold text-black mb-2">Living</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {livingItems.map((it) => (
              <img
                key={it.id}
                src={it.image}
                alt={it.name}
                className="h-12 w-12 object-contain rounded"
              />
            ))}
          </div>
        </div>

        {/* Non-Living */}
        <div
          onDrop={(e) => handleDrop(e, "nonliving")}
          onDragOver={(e) => e.preventDefault()}
          className="bg-white rounded-xl border-2 border-red-400 border-dashed flex-1 min-h-[180px] p-3 flex flex-col items-center"
        >
          <h2 className="text-lg font-bold text-black mb-2">Non-Living</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {nonLivingItems.map((it) => (
              <img
                key={it.id}
                src={it.image}
                alt={it.name}
                className="h-12 w-12 object-contain rounded"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Draggable items */}
      {!isDone && (
        <>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
            {remainingItems.map((it) => (
              <div
                key={it.id}
                draggable
                onDragStart={(e) => handleDragStart(e, it)}
                className="bg-white rounded-lg shadow-sm p-2 cursor-grab flex flex-col items-center text-black"
              >
                <img
                  src={it.image}
                  alt={it.name}
                  className="h-12 w-12 object-contain rounded"
                />
                <p className="text-xs mt-1">{it.name}</p>
              </div>
            ))}
          </div>

          {/* Feedback */}
          <div className="min-h-[24px] mt-2 text-sm font-semibold">
            {feedback && (
              <p
                className={
                  feedback.startsWith("✅") || feedback.startsWith("💡")
                    ? "text-green-800"
                    : "text-red-800"
                }
                aria-live="polite"
              >
                {feedback}
              </p>
            )}
          </div>
        </>
      )}

      {/* Completion */}
      {isDone && (
        <div className="bg-white rounded-xl p-4 max-w-xs w-full text-black text-center">
          <h2 className="text-xl font-bold mb-2">🎉 All done!</h2>

          {rewardEarned > 0 && (
            <div className="bg-yellow-100 p-2 rounded-lg mb-3">
              <p className="font-bold">Reward Earned!</p>
              <div className="flex items-center justify-center">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-6 h-6 mr-1"
                />
                <span className="font-bold">+{rewardEarned}</span>
              </div>
              <p className="text-xs">Total coins: {coinCount}</p>
            </div>
          )}

          <button
            onClick={resetGame}
            className="bg-green-600 text-white text-sm px-4 py-1 rounded"
          >
            Play Again
          </button>
        </div>
      )}
    </div>
  );
};

export default LivingNonLivingSorter;
