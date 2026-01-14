import { useState, useRef, useEffect } from "react";
import { Howl } from "howler";
import PhonicsMatchGame from "./englishCourse/PhonicsMatchGame";
import RhymingTrainGame from "./englishCourse/RhymingTrainGame";
import SightWordHunt from "./englishCourse/SightWordHunt";
import SentenceRecognitionGame from "./englishCourse/SentenceRecognitionGame";
import GrammarFixItGame from "./englishCourse/GrammarFixItGame";
import PunctuationPracticeGame from "./englishCourse/PunctuationPracticeGame";
import SynonymAntonymGame from "./englishCourse/SynonymAntonymGame";
import ReadingComprehensionGame from "./englishCourse/ReadingComprehensionGame";

function LearnEnglish({
  onBack,
  selectedAgeGroup,
  setSelectedAgeGroup,
  coinCount,
  setCoinCount,
}) {
  const clickSoundRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    clickSoundRef.current = new Howl({
      src: ["/assets/audio/click.mp3"],
      volume: 0.5,
    });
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

  const handleGameClick = (game) => {
    clickSoundRef.current?.play();

    if (
      game === "Alphabet Match" ||
      game === "Rhyming Words" ||
      game === "Sight Words" ||
      game === "Simple Sentences" ||
      game === "Grammar Fix-It" ||
      game === "Punctuation Practice" ||
      game === "Synonyms & Antonyms" ||
      game === "Reading Comprehension"
    ) {
      setSelectedCourse(game);
    } else {
      alert(`${game} game coming soon!`);
    }
  };

  const ks1Games = [
    "Alphabet Match",
    "Rhyming Words",
    "Sight Words",
    "Simple Sentences",
  ];

  const ks2Games = [
    "Grammar Fix-It",
    "Punctuation Practice",
    "Synonyms & Antonyms",
    "Reading Comprehension",
  ];

  if (selectedCourse === "Alphabet Match") {
    return (
      <PhonicsMatchGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Rhyming Words") {
    return (
      <RhymingTrainGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Sight Words") {
    return (
      <SightWordHunt
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Simple Sentences") {
    return (
      <SentenceRecognitionGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Grammar Fix-It") {
    return (
      <GrammarFixItGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Punctuation Practice") {
    return (
      <PunctuationPracticeGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Synonyms & Antonyms") {
    return (
      <SynonymAntonymGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "Reading Comprehension") {
    return (
      <ReadingComprehensionGame
        onExit={() => {
          setSelectedCourse(null);
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  }

  return (
    <div
      className="w-screen h-screen flex flex-col items-center justify-center text-center overflow-hidden relative transition-opacity duration-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background */}
      <div
        className="fixed top-0 left-0 w-full h-full z-[-2]"
        style={{
          backgroundImage: "url('/assets/english-bg.jpg')",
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

      {/* Age input + skill selection */}
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-20">
        <div className="bg-[#2e3a59] text-white rounded-lg p-8 w-[90%] max-w-xl">
          <h2 className="text-2xl font-bold mb-6 text-center">Learn English</h2>

          {/* Age Group Selection */}
          {!selectedAgeGroup && (
            <div className="mb-6 text-center">
              <label className="text-lg font-semibold block mb-4 text-white">
                Select your selectedAgeGroup group:
              </label>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => setSelectedAgeGroup("4-6")}
                  className="bg-yellow-500 text-white px-6 py-2 rounded-full text-base hover:bg-yellow-600 transition"
                >
                  Age 4–6
                </button>
                <button
                  onClick={() => setSelectedAgeGroup("7-11")}
                  className="bg-green-500 text-white px-6 py-2 rounded-full text-base hover:bg-green-600 transition"
                >
                  Age 7–11
                </button>
              </div>
            </div>
          )}

          {/* KS1 Games */}
          <div className="mb-4">
            <h3 className="text-xl font-bold mb-2">Key Stage 1</h3>
            <div className="grid grid-cols-2 gap-3">
              {ks1Games.map((game) => (
                <button
                  key={game}
                  onClick={() => handleGameClick(game)}
                  className="bg-green-500 hover:bg-green-600 transition text-white font-semibold py-2 px-4 rounded"
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

          {/* KS2 Games */}
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-2">Key Stage 2</h3>
            <div className="grid grid-cols-2 gap-3">
              {ks2Games.map((game) => (
                <button
                  key={game}
                  onClick={() => handleGameClick(game)}
                  className={`py-2 px-4 rounded font-semibold ${
                    selectedAgeGroup === "4-6"
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-500 hover:bg-blue-600 text-white transition"
                  }`}
                  disabled={selectedAgeGroup === "4-6"}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

          {/* Back button */}
          <div className="flex justify-center mt-8">
            <img
              src="/assets/back.png"
              alt="Back"
              onClick={onBack}
              className="w-20 cursor-pointer hover:scale-105 transition-transform"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearnEnglish;
