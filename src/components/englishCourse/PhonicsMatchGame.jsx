import { useState, useEffect, useCallback, useRef } from "react";
import { Howl } from "howler";

const allPairs = [
  { letter: "A", image: "apple", word: "Apple" },
  { letter: "B", image: "banana", word: "Banana" },
  { letter: "C", image: "car", word: "Car" },
  { letter: "D", image: "dog", word: "Dog" },
  { letter: "E", image: "elephant", word: "Elephant" },
  { letter: "F", image: "fish", word: "Fish" },
  { letter: "G", image: "grapes", word: "Grapes" },
  { letter: "H", image: "hat", word: "Hat" },
  { letter: "I", image: "icecream", word: "Ice Cream" },
  { letter: "J", image: "jug", word: "Jug" },
  { letter: "K", image: "kite", word: "Kite" },
  { letter: "L", image: "lion", word: "Lion" },
  { letter: "M", image: "monkey", word: "Monkey" },
  { letter: "N", image: "notebook", word: "Notebook" },
  { letter: "O", image: "orange", word: "Orange" },
  { letter: "P", image: "parrot", word: "Parrot" },
  { letter: "Q", image: "queen", word: "Queen" },
  { letter: "R", image: "rabbit", word: "Rabbit" },
  { letter: "S", image: "sun", word: "Sun" },
  { letter: "T", image: "tiger", word: "Tiger" },
  { letter: "U", image: "umbrella", word: "Umbrella" },
  { letter: "V", image: "violin", word: "Violin" },
  { letter: "W", image: "whale", word: "Whale" },
  { letter: "X", image: "xylophone", word: "Xylophone" },
  { letter: "Y", image: "yoyo", word: "Yoyo" },
  { letter: "Z", image: "zebra", word: "Zebra" },
];

const cvcWords = [
  "cat",
  "bat",
  "rat",
  "mat",
  "hat",
  "fat",
  "pat",
  "sat",
  "dog",
  "log",
  "hog",
  "jog",
  "fog",
  "bog",
  "pen",
  "hen",
  "men",
  "den",
  "ten",
  "ben",
  "sun",
  "fun",
  "run",
  "bun",
  "gun",
  "nun",
  "bed",
  "red",
  "fed",
  "wed",
  "led",
  "med",
  "pig",
  "big",
  "dig",
  "fig",
  "wig",
  "rig",
  "pot",
  "cot",
  "dot",
  "hot",
  "lot",
  "not",
  "cup",
  "pup",
  "sup",
  "tup",
  "yup",
];

const shuffle = (array) => array.slice().sort(() => Math.random() - 0.5);

