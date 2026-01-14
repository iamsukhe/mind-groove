import { useEffect, useRef, useState } from "react";

const emotions = [
  {
    label: "Energetic",
    value: "energetic",
    emoji: "⚡",
    color: "bg-yellow-400 hover:bg-yellow-500",
  },
  {
    label: "Focused",
    value: "focused",
    emoji: "🧠",
    color: "bg-blue-400 hover:bg-blue-500",
  },
  {
    label: "Sad",
    value: "sad",
    emoji: "😢",
    color: "bg-indigo-400 hover:bg-indigo-500",
  },
  {
    label: "Not Well",
    value: "not-well",
    emoji: "🤒",
    color: "bg-red-400 hover:bg-red-500",
  },
];

const jackFAQs = [
  {
    q: "How do I play a game?",
    a: "Go to the Game Room and pick any game you like!",
    emoji: "🎮",
  },
  {
    q: "How do I change my avatar?",
    a: "Click on 'Customize Avatar' from the main menu.",
    emoji: "👕",
  },
  {
    q: "Where can I buy items?",
    a: "Visit the Store to buy fun things with your points.",
    emoji: "🛒",
  },
  {
    q: "How can I Increase Game Coins?",
    a: "Complete your school tasks and get more coins.",
    emoji: "🪙",
  },
  {
    q: "How do I go to Start Page?",
    a: "Click on the 'Home' icon to return near to the coins.",
    emoji: "🏠",
  },
  {
    q: "What happens if I feel overwhelmed?",
    a: "You can take a break in the Calm Corner.",
    emoji: "🧘",
  },
  {
    q: "Can I repeat missions?",
    a: "Yes! Repeating missions helps you learn more.",
    emoji: "🔁",
  },
  {
    q: "How do I earn rewards?",
    a: "Complete activities and challenges around the world.",
    emoji: "🏆",
  },
  {
    q: "Can I ask Jack anything?",
    a: "Yes, Jack is always here to help you!",
    emoji: "🤖",
  },
  {
    q: "How do I save my progress?",
    a: "Your progress saves automatically when you complete activities.",
    emoji: "💾",
  },
  {
    q: "What if I forget what to do next?",
    a: "Open the Daily Routine Reminder to see your tasks step by step.",
    emoji: "📅",
  },
  {
    q: "Can I play with my friends?",
    a: "Yes, some games let you join friends and learn together.",
    emoji: "👫",
  },
  {
    q: "What should I do if the sounds are too loud?",
    a: "Go to Settings and turn the volume down or mute it.",
    emoji: "🔉",
  },
  {
    q: "How do I change day or night?",
    a: "You can switch between day and night in the Start Menu.",
    emoji: "🌞",
  },
  {
    q: "Where can I learn new things?",
    a: "Visit the Game Room for math, colors, and emotion learning games.",
    emoji: "📚",
  },
  {
    q: "What is the Calm Corner for?",
    a: "The Calm Corner helps you relax if you feel upset or need a break.",
    emoji: "🛋️",
  },
  {
    q: "Can I decorate my avatar?",
    a: "Yes! Use the Store and Avatar Customizer to add clothes and accessories.",
    emoji: "🎨",
  },
  {
    q: "How do I talk to Jack again?",
    a: "Click on me anytime and I’ll appear to help you!",
    emoji: "💬",
  },
  {
    q: "What if I make a mistake?",
    a: "Don’t worry! You can always try again and practice more.",
    emoji: "✨",
  },
];

