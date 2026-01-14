import { useState, useEffect } from "react";

const bottleColors = {
  chocolate: {
    bottle: "bg-amber-900",
    sauce: "bg-amber-900",
    cap: "bg-amber-950",
  },
  caramel: {
    bottle: "bg-yellow-600",
    sauce: "bg-yellow-600",
    cap: "bg-yellow-700",
  },
  strawberry: { bottle: "bg-red-400", sauce: "bg-red-400", cap: "bg-red-500" },
  "hot-fudge": {
    bottle: "bg-amber-950",
    sauce: "bg-amber-950",
    cap: "bg-black",
  },
  "peanut-butter": {
    bottle: "bg-orange-400",
    sauce: "bg-orange-400",
    cap: "bg-orange-500",
  },
  rainbow: {
    bottle: "bg-gradient-to-b from-red-400 via-yellow-400 to-blue-400",
    sauce: "bg-gradient-to-b from-red-400 via-yellow-400 to-blue-400",
    cap: "bg-purple-500",
  },
};

export function SauceBottle({ sauceType, isActive, onAnimationComplete }) {
  const [showDrops, setShowDrops] = useState(false);
  const [dropPositions, setDropPositions] = useState([]);

  useEffect(() => {
    if (isActive) {
      // Start the sauce dropping animation
      setShowDrops(true);

      // Generate multiple drops with different delays
      const drops = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        delay: i * 200, // 200ms between each drop
      }));
      setDropPositions(drops);

      // Complete animation after all drops fall
      const timer = setTimeout(() => {
        setShowDrops(false);
        setDropPositions([]);
        onAnimationComplete();
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [isActive, onAnimationComplete]);

  if (!isActive) return null;

  const colors = bottleColors[sauceType] || bottleColors.chocolate;

  return (
    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
      {/* Sauce Bottle */}
      <div className="relative animate-bounce">
        {/* Bottle Cap */}
        <div className={`w-8 h-4 ${colors.cap} rounded-t-lg mx-auto relative`}>
          <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-4 h-1 bg-gray-300 rounded"></div>
        </div>

        {/* Bottle Body */}
        <div
          className={`w-12 h-20 ${colors.bottle} rounded-lg border-2 border-white shadow-lg relative`}
        >
          {/* Bottle Label */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-8 h-4 bg-white rounded text-xs flex items-center justify-center">
            <span className="text-gray-800">🍯</span>
          </div>

          {/* Sauce Level Inside Bottle */}
          <div
            className={`absolute bottom-1 left-1 right-1 h-12 ${colors.sauce} rounded-b-lg opacity-80`}
          >
            <div className="absolute top-1 left-1 w-2 h-2 bg-white/30 rounded-full"></div>
          </div>

          {/* Bottle Nozzle */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-2 h-3 bg-gray-700 rounded-b-full"></div>
        </div>

        {/* Sauce Stream */}
        {showDrops && (
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div
              className={`w-1 h-8 ${colors.sauce} rounded-full animate-pulse`}
            ></div>
          </div>
        )}
      </div>

      {/* Falling Sauce Drops */}
      {showDrops &&
        dropPositions.map((drop) => (
          <div
            key={drop.id}
            className="absolute top-24 left-1/2 transform -translate-x-1/2"
            style={{ animationDelay: `${drop.delay}ms` }}
          >
            <div
              className={`w-2 h-3 ${colors.sauce} rounded-full animate-bounce opacity-80 shadow-lg`}
              style={{
                animation: `drop-fall 1s ease-in ${drop.delay}ms forwards`,
              }}
            ></div>
          </div>
        ))}

      {/* Sound Effect Indicator */}
      {showDrops && (
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-2xl animate-bounce">
          💧
        </div>
      )}

      <style jsx>{`
        @keyframes drop-fall {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translateY(100px) scale(0.8);
            opacity: 0.6;
          }
          100% {
            transform: translateY(200px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
