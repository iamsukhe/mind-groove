import { useState, useEffect } from "react";

export function IceCreamCharacter({ onTasteComplete }) {
  const [currentAnimation, setCurrentAnimation] = useState("entering");
  const [showSpeechBubble, setShowSpeechBubble] = useState(false);

  useEffect(() => {
    const timeline = [
      { delay: 500, action: () => setCurrentAnimation("tasting") },
      { delay: 2000, action: () => setShowSpeechBubble(true) },
      { delay: 2500, action: () => setCurrentAnimation("celebrating") },
      { delay: 4000, action: () => onTasteComplete?.() },
    ];

    const timeouts = timeline.map(({ delay, action }) =>
      setTimeout(action, delay)
    );

    return () => timeouts.forEach(clearTimeout);
  }, [onTasteComplete, setCurrentAnimation]); // Added setCurrentAnimation to dependencies

  const getCharacterStyle = () => {
    switch (currentAnimation) {
      case "entering":
        return "translate-x-0 translate-y-0 scale-100";
      case "tasting":
        return "translate-x-0 translate-y-2 scale-105 rotate-2";
      case "celebrating":
        return "translate-x-0 translate-y-0 scale-110 animate-bounce";
      default:
        return "translate-x-0 translate-y-0 scale-100";
    }
  };

  const getCharacterExpression = () => {
    switch (currentAnimation) {
      case "entering":
        return "😊";
      case "tasting":
        return "😋";
      case "celebrating":
        return "🤩";
      default:
        return "😊";
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Speech Bubble */}
      {showSpeechBubble && (
        <div className="absolute -top-16 bg-white border-4 border-yellow-300 rounded-2xl px-4 py-2 animate-bounce">
          <div className="text-2xl text-center mb-1">🎉 HURRAY! 🎉</div>
          <div className="text-lg text-center text-purple-600">YUMMY!</div>
          {/* Speech bubble tail */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-yellow-300"></div>
        </div>
      )}

      {/* Character */}
      <div
        className={`transition-all duration-500 ease-in-out ${getCharacterStyle()}`}
      >
        {/* Character Body */}
        <div className="relative">
          {/* Main character circle */}
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full border-4 border-white shadow-lg relative">
            {/* Face */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-4xl">{getCharacterExpression()}</div>
            </div>

            {/* Sparkles around character when celebrating */}
            {currentAnimation === "celebrating" && (
              <>
                <div className="absolute -top-2 -left-2 text-2xl animate-ping">
                  ✨
                </div>
                <div className="absolute -top-2 -right-2 text-2xl animate-ping animation-delay-150">
                  ⭐
                </div>
                <div className="absolute -bottom-2 -left-2 text-2xl animate-ping animation-delay-300">
                  💫
                </div>
                <div className="absolute -bottom-2 -right-2 text-2xl animate-ping animation-delay-450">
                  🌟
                </div>
              </>
            )}
          </div>

          {/* Character arms */}
          <div className="absolute top-8 -left-6 w-8 h-3 bg-yellow-300 rounded-full transform rotate-45"></div>
          <div className="absolute top-8 -right-6 w-8 h-3 bg-yellow-300 rounded-full transform -rotate-45"></div>

          {/* Character legs */}
          <div className="absolute top-16 left-2 w-3 h-8 bg-yellow-300 rounded-full"></div>
          <div className="absolute top-16 right-2 w-3 h-8 bg-yellow-300 rounded-full"></div>
        </div>
      </div>

      {/* Character name */}
      <div className="mt-4 text-center">
        <div className="text-lg text-purple-600">Sweetie the Taste Tester!</div>
        <div className="text-sm text-gray-500">Ice Cream Expert 🏆</div>
      </div>

      {/* Floating hearts */}
      {currentAnimation === "celebrating" && (
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="absolute text-2xl animate-bounce"
              style={{
                left: `${Math.random() * 200}px`,
                top: `${Math.random() * 200}px`,
                animationDelay: `${Math.random() * 1}s`,
                animationDuration: `${1 + Math.random()}s`,
              }}
            >
              💖
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
