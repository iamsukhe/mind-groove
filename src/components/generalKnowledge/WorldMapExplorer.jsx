import { useState, useRef, useEffect } from "react";
import { Howl } from "howler";
import Confetti from "react-confetti";

const WorldMapExplorer = ({ onExit, coinCount, setCoinCount }) => {
  const [mode, setMode] = useState("explore");
  const [currentContinent, setCurrentContinent] = useState(null);
  const [quizQuestion, setQuizQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [askedQuestions, setAskedQuestions] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [completedContinents, setCompletedContinents] = useState([]);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const clickSound = useRef(new Howl({ src: ["/sounds/click.mp3"] })).current;
  const correctSound = useRef(
    new Howl({ src: ["/sounds/success.mp3"] })
  ).current;
  const wrongSound = useRef(new Howl({ src: ["/sounds/wrong.mp3"] })).current;
  const coinSound = useRef(new Howl({ src: ["/sounds/coin.mp3"] })).current;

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

  const continents = [
    {
      id: 1,
      name: "Africa",
      image: "/assets/generalKnowledge/geography/africa.png",
      fact: "Home to the world's largest hot desert (Sahara) and longest river (Nile)!",
      countries: 54,
      animals: ["Lion", "Elephant", "Giraffe"],
      landmarks: ["Pyramids of Giza", "Victoria Falls", "Mount Kilimanjaro"],
    },
    {
      id: 2,
      name: "Asia",
      image: "/assets/generalKnowledge/geography/asia.png",
      fact: "Asia is the largest continent and home to over 4 billion people.",
      countries: 49,
      animals: ["Panda", "Tiger", "Komodo Dragon"],
      landmarks: ["Great Wall of China", "Taj Mahal", "Mount Everest"],
    },
    {
      id: 3,
      name: "Europe",
      image: "/assets/generalKnowledge/geography/europe.png",
      fact: "Europe has more than 50 countries and a rich cultural history.",
      countries: 44,
      animals: ["Red Fox", "Brown Bear", "Reindeer"],
      landmarks: ["Eiffel Tower", "Colosseum", "Big Ben"],
    },
    {
      id: 4,
      name: "North America",
      image: "/assets/generalKnowledge/geography/north_america.png",
      fact: "North America includes diverse environments from deserts to rainforests.",
      countries: 23,
      animals: ["Bison", "Bald Eagle", "Grizzly Bear"],
      landmarks: ["Statue of Liberty", "Grand Canyon", "Chichen Itza"],
    },
    {
      id: 5,
      name: "South America",
      image: "/assets/generalKnowledge/geography/south_america.png",
      fact: "South America is home to the Amazon Rainforest and Andes Mountains.",
      countries: 12,
      animals: ["Jaguar", "Llama", "Macaw"],
      landmarks: ["Christ the Redeemer", "Machu Picchu", "Iguazu Falls"],
    },
    {
      id: 6,
      name: "Australia",
      image: "/assets/generalKnowledge/geography/australia.png",
      fact: "Australia is both a country and a continent, known for unique wildlife.",
      countries: 1,
      animals: ["Kangaroo", "Koala", "Emu"],
      landmarks: ["Sydney Opera House", "Great Barrier Reef", "Uluru"],
    },
    {
      id: 7,
      name: "Antarctica",
      image: "/assets/generalKnowledge/geography/antarctica.png",
      fact: "Antarctica is the coldest, driest, and windiest continent.",
      countries: 0,
      animals: ["Penguin", "Seal", "Albatross"],
      landmarks: ["South Pole", "Ice shelves", "Mount Erebus"],
    },
  ];

  const quizQuestions = [
    {
      type: "capital",
      question: "What is the capital of Kenya?",
      options: ["Nairobi", "Cairo", "Lagos", "Addis Ababa"],
      answer: "Nairobi",
      continent: "Africa",
      hint: "The capital of Kenya is Nairobi.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/nigeria.png",
      options: ["Kenya", "South Africa", "Nigeria", "Ghana"],
      answer: "Nigeria",
      continent: "Africa",
      hint: "The flag belongs to Nigeria.",
    },
    {
      type: "capital",
      question: "What is the capital of India?",
      options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
      answer: "New Delhi",
      continent: "Asia",
      hint: "The capital of India is New Delhi.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/japan.png",
      options: ["China", "South Korea", "Japan", "Thailand"],
      answer: "Japan",
      continent: "Asia",
      hint: "The flag belongs to Japan.",
    },
    {
      type: "capital",
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Rome"],
      answer: "Paris",
      continent: "Europe",
      hint: "The capital of France is Paris.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/uk.png",
      options: ["USA", "Canada", "UK", "Ireland"],
      answer: "UK",
      continent: "Europe",
      hint: "The flag belongs to the UK.",
    },
    {
      type: "capital",
      question: "What is the capital of Canada?",
      options: ["Toronto", "Ottawa", "Montreal", "Vancouver"],
      answer: "Ottawa",
      continent: "North America",
      hint: "The capital of Canada is Ottawa.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/mexico.png",
      options: ["Mexico", "Spain", "Portugal", "Brazil"],
      answer: "Mexico",
      continent: "North America",
      hint: "The flag belongs to Mexico.",
    },
    {
      type: "capital",
      question: "What is the capital of Brazil?",
      options: ["Brasilia", "Rio", "Sao Paulo", "Salvador"],
      answer: "Brasilia",
      continent: "South America",
      hint: "The capital of Brazil is Brasilia.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/chile.png",
      options: ["Argentina", "Chile", "Peru", "Uruguay"],
      answer: "Chile",
      continent: "South America",
      hint: "The flag belongs to Chile.",
    },
    {
      type: "capital",
      question: "What is the capital of Australia?",
      options: ["Canberra", "Sydney", "Melbourne", "Brisbane"],
      answer: "Canberra",
      continent: "Australia",
      hint: "The capital of Australia is Canberra.",
    },
    {
      type: "flag",
      question: "Which country does this flag belong to?",
      image: "/assets/generalKnowledge/geography/australia_flag.png",
      options: ["Australia", "New Zealand", "UK", "USA"],
      answer: "Australia",
      continent: "Australia",
      hint: "The flag belongs to Australia.",
    },
  ];

  const handleContinentSelect = (continent) => {
    clickSound.play();
    setCurrentContinent(continent);
    setAskedQuestions([]);
    setScore(0);
    setQuizFinished(false);
  };

  const startQuiz = () => {
    const filtered = quizQuestions.filter(
      (q) => q.continent === currentContinent.name
    );
    if (filtered.length === 0) {
      alert(`No quiz available for ${currentContinent.name}`);
      return;
    }

    const unused = filtered.filter((q) => !askedQuestions.includes(q.question));
    if (unused.length === 0) {
      setQuizFinished(true);
      setMode("quiz");
      return;
    }

    const random = unused[Math.floor(Math.random() * unused.length)];
    setQuizQuestion(random);
    setMode("quiz");
  };

  const handleAnswerSelect = (answer) => {
    clickSound.play();
    const correct = answer === quizQuestion.answer;
    setSelectedAnswer(answer);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      correctSound.play();
      setScore((prev) => prev + 1);
    } else {
      wrongSound.play();
    }

    setTimeout(() => {
      const filtered = quizQuestions.filter(
        (q) => q.continent === currentContinent.name
      );
      const updatedAsked = [...askedQuestions, quizQuestion.question];
      setAskedQuestions(updatedAsked);

      const remaining = filtered.filter(
        (q) => !updatedAsked.includes(q.question)
      );
      if (remaining.length === 0) {
        setQuizFinished(true);
        if (!completedContinents.includes(currentContinent.name)) {
          setCompletedContinents([
            ...completedContinents,
            currentContinent.name,
          ]);
          setCoinCount(coinCount + 10); // Reward 10 coins for completing a continent
          coinSound.play();
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 5000);
        }
      } else {
        const next = remaining[Math.floor(Math.random() * remaining.length)];
        setQuizQuestion(next);
      }

      setShowFeedback(false);
      setSelectedAnswer(null);
    }, 2000);
  };

  const returnToExplore = () => {
    setMode("explore");
    setCurrentContinent(null);
    setQuizQuestion(null);
    setAskedQuestions([]);
    setScore(0);
    setQuizFinished(false);
  };

  const getCompletionPercentage = () => {
    if (continents.length === 0) return 0;
    return Math.round(
      (completedContinents.length / (continents.length - 1)) * 100
    ); // -1 for Antarctica which has no quiz
  };

  return (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-green-300 p-6 relative">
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

      <div className="absolute top-4 left-4 flex items-center space-x-2">
        <img
          src="/assets/back.png"
          alt="Back"
          onClick={onExit}
          className="w-16 cursor-pointer hover:scale-105 transition-transform"
        />
      </div>

      {showInstructions && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10">
          <div className="bg-white p-6 rounded-xl shadow-xl max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-green-700 mb-4">
              How to Play
            </h2>
            <div className="text-black text-left space-y-3 mb-6">
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  1
                </span>
                Click on a continent to learn about it.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  2
                </span>
                Explore facts about the continent.
              </p>
              <p className="flex items-start">
                <span className="bg-green-100 text-green-800 rounded-full w-6 h-6 flex items-center justify-center mr-2 flex-shrink-0">
                  3
                </span>
                Take a quiz to test your knowledge.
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
                Complete all quizzes to finish the game and earn coins!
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

      <div className="w-full max-w-4xl mb-4 bg-white rounded-full h-4 shadow-inner">
        <div
          className="bg-green-500 h-full rounded-full transition-all duration-500"
          style={{ width: `${getCompletionPercentage()}%` }}
        ></div>
      </div>
      <div className="text-sm text-blue-800 mb-2">
        Progress: {completedContinents.length}/{continents.length - 1}{" "}
        continents completed
      </div>

      <h1 className="text-4xl font-extrabold text-blue-900 mb-2 drop-shadow-lg">
        🌍 World Map Explorer
      </h1>
      <p className="text-center text-blue-800 mb-6 max-w-xl text-lg">
        {mode === "explore"
          ? "Click on a continent to learn about it!"
          : quizFinished
          ? "Quiz Completed!"
          : "Test your geography knowledge!"}
      </p>

      {mode === "quiz" && (
        <div className="flex items-center space-x-4 mb-4">
          <div className="bg-white rounded-full px-6 py-2 shadow-md">
            <span className="font-bold text-blue-800">Score: </span>
            <span className="font-extrabold text-green-600">{score}</span>
          </div>
          {quizFinished && (
            <div className="bg-yellow-100 rounded-full px-4 py-2 flex items-center">
              <span className="font-bold text-yellow-800 mr-1">+10 coins</span>
              <img src="/assets/coin.png" alt="Coins" className="w-5 h-5" />
            </div>
          )}
        </div>
      )}

      {mode === "explore" ? (
        currentContinent ? (
          <div className="bg-white rounded-3xl p-8 max-w-4xl w-full shadow-xl animate-pop-in">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <img
                  src={currentContinent.image}
                  alt={currentContinent.name}
                  className="w-full h-auto rounded-2xl border-4 border-blue-200"
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-blue-800 mb-4">
                  {currentContinent.name}
                  {completedContinents.includes(currentContinent.name) && (
                    <span className="ml-2 bg-green-100 text-green-800 text-sm px-2 py-1 rounded-full">
                      Completed!
                    </span>
                  )}
                </h2>
                <p className="text-lg mb-4 text-black">
                  {currentContinent.fact}
                </p>
                <div className="bg-blue-50 rounded-xl p-4 mb-4 text-black">
                  <h3 className="font-semibold text-blue-700">Quick Facts:</h3>
                  <ul className="list-disc pl-5">
                    <li>Number of countries: {currentContinent.countries}</li>
                    <li>
                      Famous animals: {currentContinent.animals.join(", ")}
                    </li>
                    <li>
                      Famous landmarks: {currentContinent.landmarks.join(", ")}
                    </li>
                  </ul>
                </div>

                {currentContinent.name === "Antarctica" ? (
                  <button
                    disabled
                    className="bg-gray-400 text-white px-6 py-3 rounded-xl text-lg shadow-md cursor-not-allowed"
                  >
                    No Quiz Available
                  </button>
                ) : (
                  <button
                    onClick={startQuiz}
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-xl text-lg shadow-md transition transform hover:scale-105 mt-4"
                  >
                    Take a Quiz About {currentContinent.name}!
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => setCurrentContinent(null)}
              className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition"
            >
              ← Back to World Map
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl w-full">
            {continents.map((continent) => (
              <button
                key={continent.id}
                onClick={() => handleContinentSelect(continent)}
                className={`bg-white rounded-2xl p-4 border-4 hover:scale-105 transition-transform cursor-pointer flex flex-col items-center shadow-lg ${
                  completedContinents.includes(continent.name)
                    ? "border-green-400"
                    : "border-blue-200 hover:border-blue-400"
                }`}
              >
                <img
                  src={continent.image}
                  alt={continent.name}
                  className="h-32 w-32 object-contain mb-2"
                />
                <h3 className="text-xl font-bold text-blue-800">
                  {continent.name}
                  {completedContinents.includes(continent.name) && (
                    <span className="ml-1 text-green-600">✓</span>
                  )}
                </h3>
              </button>
            ))}
          </div>
        )
      ) : quizFinished ? (
        <div className="bg-white rounded-3xl p-8 max-w-xl w-full shadow-xl text-center animate-pop-in">
          <h2 className="text-3xl font-bold text-blue-800 mb-4">
            🎉 Quiz Completed!
          </h2>
          <p className="text-xl text-black mb-2">
            Your final score:{" "}
            <span className="text-green-600 font-bold">{score}</span>
          </p>
          <div className="flex items-center justify-center mb-6">
            <p className="text-xl text-black mr-2">You earned:</p>
            <div className="bg-yellow-100 rounded-full px-4 py-1 flex items-center">
              <span className="font-bold text-yellow-800 mr-1">10 coins</span>
              <img src="/assets/coin.png" alt="Coins" className="w-5 h-5" />
            </div>
          </div>
          <button
            onClick={returnToExplore}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg text-lg shadow-md transition transform hover:scale-105"
          >
            ← Back to Exploration
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-xl animate-pop-in">
          <h2 className="text-2xl font-bold text-blue-800 mb-6 text-center">
            {quizQuestion.question}
          </h2>

          {quizQuestion.image && (
            <img
              src={quizQuestion.image}
              alt="Quiz visual"
              className="w-32 h-32 mx-auto mb6 object-contain"
            />
          )}

          <div className="flex justify-center mb-4">
            <button
              onClick={() => setShowHint(true)}
              className="bg-yellow-400 hover:bg-yellow-500 text-white px-4 py-2 rounded-lg font-semibold"
            >
              Show Hint
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quizQuestion.options.map((option, index) => {
              let buttonClass = "bg-blue-100 hover:bg-blue-200 text-blue-800";
              if (showFeedback) {
                if (option === quizQuestion.answer) {
                  buttonClass = "bg-green-500 text-white";
                } else if (option === selectedAnswer && !isCorrect) {
                  buttonClass = "bg-red-500 text-white";
                }
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(option)}
                  disabled={showFeedback}
                  className={`p-4 rounded-xl font-semibold text-lg transition ${buttonClass}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {showFeedback && (
            <div
              className={`mt-6 p-4 rounded-xl text-center font-semibold ${
                isCorrect
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {isCorrect ? "✅ Correct!" : "❌ Incorrect!"}
              {!isCorrect && (
                <p className="mt-2">
                  The correct answer is: {quizQuestion.answer}
                </p>
              )}
            </div>
          )}

          <div className="flex justify-between mt-6">
            <button
              onClick={() => {
                if (askedQuestions.length > 1) {
                  const previousQuestion =
                    askedQuestions[askedQuestions.length - 2];
                  const previousQuiz = quizQuestions.find(
                    (q) => q.question === previousQuestion
                  );
                  setQuizQuestion(previousQuiz);
                }
              }}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition"
              disabled={askedQuestions.length <= 1}
            >
              Previous Question
            </button>
            <button
              onClick={returnToExplore}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition"
            >
              ← Back to Exploration
            </button>
          </div>

          {showHint && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-xl p-4 mt-4 text-center">
              <p className="text-yellow-800 font-semibold">
                Hint: {quizQuestion.hint}
              </p>
              <button
                onClick={() => setShowHint(false)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold px-4 py-2 rounded-lg text-sm shadow-md transition"
              >
                Hide Hint
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WorldMapExplorer;