export default function NPCDialog({
  message,
  showAgeGroup,
  onAgeSelect,
  showEmotions,
  onEmotionSelect,
  showFAQs = false,
  onCloseFAQs,
}) {
  const [flippedIndex, setFlippedIndex] = useState(null);

  // --- Text-to-Speech state/refs ---
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [ttsAvailable, setTtsAvailable] = useState(false);
  const utterRef = useRef(null);

  useEffect(() => {
    setTtsAvailable(
      typeof window !== "undefined" && "speechSynthesis" in window
    );
    return () => {
      stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleFlip = (index) => {
    setFlippedIndex((prev) => (prev === index ? null : index));
  };

  const speak = (text, index) => {
    if (!ttsAvailable) return;
    stopSpeaking();

    const u = new SpeechSynthesisUtterance(text);
    // autistic-friendly defaults
    u.rate = 0.9;
    u.pitch = 1.0;
    u.volume = 1.0;

    u.onstart = () => {
      setIsSpeaking(true);
      setSpeakingIndex(index);
    };
    u.onend = () => {
      setIsSpeaking(false);
      setSpeakingIndex(null);
      utterRef.current = null;
    };
    u.onerror = () => {
      setIsSpeaking(false);
      setSpeakingIndex(null);
      utterRef.current = null;
    };

    utterRef.current = u;
    window.speechSynthesis.speak(u);
  };

  const stopSpeaking = () => {
    if (!ttsAvailable) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setSpeakingIndex(null);
    utterRef.current = null;
  };

  const onCardKeyDown = (e, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip(index);
    }
  };

  return (
    <div className="absolute bottom-4 right-4 z-50">
      <div
        className="relative flex flex-col items-center w-64 bg-gradient-to-b from-purple-900 to-blue-900 p-4 rounded-xl shadow-2xl border-2 border-yellow-400"
        role="dialog"
        aria-label="Jack the helper"
        aria-live="polite"
      >
        {/* Speech bubble tail */}
        <div className="absolute -bottom-3 right-16 w-6 h-6 bg-purple-900 transform rotate-45 border-r-2 border-b-2 border-yellow-400 z-0"></div>

        {/* Global audio controls (visible when FAQs are open) */}
        {showFAQs && (
          <div className="w-full mb-2 flex items-center justify-between">
            <div className="text-[11px] text-yellow-200">
              {ttsAvailable
                ? isSpeaking
                  ? "Reading..."
                  : "Tap the speaker to listen"
                : "Audio unavailable"}
            </div>
            <button
              onClick={stopSpeaking}
              disabled={!isSpeaking}
              className={`px-2 py-1 rounded-full text-[11px] font-bold border ${
                isSpeaking
                  ? "bg-red-600 hover:bg-red-700 border-red-300 text-white"
                  : "bg-gray-500 border-gray-400 text-white opacity-60"
              } transition`}
              aria-label="Stop all audio"
            >
              Stop audio
            </button>
          </div>
        )}

        {/* Age group buttons */}
        {showAgeGroup && (
          <div className="mb-4 flex flex-col gap-2 w-full">
            <h3 className="text-white text-center text-sm font-bold mb-1">
              How old are you?
            </h3>
            <button
              onClick={async () => await onAgeSelect("4-6")}
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:shadow-md hover:scale-105 transition-all duration-300 flex items-center justify-center gap-1"
            >
              <span className="text-lg">👶</span> Age 4–6
            </button>
            <button
              onClick={async () => await onAgeSelect("7-11")}
              className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:shadow-md hover:scale-105 transition-all duration-300 flex items-center justify-center gap-1"
            >
              <span className="text-lg">🧒</span> Age 7–11
            </button>
          </div>
        )}

        {/* Emotion buttons */}
        {showEmotions && !showFAQs && (
          <div className="mb-4 w-full">
            <h3 className="text-white text-center text-sm font-bold mb-2">
              How are you feeling today?
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {emotions.map((emo) => (
                <button
                  key={emo.value}
                  onClick={() => onEmotionSelect(emo.value)}
                  className={`${emo.color} text-white px-2 py-2 rounded-lg text-xs font-semibold hover:shadow-sm hover:scale-105 transition-all duration-200 flex items-center justify-center gap-1`}
                >
                  <span className="text-lg">{emo.emoji}</span>
                  {emo.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* FAQ section with flip cards + Listen buttons */}
        {showFAQs && (
          <div className="mb-4 w-full">
            <h3 className="text-yellow-300 text-center text-sm font-bold mb-2">
              Jack&apos;s Help Center
            </h3>
            <div className="max-h-48 overflow-y-auto w-full space-y-2 pr-1 scrollbar-thin scrollbar-thumb-yellow-400 scrollbar-track-blue-900">
              {jackFAQs.map((item, index) => {
                const isFlipped = flippedIndex === index;
                const isThisSpeaking = speakingIndex === index && isSpeaking;

                return (
                  <div
                    key={index}
                    className="relative w-full h-20 [perspective:1000px] group focus:outline-none"
                    role="button"
                    tabIndex={0}
                    aria-pressed={isFlipped}
                    aria-label={`FAQ card ${index + 1}: ${
                      isFlipped ? "Answer side" : "Question side"
                    }`}
                    onKeyDown={(e) => onCardKeyDown(e, index)}
                    onClick={() => toggleFlip(index)}
                  >
                    <div
                      className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${
                        isFlipped ? "[transform:rotateY(180deg)]" : ""
                      }`}
                    >
                      {/* Front: Question */}
                      <div className="absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-r from-yellow-300 to-yellow-200 text-black rounded-lg p-2 flex items-center gap-2 text-xs font-bold shadow-sm border border-yellow-400">
                        <div className="bg-yellow-500 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0">
                          {item.emoji}
                        </div>
                        <p className="text-left leading-snug mr-8">{item.q}</p>

                        {/* Listen (Question) */}
                        <button
                          className="absolute right-1 top-1 px-2 py-1 rounded-full text-[10px] font-bold bg-yellow-500 hover:bg-yellow-600 text-white shadow-sm border border-yellow-300"
                          onClick={(e) => {
                            e.stopPropagation();
                            speak(item.q, index);
                          }}
                          aria-label="Listen to question"
                          title="Listen"
                        >
                          {isThisSpeaking ? "⏸︎" : "🔊"}
                        </button>

                        <div className="absolute bottom-0 right-1 text-[9px] text-yellow-700">
                          Click card to see answer
                        </div>
                      </div>

                      {/* Back: Answer */}
                      <div className="absolute w-full h-full [transform:rotateY(180deg)] [backface-visibility:hidden] bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg p-2 flex items-center gap-2 text-[10px] shadow-sm border border-blue-300">
                        <div className="bg-blue-400 text-white rounded-full w-6 h-6 flex items-center justify-center shrink-0">
                          {item.emoji}
                        </div>
                        <p className="text-left leading-snug mr-8">{item.a}</p>

                        {/* Listen (Answer) */}
                        <button
                          className="absolute right-1 top-1 px-2 py-1 rounded-full text-[10px] font-bold bg-blue-400 hover:bg-blue-500 text-white shadow-sm border border-blue-200"
                          onClick={(e) => {
                            e.stopPropagation();
                            speak(item.a, index);
                          }}
                          aria-label="Listen to answer"
                          title="Listen"
                        >
                          {isThisSpeaking ? "⏸︎" : "🔊"}
                        </button>

                        <div className="absolute bottom-0 right-1 text-[9px] text-blue-200">
                          Click card to return
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {onCloseFAQs && (
              <button
                onClick={() => {
                  stopSpeaking();
                  onCloseFAQs();
                }}
                className="mt-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-1 rounded-full text-xs font-bold shadow-sm hover:scale-105 transition-all duration-200 mx-auto block"
              >
                Close Help Center
              </button>
            )}
          </div>
        )}

        {/* NPC Message */}
        {message && (
          <div className="mb-3 bg-white bg-opacity-90 text-purple-900 text-center text-sm font-bold p-2 rounded-lg border border-yellow-300 shadow-sm">
            &quot;{message}&quot;
          </div>
        )}

        {/* NPC Image */}
        <div className="relative">
          <img
            src="/assets/npc/jack.png"
            alt="Jack the NPC"
            className="w-48 h-56 object-contain hover:scale-105 transition-transform duration-200 drop-shadow-[0_0_6px_rgba(255,255,0,0.6)]"
          />
          {!showAgeGroup && !showEmotions && !showFAQs && !message && (
            <div className="absolute -top-3 -left-3 bg-yellow-400 text-black text-[10px] font-bold px-1 py-0 rounded-full">
              Click me!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
