import { useState, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const questionBank = {
  easy: [
    {
      question: "Which one is a bird?",
      imageOptions: [
        { src: "/assets/science/animals/cat.png", label: "Cat" },
        { src: "/assets/science/animals/eagle.png", label: "Eagle" },
        { src: "/assets/science/animals/fish.png", label: "Fish" },
      ],
      correctAnswer: "Eagle",
      hint: "Birds have wings and can usually fly.",
    },
    {
      question: "Which one is a mammal?",
      imageOptions: [
        { src: "/assets/science/animals/dog.png", label: "Dog" },
        { src: "/assets/science/animals/snake.png", label: "Snake" },
        { src: "/assets/science/animals/parrot.png", label: "Parrot" },
      ],
      correctAnswer: "Dog",
      hint: "Mammals have fur and drink milk when young.",
    },
    {
      question: "Which one is a fish?",
      imageOptions: [
        { src: "/assets/science/animals/shark.png", label: "Shark" },
        { src: "/assets/science/animals/duck.png", label: "Duck" },
        { src: "/assets/science/animals/dog.png", label: "Dog" },
      ],
      correctAnswer: "Shark",
      hint: "Fish live and breathe in water.",
    },
    {
      question: "Which one is a reptile?",
      imageOptions: [
        { src: "/assets/science/animals/frog.png", label: "Frog" },
        { src: "/assets/science/animals/snake.png", label: "Snake" },
        { src: "/assets/science/animals/rabbit.png", label: "Rabbit" },
      ],
      correctAnswer: "Snake",
      hint: "Reptiles have scales and often slither or crawl.",
    },
    {
      question: "Which one is an insect?",
      imageOptions: [
        { src: "/assets/science/animals/bee.png", label: "Bee" },
        { src: "/assets/science/animals/spider.png", label: "Spider" },
        { src: "/assets/science/animals/cow.png", label: "Cow" },
      ],
      correctAnswer: "Bee",
      hint: "Insects have six legs and often fly.",
    },
  ],
  medium: [
    {
      question: "Which one is a carnivore?",
      imageOptions: [
        { src: "/assets/science/animals/lion.png", label: "Lion" },
        { src: "/assets/science/animals/cow.png", label: "Cow" },
        { src: "/assets/science/animals/pig.png", label: "Pig" },
      ],
      correctAnswer: "Lion",
      hint: "Carnivores eat other animals.",
    },
    {
      question: "Which one is an omnivore?",
      imageOptions: [
        { src: "/assets/science/animals/human.png", label: "Human" },
        { src: "/assets/science/animals/tiger.png", label: "Tiger" },
        { src: "/assets/science/animals/sheep.png", label: "Sheep" },
      ],
      correctAnswer: "Human",
      hint: "Omnivores eat both plants and animals.",
    },
    {
      question: "Which one is a herbivore?",
      imageOptions: [
        { src: "/assets/science/animals/horse.png", label: "Horse" },
        { src: "/assets/science/animals/wolf.png", label: "Wolf" },
        { src: "/assets/science/animals/fox.png", label: "Fox" },
      ],
      correctAnswer: "Horse",
      hint: "Herbivores only eat plants.",
    },
    {
      question: "Which one eats both plants and animals?",
      imageOptions: [
        { src: "/assets/science/animals/pig.png", label: "Pig" },
        { src: "/assets/science/animals/lamb.png", label: "Lamb" },
        { src: "/assets/science/animals/lion.png", label: "Lion" },
      ],
      correctAnswer: "Pig",
      hint: "Pigs eat both plants and small animals.",
    },
    {
      question: "Which one only eats plants?",
      imageOptions: [
        { src: "/assets/science/animals/cow.png", label: "Cow" },
        { src: "/assets/science/animals/tiger.png", label: "Tiger" },
        { src: "/assets/science/animals/dog.png", label: "Dog" },
      ],
      correctAnswer: "Cow",
      hint: "Cows graze on grass all day.",
    },
  ],
  hard: [
    {
      question: "Which part helps us hear?",
      imageOptions: [
        { src: "/assets/science/animals/eye.png", label: "Eye" },
        { src: "/assets/science/animals/ear.png", label: "Ear" },
        { src: "/assets/science/animals/nose.png", label: "Nose" },
      ],
      correctAnswer: "Ear",
      hint: "We use ears to listen to sounds.",
    },
    {
      question: "Which part helps us smell?",
      imageOptions: [
        { src: "/assets/science/animals/nose.png", label: "Nose" },
        { src: "/assets/science/animals/mouth.png", label: "Mouth" },
        { src: "/assets/science/animals/hand.png", label: "Hand" },
      ],
      correctAnswer: "Nose",
      hint: "We sniff with our noses.",
    },
    {
      question: "Which part helps us walk?",
      imageOptions: [
        { src: "/assets/science/animals/leg.png", label: "Legs" },
        { src: "/assets/science/animals/eye.png", label: "Eye" },
        { src: "/assets/science/animals/arms.png", label: "Arms" },
      ],
      correctAnswer: "Legs",
      hint: "Legs carry us around.",
    },
    {
      question: "Which part helps us see?",
      imageOptions: [
        { src: "/assets/science/animals/ear.png", label: "Ear" },
        { src: "/assets/science/animals/eye.png", label: "Eye" },
        { src: "/assets/science/animals/foot.png", label: "Foot" },
      ],
      correctAnswer: "Eye",
      hint: "We look with our eyes.",
    },
    {
      question: "Which part helps us taste?",
      imageOptions: [
        { src: "/assets/science/animals/tongue.png", label: "Tongue" },
        { src: "/assets/science/animals/hand.png", label: "Hand" },
        { src: "/assets/science/animals/leg.png", label: "Leg" },
      ],
      correctAnswer: "Tongue",
      hint: "We taste food with our tongue.",
    },
  ],
};

const AnimalsGame = ({ onExit, coinCount, setCoinCount }) => {
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const [levelCompleted, setLevelCompleted] = useState(false);
  const [coinsEarned, setCoinsEarned] = useState(0);

  const correctSound = new Howl({ src: ["/assets/audio/correct.mp3"] });
  const wrongSound = new Howl({ src: ["/assets/audio/wrong.mp3"] });
  const coinSound = new Howl({ src: ["/assets/audio/coin.mp3"] });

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

  const startGame = (selectedLevel) => {
    setLevel(selectedLevel);
    setQuestions(questionBank[selectedLevel]);
    setCurrentQ(0);
    setScore(0);
    setFeedback("");
    setGameOver(false);
    setShowHint(false);
    setPreviousQuestions([]);
    setLevelCompleted(false);
    setCoinsEarned(0);
  };

  const handleAnswer = (optionLabel) => {
    const current = questions[currentQ];
    if (optionLabel === current.correctAnswer) {
      setScore((prev) => prev + 1);
      setFeedback("✅ Correct!");
      correctSound.play();
    } else {
      setFeedback(`❌ It's actually ${current.correctAnswer}`);
      wrongSound.play();
    }

    setPreviousQuestions([
      ...previousQuestions,
      {
        question: current.question,
        answer: current.correctAnswer,
      },
    ]);

    setTimeout(() => {
      if (currentQ + 1 < questions.length) {
        setCurrentQ((prev) => prev + 1);
        setFeedback("");
        setShowHint(false);
      } else {
        // Calculate coins earned based on performance
        const coins = Math.floor((score / questions.length) * 10) + 5;
        setCoinsEarned(coins);
        setCoinCount(coinCount + coins);
        coinSound.play();
        setGameOver(true);
        setLevelCompleted(true);
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    }, 1500);
  };

  const restart = () => {
    setLevel(null);
    setScore(0);
    setCurrentQ(0);
    setFeedback("");
    setGameOver(false);
    setPreviousQuestions([]);
    setLevelCompleted(false);
    setCoinsEarned(0);
  };

  const current = questions[currentQ];

  /* ---------- INSTRUCTIONS ---------- */
  if (showInstructions) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center p-2">
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
          <h1 className="text-lg font-bold mb-2 text-black">🐾 Guide</h1>
          <ul className="text-sm text-black space-y-1">
            <li>• Choose Easy, Medium, or Hard.</li>
            <li>• Tap the correct animal picture.</li>
            <li>• Use the Hint button if needed.</li>
            <li>• Your previous questions are listed below.</li>
            <li>• Earn coins for completing levels!</li>
          </ul>
          <button
            onClick={() => setShowInstructions(false)}
            className="mt-3 w-full py-1.5 bg-orange-500 text-white rounded text-xs font-bold"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  /* ---------- LEVEL SELECT ---------- */
  if (!level) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center p-2">
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs text-center">
          {/* Coin display */}
          <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
            <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
            <span className="font-bold text-yellow-600">{coinCount}</span>
          </div>

          <h2 className="text-lg font-bold mb-2 text-black">🐾 Animals</h2>
          <p className="text-sm mb-2 text-black">Pick a level:</p>
          <div className="flex flex-col gap-1.5">
            {["easy", "medium", "hard"].map((l) => (
              <button
                key={l}
                onClick={() => startGame(l)}
                className="capitalize px-2 py-1.5 text-xs font-bold rounded text-white bg-orange-500"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ---------- GAME ---------- */
  if (gameOver) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex items-center justify-center p-2">
        {showConfetti && (
          <Confetti
            width={windowSize.width}
            height={windowSize.height}
            recycle={false}
            numberOfPieces={500}
          />
        )}
        <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs text-center">
          <h1 className="text-lg font-bold mb-2 text-black">🎉 Done!</h1>
          <p className="text-sm mb-2 text-black">
            {score}/{questions.length} correct
          </p>
          {levelCompleted && (
            <div className="mb-3">
              <p className="text-sm text-black">You earned:</p>
              <div className="flex items-center justify-center">
                <img
                  src="/assets/coin.png"
                  alt="Coins"
                  className="w-5 h-5 mr-1"
                />
                <span className="text-sm font-bold">{coinsEarned} coins</span>
              </div>
            </div>
          )}
          <button
            onClick={restart}
            className="w-full py-1.5 bg-orange-500 text-white rounded text-xs font-bold"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-yellow-100 to-orange-200 flex flex-col items-center justify-center p-2">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={100}
        />
      )}
      <img
        src="/assets/back.png"
        alt="Back"
        onClick={onExit}
        className="absolute top-4 left-4 w-14 cursor-pointer hover:scale-110 transition"
      />
      {/* Coin display */}
      <div className="absolute top-4 right-20 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      <img
        src="/assets/info.png"
        alt="info"
        onClick={() => setShowInstructions(true)}
        className="absolute top-2 right-2 w-14 cursor-pointer hover:scale-110 transition"
      />

      <div className="bg-white p-3 rounded-lg shadow-lg w-full max-w-xs">
        {/* Progress */}
        <div className="flex justify-between text-xs mb-1 text-black">
          <span>
            Q {currentQ + 1}/{questions.length}
          </span>
          <span>Score: {score}</span>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-1.5 mb-2">
          <div
            className="bg-orange-500 h-1.5 rounded-full"
            style={{
              width: `${((currentQ + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        {/* Question */}
        <p className="text-sm font-bold text-center mb-2 text-black">
          {current.question}
        </p>

        {/* Options */}
        <div className="grid grid-cols-2 gap-2">
          {current.imageOptions.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt.label)}
              className="flex flex-col items-center bg-orange-100 p-1 rounded shadow"
            >
              <img
                src={opt.src}
                alt={opt.label}
                className="w-12 h-12 object-contain"
              />
              <span className="text-xs font-semibold text-black">
                {opt.label}
              </span>
            </button>
          ))}
        </div>

        {/* Hint */}
        <div className="flex justify-end mt-2">
          <button
            onClick={() => setShowHint(!showHint)}
            className="text-xs px-2 py-1 bg-yellow-400 rounded text-black"
          >
            {showHint ? "Hide" : "Hint"}
          </button>
        </div>
        {showHint && (
          <p className="text-xs bg-yellow-50 p-1 rounded mt-1 text-black">
            {current.hint}
          </p>
        )}

        {/* Feedback */}
        {feedback && (
          <p
            className={`text-xs font-bold text-center mt-1 ${
              feedback.includes("Correct") ? "text-green-600" : "text-red-600"
            }`}
          >
            {feedback}
          </p>
        )}

        {/* Previous Questions */}
        {previousQuestions.length > 0 && (
          <div className="mt-2 border-t pt-1">
            <h4 className="text-xs font-bold mb-0.5 text-black">Previous:</h4>
            <ul className="text-xs space-y-0.5">
              {previousQuestions.map((q, i) => (
                <li key={i} className="flex justify-between text-black">
                  <span className="truncate flex-1">{q.question}</span>
                  <span className="font-bold">= {q.answer}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnimalsGame;