export default function PhonicsMatchGame({ onExit, coinCount, setCoinCount }) {
  const [difficulty, setDifficulty] = useState(null);
  const [clickSound, setClickSound] = useState(null);
  const [successSound, setSuccessSound] = useState(null);
  const [wrongSound, setWrongSound] = useState(null);
  const [showCoinReward, setShowCoinReward] = useState(false);
  const [rewardAmount, setRewardAmount] = useState(0);

  // Easy level state
  const [draggedLetter, setDraggedLetter] = useState(null);
  const [matched, setMatched] = useState({});
  const [roundPairs, setRoundPairs] = useState([]);
  const [roundMatched, setRoundMatched] = useState({});
  const [shuffledImages, setShuffledImages] = useState([]);
  const [shuffledLetters, setShuffledLetters] = useState([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [completed, setCompleted] = useState(false);

  // Medium level state
  const [orderedLetters, setOrderedLetters] = useState([]);
  const [currentOrder, setCurrentOrder] = useState([]);
  const [shuffledSourceLetters, setShuffledSourceLetters] = useState([]);
  const [showTryAgain, setShowTryAgain] = useState(false);
  const [mediumCompleted, setMediumCompleted] = useState(false);
  const [mediumRoundsCompleted, setMediumRoundsCompleted] = useState(0);

  // Hard level state
  const [cvcInput, setCvcInput] = useState("");
  const [currentCVCWord, setCurrentCVCWord] = useState("");
  const [missingLetterIndex, setMissingLetterIndex] = useState(-1);
  const [letterOptions, setLetterOptions] = useState([]);
  const [hardCompleted, setHardCompleted] = useState(false);
  const [hardRoundsCompleted, setHardRoundsCompleted] = useState(0);

  // ===== Drag state (shared: easy + medium) =====
  const [dragActive, setDragActive] = useState(false);
  const [dragPoint, setDragPoint] = useState({ x: 0, y: 0 });
  const dragLetterRef = useRef(null); // which letter char is being dragged (e.g., "A")
  const dragOriginRef = useRef(null); // "easy-pool", "medium-pool", "medium-slot-idx"
  const containerRef = useRef(null);

  // Load sounds
  useEffect(() => {
    const click = new Howl({ src: ["/assets/audio/click.mp3"], volume: 0.4 });
    const success = new Howl({
      src: ["/assets/audio/success.mp3"],
      volume: 0.6,
    });
    const wrong = new Howl({ src: ["/assets/audio/wrong.mp3"], volume: 0.6 });

    setClickSound(click);
    setSuccessSound(success);
    setWrongSound(wrong);

    return () => {
      click.unload();
      success.unload();
      wrong.unload();
    };
  }, []);

  // Easy level: Phonics matching game
  const generateEasyRound = useCallback(() => {
    const startIdx = currentLine * 4;
    const endIdx = Math.min(startIdx + 4, allPairs.length);
    const currentLineLetters = allPairs.slice(startIdx, endIdx);

    setRoundPairs(currentLineLetters);
    setRoundMatched({});
    setShuffledLetters(shuffle(currentLineLetters));
    setShuffledImages(shuffle(currentLineLetters));
    setShowSuccess(false);
  }, [currentLine]);

  // Medium level: Alphabet ordering game
  const generateMediumRound = useCallback(() => {
    const randomStart = Math.floor(Math.random() * 20);
    const subset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".slice(
      randomStart,
      randomStart + 5
    );
    const letters = subset.split("");
    const shuffled = shuffle([...letters]);

    setOrderedLetters([...letters]);
    setShuffledSourceLetters(shuffled);
    setCurrentOrder([]);
    setShowTryAgain(false);
    setShowSuccess(false);
  }, []);

  // Hard level: CVC word completion game
  const generateHardRound = useCallback(() => {
    const word = shuffle(cvcWords)[0];
    setCurrentCVCWord(word);

    const hidePosition = Math.floor(Math.random() * 3);
    setMissingLetterIndex(hidePosition);
    setCvcInput("");

    const correctLetter = word[hidePosition].toUpperCase();
    const options = new Set([correctLetter]);

    while (options.size < 6) {
      const randomLetter = String.fromCharCode(
        65 + Math.floor(Math.random() * 26)
      );
      options.add(randomLetter);
    }

    setLetterOptions(shuffle(Array.from(options)));
    setShowSuccess(false);
  }, []);

  // Initialize the current game
  useEffect(() => {
    if (difficulty === "easy") generateEasyRound();
    if (difficulty === "medium") generateMediumRound();
    if (difficulty === "hard") generateHardRound();
  }, [difficulty, generateEasyRound, generateMediumRound, generateHardRound]);

  // Award coins function
  const awardCoins = (amount) => {
    setRewardAmount(amount);
    setCoinCount(coinCount + amount);
    setShowCoinReward(true);
    setTimeout(() => setShowCoinReward(false), 2000);
  };

  // =========================
  // Pointer Drag/Drop Handlers
  // =========================

  // Start dragging a letter (from pool or from medium slot)
  const startDrag = (letter, origin, evt) => {
    evt.preventDefault();
    evt.stopPropagation();
    clickSound?.play();

    setDraggedLetter(letter);
    dragLetterRef.current = letter;
    dragOriginRef.current = origin;
    setDragActive(true);

    const point = getPoint(evt);
    setDragPoint(point);

    // capture moves on the whole window
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerUp, { passive: false });
  };

  const onPointerMove = (evt) => {
    evt.preventDefault();
    const p = getPoint(evt);
    setDragPoint(p);
  };

  const onPointerUp = (evt) => {
    evt.preventDefault();

    const p = getPoint(evt);
    // What element is under the pointer?
    const el = document.elementFromPoint(p.x, p.y);

    if (el) {
      // Easy drops (images)
      const easyTarget = el.closest("[data-drop-letter]");
      // Medium drops (slot index)
      const mediumTarget = el.closest("[data-drop-index]");

      if (difficulty === "easy" && easyTarget && dragLetterRef.current) {
        const targetLetter = easyTarget.getAttribute("data-drop-letter");
        handleEasyDrop(targetLetter);
      } else if (difficulty === "medium" && dragLetterRef.current) {
        if (mediumTarget) {
          const idxStr = mediumTarget.getAttribute("data-drop-index");
          const idx = Number(idxStr);
          handleMediumDrop(idx);
        } else {
          // If dropped outside slots, return to pool (no-op visually)
          setDraggedLetter(null);
        }
      }
    }

    // cleanup
    setDragActive(false);
    setDraggedLetter(null);
    dragLetterRef.current = null;
    dragOriginRef.current = null;

    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
  };

  const getPoint = (evt) => {
    return { x: evt.clientX, y: evt.clientY };
  };

  // ===== Easy drop logic (letter over image with matching letter) =====
  const handleEasyDrop = (targetLetter) => {
    const letter = dragLetterRef.current;
    if (!letter) return;

    if (letter === targetLetter && !matched[letter]) {
      successSound?.play();
      const updatedGlobal = { ...matched, [letter]: true };
      const updatedRound = { ...roundMatched, [letter]: true };

      setMatched(updatedGlobal);
      setRoundMatched(updatedRound);

      const allMatchedInRound = roundPairs.every(
        (pair) => updatedRound[pair.letter]
      );
      if (allMatchedInRound) {
        setShowSuccess(true);
        setTimeout(() => {
          if ((currentLine + 1) * 4 < allPairs.length) {
            setCurrentLine((v) => v + 1);
            generateEasyRound();
          } else {
            setCompleted(true);
            awardCoins(10);
          }
        }, 800);
      }
    } else {
      wrongSound?.play();
    }
  };

  // ===== Medium drop logic (letter over slot index) =====
  const handleMediumDrop = (position) => {
    const letter = dragLetterRef.current;
    if (!letter) return;

    clickSound?.play();

    const newOrder = [...currentOrder];

    // If slot already filled, swap
    if (newOrder[position]) {
      const temp = newOrder[position];
      newOrder[position] = letter;

      // If we dragged from another slot, put that slot's letter back there
      if (dragOriginRef.current?.startsWith("medium-slot-")) {
        const fromIdx = Number(dragOriginRef.current.split("-").pop());
        newOrder[fromIdx] = temp;
      }
    } else {
      // Place into empty slot
      newOrder[position] = letter;

      // If dragged from another slot, clear that origin slot
      if (dragOriginRef.current?.startsWith("medium-slot-")) {
        const fromIdx = Number(dragOriginRef.current.split("-").pop());
        newOrder[fromIdx] = undefined;
      }
    }

    setCurrentOrder(newOrder);
  };

  const checkOrder = () => {
    if (currentOrder.length === orderedLetters.length) {
      const isFilled = orderedLetters.every((_, i) => !!currentOrder[i]);
      if (!isFilled) return;

      const isCorrect = currentOrder.every(
        (ltr, i) => ltr === orderedLetters[i]
      );
      if (isCorrect) {
        successSound?.play();
        setShowSuccess(true);
        const newRoundsCompleted = mediumRoundsCompleted + 1;
        setMediumRoundsCompleted(newRoundsCompleted);

        if (newRoundsCompleted >= 3) {
          setMediumCompleted(true);
          awardCoins(15);
        } else {
          setTimeout(() => generateMediumRound(), 800);
          awardCoins(5);
        }
      } else {
        wrongSound?.play();
        setShowTryAgain(true);
      }
    }
  };

  const tryAgain = () => {
    clickSound?.play();
    setCurrentOrder([]);
    setShowTryAgain(false);
  };

  // Hard level handlers (unchanged)
  const handleCVCSubmit = () => {
    const correctLetter = currentCVCWord[missingLetterIndex].toUpperCase();
    if (cvcInput === correctLetter) {
      successSound?.play();
      setShowSuccess(true);
      const newRoundsCompleted = hardRoundsCompleted + 1;
      setHardRoundsCompleted(newRoundsCompleted);

      if (newRoundsCompleted >= 5) {
        setHardCompleted(true);
        awardCoins(20);
      } else {
        setTimeout(() => generateHardRound(), 800);
        awardCoins(3);
      }
    } else {
      wrongSound?.play();
    }
  };

  const handleLetterClick = (letter) => {
    if (!cvcInput) {
      clickSound?.play();
      setCvcInput(letter);
    }
  };

  const handleBackspace = () => {
    if (cvcInput) {
      clickSound?.play();
      setCvcInput("");
    }
  };

  const handleDifficultySelect = (level) => {
    setDifficulty(level);
    setMatched({});
    setCurrentLine(0);
    setCompleted(false);
    setMediumCompleted(false);
    setMediumRoundsCompleted(0);
    setHardCompleted(false);
    setHardRoundsCompleted(0);
    clickSound?.play();
  };

  const availableLetters = shuffledSourceLetters.filter(
    (letter) => !currentOrder.includes(letter)
  );

  // Helper: render draggable chip (pool letter)
  const DraggableChip = ({ letter, disabled, origin }) => {
    const canDrag = !disabled;

    return (
      <div
        role="button"
        aria-label={`Drag letter ${letter}`}
        onPointerDown={(e) => canDrag && startDrag(letter, origin, e)}
        className={`w-14 h-14 md:w-16 md:h-16 text-2xl font-bold flex items-center justify-center rounded-full select-none
          ${
            disabled
              ? "bg-gray-300 text-white"
              : "bg-orange-400 text-white hover:bg-orange-500 cursor-pointer"
          }
        `}
        style={{ touchAction: "none" }} // critical for iPad to let us handle gestures
      >
        {letter}
      </div>
    );
  };

  // Helper: render draggable chip already placed in medium slot
  const DraggableChipYellow = ({ letter, origin }) => {
    return (
      <div
        role="button"
        aria-label={`Drag letter ${letter}`}
        onPointerDown={(e) => startDrag(letter, origin, e)}
        className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-yellow-300 text-xl font-bold flex items-center justify-center shadow-md hover:bg-yellow-400 cursor-pointer select-none"
        style={{ touchAction: "none" }}
      >
        {letter}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-gradient-to-br from-yellow-100 to-yellow-300 flex flex-col items-center justify-center relative p-6 overflow-hidden"
    >
      {/* Back button */}
      <button
        onClick={onExit}
        className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-md hover:scale-105 transition-transform"
        aria-label="Go back"
      >
        <img src="/assets/back.png" alt="Back" className="w-12 h-12" />
      </button>

      {/* Coin display */}
      <div className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md flex items-center">
        <img src="/assets/coin.png" alt="Coins" className="w-8 h-8 mr-1" />
        <span className="font-bold text-yellow-600">{coinCount}</span>
      </div>

      {/* Coin reward notification */}
      {showCoinReward && (
        <div className="absolute top-20 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded animate-bounce">
          +{rewardAmount}{" "}
          <img
            src="/assets/coin.png"
            alt="Coin"
            className="w-5 h-5 inline ml-1"
          />
        </div>
      )}

      {/* Difficulty selection screen */}
      {!difficulty && (
        <div className="bg-white shadow-xl p-6 rounded-xl text-center max-w-md w-full animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            ✨ Phonics Fun Time! ✨
          </h2>
          <p className="mb-6 text-gray-600">
            Choose a game to play! Each one helps you learn letters and sounds
            in a different way.
          </p>
          <div className="flex flex-col gap-4">
            <button
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors flex items-center justify-center gap-2"
              onClick={() => handleDifficultySelect("easy")}
            >
              <span>✅</span>
              <span>Easy: Phonics Match</span>
            </button>
            <button
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors flex items-center justify-center gap-2"
              onClick={() => handleDifficultySelect("medium")}
            >
              <span>🟨</span>
              <span>Medium: Alphabet Order</span>
            </button>
            <button
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors flex items-center justify-center gap-2"
              onClick={() => handleDifficultySelect("hard")}
            >
              <span>🔴</span>
              <span>Hard: Word Challenge</span>
            </button>
          </div>
        </div>
      )}

      {/* Easy Level: Phonics Match */}
      {difficulty === "easy" && (
        <div className="w-full max-w-4xl animate-fade-in">
          <h1 className="text-3xl font-bold mb-2 text-center text-[#2d3748]">
            {completed ? "🎉 You Did It! 🎉" : "🔤 Phonics Matching Game"}
          </h1>

          <p className="text-center mb-6 text-gray-700">
            {completed
              ? "You matched all the letters! Great job!"
              : "Drag the letters to match the pictures!"}
          </p>

          {!completed ? (
            <>
              {showSuccess && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black bg-opacity-50">
                  <div className="bg-white p-6 rounded-xl text-center animate-bounce">
                    <p className="text-2xl font-bold text-green-600">
                      Good Job!
                    </p>
                    <p>You matched all the letters!</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-8">
                {shuffledImages.map(({ letter, image, word }) => (
                  <div key={letter} className="flex flex-col items-center">
                    <div
                      data-drop-letter={letter}
                      className={`w-24 h-24 md:w-28 md:h-28 border-4 ${
                        matched[letter]
                          ? "border-green-500 bg-green-100"
                          : "border-blue-300 bg-white"
                      } rounded-lg flex items-center justify-center shadow-md transition-colors`}
                    >
                      <img
                        src={`/assets/phonics/${image}.png`}
                        alt={word}
                        className="w-16 h-16 md:w-20 md:h-20 object-contain pointer-events-none"
                      />
                    </div>
                    <span className="mt-2 text-md md:text-lg font-semibold text-center">
                      {word}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6 text-center">
                <p className="text-blue-800 font-medium">
                  👆 Drag these letters to match the pictures above!
                </p>
              </div>

              <div className="mt-4 flex gap-3 md:gap-4 flex-wrap justify-center">
                {shuffledLetters.map(({ letter }) => (
                  <DraggableChip
                    key={letter}
                    letter={letter}
                    disabled={!!matched[letter]}
                    origin="easy-pool"
                  />
                ))}
              </div>

              <div className="mt-6 text-gray-600 text-center">
                <p>
                  Progress: {Object.keys(matched).length}/{allPairs.length}{" "}
                  letters matched
                </p>
                <p>
                  Line {currentLine + 1} of {Math.ceil(allPairs.length / 4)}
                </p>
              </div>
            </>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md mx-auto animate-bounce">
              <h2 className="text-3xl font-bold text-green-600 mb-4">
                🏆 Amazing! 🏆
              </h2>
              <p className="text-xl mb-6">
                You've matched all the alphabet letters!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setMatched({});
                    setCurrentLine(0);
                    setCompleted(false);
                    generateEasyRound();
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Play Again
                </button>
                <button
                  onClick={() => setDifficulty(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Try Another Game
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Medium Level: Alphabet Order */}
      {difficulty === "medium" && (
        <div className="w-full max-w-3xl animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center text-[#2d3748]">
            {mediumCompleted
              ? "🎉 Alphabet Master! 🎉"
              : "🟨 Alphabet Order Game"}
          </h1>
          <p className="text-center mb-6 text-gray-700">
            {mediumCompleted
              ? "You've completed the alphabet ordering challenge!"
              : "Put the letters in the correct ABC order!"}
          </p>

          {!mediumCompleted ? (
            <>
              {showSuccess && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black bg-opacity-50">
                  <div className="bg-white p-6 rounded-xl text-center animate-bounce">
                    <p className="text-2xl font-bold text-green-600">
                      Correct! Well done!
                    </p>
                    <p>Rounds completed: {mediumRoundsCompleted}/3</p>
                  </div>
                </div>
              )}

              <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <p className="text-yellow-800 font-medium text-center">
                  {currentOrder.length === 0
                    ? "👉 Start by dragging letters to the empty boxes above!"
                    : "👉 Drag letters to arrange them from A to Z!"}
                </p>
              </div>

              <div className="mb-8 flex gap-3 md:gap-4 justify-center flex-wrap">
                {orderedLetters.map((_, index) => (
                  <div
                    key={`target-${index}`}
                    data-drop-index={index}
                    className={`w-14 h-14 md:w-16 md:h-16 border-2 rounded-lg flex items-center justify-center ${
                      currentOrder[index]
                        ? "border-transparent"
                        : "border-dashed border-gray-400 bg-gray-50"
                    }`}
                  >
                    {currentOrder[index] && (
                      <DraggableChipYellow
                        letter={currentOrder[index]}
                        origin={`medium-slot-${index}`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-blue-800 font-medium text-center">
                  👎 Use these letters to fill in the boxes above!
                </p>
              </div>

              <div className="flex gap-2 md:gap-3 flex-wrap justify-center mb-6">
                {availableLetters.map((letter) => (
                  <div key={`source-${letter}`} className="flex">
                    <DraggableChipYellow letter={letter} origin="medium-pool" />
                  </div>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                {currentOrder.length === orderedLetters.length &&
                  !showSuccess && (
                    <button
                      onClick={checkOrder}
                      className="px-6 py-2 bg-blue-500 text-white rounded-lg font-bold hover:bg-blue-600 transition-colors"
                    >
                      Check My Answer
                    </button>
                  )}

                {showTryAgain && (
                  <button
                    onClick={tryAgain}
                    className="px-6 py-2 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors"
                  >
                    Try Again
                  </button>
                )}
              </div>

              {showTryAgain && (
                <p className="mt-4 text-center text-red-600 font-bold">
                  Oops! That's not quite right. Try again!
                </p>
              )}

              <div className="mt-4 text-center">
                <p className="text-gray-600">
                  Progress: {mediumRoundsCompleted}/3 rounds completed
                </p>
              </div>
            </>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md mx-auto animate-bounce">
              <h2 className="text-3xl font-bold text-yellow-600 mb-4">
                🎖️ Alphabet Pro! 🎖️
              </h2>
              <p className="text-xl mb-6">
                You've mastered the alphabet ordering challenge!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setMediumCompleted(false);
                    setMediumRoundsCompleted(0);
                    generateMediumRound();
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Play Again
                </button>
                <button
                  onClick={() => setDifficulty(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Try Another Game
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Hard Level: CVC Word Challenge */}
      {difficulty === "hard" && (
        <div className="w-full max-w-md animate-fade-in">
          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-center text-[#2d3748]">
            {hardCompleted ? "🏆 Word Master! 🏆" : "🔴 Word Builder Challenge"}
          </h1>
          <p className="text-center mb-6 text-gray-700">
            {hardCompleted
              ? "You've completed the word building challenge!"
              : "Find the missing letter to complete the word!"}
          </p>

          {!hardCompleted ? (
            <>
              {showSuccess && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-black bg-opacity-50">
                  <div className="bg-white p-6 rounded-xl text-center animate-bounce">
                    <p className="text-2xl font-bold text-green-600">
                      Correct! Well done!
                    </p>
                    <p>Words completed: {hardRoundsCompleted}/5</p>
                  </div>
                </div>
              )}

              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <div className="bg-red-50 p-3 rounded-lg mb-6">
                  <p className="text-red-800 font-medium text-center">
                    {!cvcInput
                      ? "👇 Click on a letter below to fill in the blank!"
                      : "👉 Did you pick the right letter? Press Submit to check!"}
                  </p>
                </div>

                <div className="flex justify-center mb-8">
                  <div className="text-4xl font-bold tracking-widest flex items-center">
                    {currentCVCWord.split("").map((letter, index) => (
                      <div key={index} className="mx-1 text-[#2d3748]">
                        {index === missingLetterIndex ? (
                          <div className="w-12 h-12 border-b-4 border-blue-500 flex items-center justify-center">
                            {cvcInput || "_"}
                          </div>
                        ) : (
                          <div className="w-12 h-12 flex items-center justify-center">
                            {letter.toUpperCase()}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <p className="text-center text-gray-600 mb-3">
                    Choose the missing letter:
                  </p>
                  <div className="flex gap-3 justify-center">
                    <div className="w-12 h-12 border-2 border-blue-400 rounded flex items-center justify-center text-2xl font-bold bg-blue-50 text-[#2d3748]">
                      {cvcInput || "?"}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 flex-wrap justify-center mb-4">
                  {letterOptions.map((letter) => (
                    <button
                      key={letter}
                      onClick={() => handleLetterClick(letter)}
                      className={`w-10 h-10 md:w-12 md:h-12 rounded-full text-xl font-bold flex items-center justify-center shadow-md transition-colors ${
                        cvcInput === letter
                          ? "bg-green-400"
                          : "bg-red-300 hover:bg-red-400"
                      }`}
                    >
                      {letter}
                    </button>
                  ))}
                </div>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={handleBackspace}
                    className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
                  >
                    ⌫ Clear
                  </button>
                  <button
                    onClick={handleCVCSubmit}
                    disabled={!cvcInput}
                    className={`px-6 py-2 rounded text-white font-bold ${
                      cvcInput ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-400"
                    } transition-colors`}
                  >
                    Submit
                  </button>
                </div>
              </div>

              {cvcInput &&
                cvcInput !==
                  currentCVCWord[missingLetterIndex].toUpperCase() && (
                  <div className="bg-red-100 p-3 rounded-lg">
                    <p className="text-center text-red-600 font-bold">
                      That's not quite right. Try another letter!
                    </p>
                  </div>
                )}

              <div className="mt-4 text-center">
                <p className="text-gray-600">
                  Progress: {hardRoundsCompleted}/5 words completed
                </p>
              </div>
            </>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md mx-auto animate-bounce">
              <h2 className="text-3xl font-bold text-red-600 mb-4">
                🎓 Word Champion! 🎓
              </h2>
              <p className="text-xl mb-6">
                You've mastered the word building challenge!
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => {
                    setHardCompleted(false);
                    setHardRoundsCompleted(0);
                    generateHardRound();
                  }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Play Again
                </button>
                <button
                  onClick={() => setDifficulty(null)}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg text-lg font-bold transition-colors"
                >
                  Try Another Game
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Floating drag preview chip */}
      {dragActive && draggedLetter && (
        <div
          className="fixed z-50 pointer-events-none flex items-center justify-center rounded-full shadow-lg text-white font-bold"
          style={{
            left: dragPoint.x - 28,
            top: dragPoint.y - 28,
            width: 56,
            height: 56,
            background: "#fb923c", // Tailwind orange-400
            transform: "scale(1.05)",
          }}
        >
          {draggedLetter}
        </div>
      )}
    </div>
  );
}
