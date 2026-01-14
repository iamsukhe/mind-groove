import { useEffect, useState } from "react";
import { SauceBottle } from "./SauceBottle";

const flavorColors = {
  vanilla: "bg-yellow-100 border-yellow-200",
  chocolate: "bg-amber-800 border-amber-900",
  strawberry: "bg-pink-300 border-pink-400",
  mint: "bg-green-300 border-green-400",
  cookies: "bg-gray-300 border-gray-400",
  bubblegum: "bg-pink-400 border-pink-500",
  rainbow:
    "bg-gradient-to-r from-red-300 via-yellow-300 via-green-300 via-blue-300 to-purple-300 border-purple-400",
  banana: "bg-yellow-300 border-yellow-400",
};

export function IceCreamDisplay({
  iceCream,
  showConfetti = false,
  activeSauce,
  onBottleAnimationComplete,
}) {
  const [confettiVisible, setConfettiVisible] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [recentlyAdded, setRecentlyAdded] = useState("");

  useEffect(() => {
    if (showConfetti) {
      setConfettiVisible(true);
      const timer = setTimeout(() => setConfettiVisible(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  useEffect(() => {
    // Generate sparkles around the ice cream
    const newSparkles = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }));
    setSparkles(newSparkles);
  }, [iceCream]);

  useEffect(() => {
    // Show animation when something is added
    if (
      iceCream.cone ||
      iceCream.flavors.length > 0 ||
      iceCream.toppings.length > 0 ||
      iceCream.sauces.length > 0
    ) {
      setRecentlyAdded("✨");
      const timer = setTimeout(() => setRecentlyAdded(""), 1000);
      return () => clearTimeout(timer);
    }
  }, [
    iceCream.cone,
    iceCream.flavors.length,
    iceCream.toppings.length,
    iceCream.sauces.length,
  ]);

  const isEmpty = !iceCream.cone && iceCream.flavors.length === 0;

  if (isEmpty) {
    return (
      <div className="relative min-h-[500px]">
        {/* Parlor Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-pink-100 rounded-3xl border-4 border-dashed border-purple-300"></div>

        {/* Decorative Elements */}
        <div className="absolute top-4 left-4 text-2xl animate-bounce animation-delay-0">
          🎪
        </div>
        <div className="absolute top-4 right-4 text-2xl animate-bounce animation-delay-500">
          🎠
        </div>
        <div className="absolute bottom-4 left-4 text-2xl animate-bounce animation-delay-1000">
          🍭
        </div>
        <div className="absolute bottom-4 right-4 text-2xl animate-bounce animation-delay-1500">
          🎈
        </div>

        {/* Floating elements */}
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="absolute text-lg opacity-50 animate-pulse"
            style={{
              left: `${20 + Math.random() * 60}%`,
              top: `${20 + Math.random() * 60}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {["✨", "🌟", "💫", "⭐"][i % 4]}
          </div>
        ))}

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <div className="w-32 h-48 mx-auto bg-white/50 rounded-3xl border-4 border-dashed border-gray-300 flex items-center justify-center mb-4 backdrop-blur-sm">
            <div className="text-4xl opacity-50 animate-pulse">🍦</div>
          </div>
          <p className="text-gray-500 text-lg mb-2">
            Start building your ice cream!
          </p>
          <p className="text-gray-400 text-sm">Choose a cone first 👆</p>
          <div className="mt-4 text-sm text-purple-600 bg-purple-100 px-4 py-2 rounded-full">
            Welcome to Sweetie's Parlor! 🏪
          </div>
        </div>
      </div>
    );
  }

  // Group sauces by type and layer
  const groupedSauces = iceCream.sauces.reduce((acc, sauce) => {
    if (!acc[sauce.type]) {
      acc[sauce.type] = [];
    }
    acc[sauce.type].push(sauce);
    return acc;
  }, {});

  // Render realistic toppings
  const renderToppings = () => {
    if (iceCream.toppings.length === 0) return null;

    return (
      <div className="absolute inset-0 z-20 pointer-events-none">
        {iceCream.toppings.map((topping) => {
          if (topping === "sprinkles") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 25 }, (_, i) => (
                  <div
                    key={i}
                    className={`absolute w-1 h-3 rounded-full ${
                      [
                        "bg-red-400",
                        "bg-yellow-400",
                        "bg-green-400",
                        "bg-blue-400",
                        "bg-pink-400",
                        "bg-purple-400",
                      ][i % 6]
                    } animate-pulse`}
                    style={{
                      left: `${15 + Math.random() * 70}%`,
                      top: `${10 + Math.random() * 60}%`,
                      transform: `rotate(${Math.random() * 360}deg)`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            );
          } else if (topping === "chocolate-chips") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-amber-900 rounded-full shadow-sm"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${15 + Math.random() * 50}%`,
                    }}
                  />
                ))}
              </div>
            );
          } else if (topping === "gummy-bears") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 5 }, (_, i) => (
                  <div
                    key={i}
                    className={`absolute text-lg animate-bounce ${
                      [
                        "text-red-500",
                        "text-green-500",
                        "text-yellow-500",
                        "text-orange-500",
                      ][i % 4]
                    }`}
                    style={{
                      left: `${25 + Math.random() * 50}%`,
                      top: `${20 + Math.random() * 40}%`,
                      animationDelay: `${i * 0.2}s`,
                    }}
                  >
                    🐻
                  </div>
                ))}
              </div>
            );
          } else if (topping === "marshmallows") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 6 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-2 bg-white rounded-full border border-gray-200 shadow-sm"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${15 + Math.random() * 50}%`,
                    }}
                  />
                ))}
              </div>
            );
          } else if (topping === "cherries") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 3 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute animate-pulse"
                    style={{
                      left: `${30 + Math.random() * 40}%`,
                      top: `${20 + Math.random() * 30}%`,
                      animationDelay: `${i * 0.3}s`,
                    }}
                  >
                    <div className="relative">
                      <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm"></div>
                      <div className="absolute -top-1 left-2 w-2 h-3 bg-green-600 rounded-full transform rotate-45"></div>
                    </div>
                  </div>
                ))}
              </div>
            );
          } else if (topping === "nuts") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 10 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-amber-700 rounded-full"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${15 + Math.random() * 50}%`,
                    }}
                  />
                ))}
              </div>
            );
          } else if (topping === "oreos") {
            return (
              <div key={topping} className="absolute inset-0">
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-gray-800 rounded-full shadow-sm"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${15 + Math.random() * 50}%`,
                    }}
                  />
                ))}
              </div>
            );
          } else if (topping === "whipped-cream") {
            return (
              <div
                key={topping}
                className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-30"
              >
                <div className="w-16 h-8 bg-white rounded-full border-2 border-gray-100 relative shadow-lg animate-pulse">
                  <div className="absolute top-1 left-2 w-2 h-2 bg-white rounded-full"></div>
                  <div className="absolute top-2 right-3 w-1 h-1 bg-white rounded-full"></div>
                </div>
              </div>
            );
          }
          return null;
        })}
      </div>
    );
  };

  // Render enhanced sauce layers with multiple applications
  const renderSauces = () => {
    if (iceCream.sauces.length === 0) return null;

    const sauceColors = {
      chocolate: "#78350f",
      caramel: "#ca8a04",
      strawberry: "#f87171",
      "hot-fudge": "#451a03",
      "peanut-butter": "#fb923c",
      rainbow: "#ff6b6b",
    };

    return (
      <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
        {Object.entries(groupedSauces).map(([sauceType, applications]) => (
          <div key={sauceType} className="absolute inset-0">
            {applications.map((sauce, layerIndex) => (
              <div
                key={`${sauce.type}-${sauce.layer}-${sauce.timestamp}`}
                className="absolute inset-0"
              >
                {/* Create multiple curved drizzle paths for each application */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 120"
                >
                  <path
                    d={`M${15 + layerIndex * 12 + Math.random() * 10},8 Q${
                      25 + layerIndex * 8 + Math.random() * 10
                    },22 ${20 + layerIndex * 10 + Math.random() * 8},38 Q${
                      30 + layerIndex * 6 + Math.random() * 8
                    },52 ${25 + layerIndex * 8 + Math.random() * 6},68 Q${
                      35 + layerIndex * 4 + Math.random() * 6
                    },82 ${30 + layerIndex * 6 + Math.random() * 4},98`}
                    stroke={
                      sauceType === "rainbow"
                        ? "#ff6b6b"
                        : sauceColors[sauceType]
                    }
                    strokeWidth={`${3 + sauce.layer * 0.5}`}
                    fill="none"
                    strokeLinecap="round"
                    opacity={Math.max(0.4, 0.9 - layerIndex * 0.1)}
                  />

                  {sauceType === "rainbow" && (
                    <>
                      <path
                        d={`M${15 + layerIndex * 12 + Math.random() * 10},8 Q${
                          25 + layerIndex * 8 + Math.random() * 10
                        },22 ${20 + layerIndex * 10 + Math.random() * 8},38 Q${
                          30 + layerIndex * 6 + Math.random() * 8
                        },52 ${25 + layerIndex * 8 + Math.random() * 6},68 Q${
                          35 + layerIndex * 4 + Math.random() * 6
                        },82 ${30 + layerIndex * 6 + Math.random() * 4},98`}
                        stroke="#fbbf24"
                        strokeWidth={`${3 + sauce.layer * 0.5}`}
                        fill="none"
                        strokeLinecap="round"
                        opacity={Math.max(0.3, 0.7 - layerIndex * 0.1)}
                        strokeDasharray="4,4"
                      />
                      <path
                        d={`M${15 + layerIndex * 12 + Math.random() * 10},8 Q${
                          25 + layerIndex * 8 + Math.random() * 10
                        },22 ${20 + layerIndex * 10 + Math.random() * 8},38 Q${
                          30 + layerIndex * 6 + Math.random() * 8
                        },52 ${25 + layerIndex * 8 + Math.random() * 6},68 Q${
                          35 + layerIndex * 4 + Math.random() * 6
                        },82 ${30 + layerIndex * 6 + Math.random() * 4},98`}
                        stroke="#60a5fa"
                        strokeWidth={`${3 + sauce.layer * 0.5}`}
                        fill="none"
                        strokeLinecap="round"
                        opacity={Math.max(0.2, 0.6 - layerIndex * 0.1)}
                        strokeDasharray="2,6"
                      />
                    </>
                  )}
                </svg>

                {/* Add enhanced drip effects for each layer */}
                {Array.from({ length: 2 + sauce.layer }, (_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-3 rounded-full opacity-70"
                    style={{
                      backgroundColor: sauceColors[sauceType],
                      left: `${
                        20 + layerIndex * 18 + i * 6 + Math.random() * 8
                      }%`,
                      top: `${85 + i * 3 + layerIndex * 2}%`,
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    );
  };

  // Render cone based on type
  const renderCone = () => {
    if (!iceCream.cone) return null;

    switch (iceCream.cone) {
      case "waffle":
        return (
          <div className="relative">
            <div
              className="w-20 h-28 mx-auto shadow-lg relative animate-pulse"
              style={{
                background:
                  "linear-gradient(45deg, #92400e 25%, transparent 25%), linear-gradient(-45deg, #92400e 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #92400e 75%), linear-gradient(-45deg, transparent 75%, #92400e 75%)",
                backgroundSize: "8px 8px",
                backgroundPosition: "0 0, 0 4px, 4px -4px, -4px 0px",
                backgroundColor: "#a16207",
                clipPath: "polygon(50% 100%, 15% 0%, 85% 0%)",
                animationDuration: "2s",
              }}
            >
              <div className="absolute inset-2 opacity-30">
                <div
                  className="w-full h-full"
                  style={{
                    background:
                      "linear-gradient(45deg, #451a03 25%, transparent 25%), linear-gradient(-45deg, #451a03 25%, transparent 25%)",
                    backgroundSize: "6px 6px",
                  }}
                ></div>
              </div>
            </div>
          </div>
        );

      case "sugar":
        return (
          <div className="relative">
            <div
              className="w-[4.5rem] h-[6.5rem] mx-auto bg-yellow-700 shadow-lg animate-pulse"
              style={{
                clipPath: "polygon(50% 100%, 20% 0%, 80% 0%)",
                animationDuration: "2s",
              }}
            >
              <div className="absolute inset-1 bg-yellow-600 opacity-50 rounded-t-lg"></div>
            </div>
          </div>
        );

      case "cake":
        return (
          <div className="relative">
            <div
              className="w-[4.5rem] h-[6rem] mx-auto bg-yellow-600 shadow-lg animate-pulse"
              style={{
                clipPath: "polygon(50% 100%, 25% 0%, 75% 0%)",
                animationDuration: "2s",
              }}
            >
              <div className="absolute top-2 left-2 right-2 h-1 bg-yellow-400 rounded"></div>
              <div className="absolute top-5 left-2 right-2 h-1 bg-yellow-400 rounded"></div>
            </div>
          </div>
        );
      case "cup":
        return (
          <div className="relative">
            <div
              className="w-32 h-20 mx-auto bg-blue-400 rounded-lg shadow-lg border-4 border-blue-500 animate-pulse"
              style={{ animationDuration: "2s" }}
            >
              <div className="w-full h-3 bg-blue-300 rounded-t-lg mt-2 relative">
                <div className="absolute top-1 left-2 w-4 h-1 bg-white/40 rounded"></div>
                <div className="absolute top-1 right-2 w-4 h-1 bg-white/40 rounded"></div>
              </div>
              <div className="w-full h-2 bg-blue-500 mt-2 rounded"></div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const getUniqueSauceTypes = () => {
    return Object.keys(groupedSauces);
  };

  return (
    <div className="relative min-h-[500px] overflow-hidden">
      {/* Enhanced Parlor Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 rounded-3xl"></div>

      {/* Sauce Bottle Animation - Positioned over the ice cream */}
      {activeSauce && (
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50">
          <SauceBottle
            sauceType={activeSauce}
            isActive={true}
            onAnimationComplete={onBottleAnimationComplete || (() => {})}
          />
        </div>
      )}

      {/* Decorative Ice Cream Parlor Elements */}
      <div className="absolute top-2 left-2 text-xl animate-bounce animation-delay-0">
        🎪
      </div>
      <div className="absolute top-2 right-2 text-xl animate-bounce animation-delay-500">
        🎠
      </div>
      <div className="absolute bottom-2 left-2 text-xl animate-bounce animation-delay-1000">
        🍭
      </div>
      <div className="absolute bottom-2 right-2 text-xl animate-bounce animation-delay-1500">
        🎈
      </div>

      {/* Floating Sparkles */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="absolute text-sm animate-pulse opacity-60"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: "3s",
          }}
        >
          ✨
        </div>
      ))}

      {/* Recently Added Animation */}
      {recentlyAdded && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl animate-ping z-50">
          {recentlyAdded}
        </div>
      )}

      {confettiVisible && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
          <div className="confetti">
            {Array.from({ length: 50 }, (_, i) => (
              <div
                key={i}
                className="confetti-piece absolute text-2xl animate-bounce"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${1 + Math.random()}s`,
                }}
              >
                {["🎉", "✨", "🌟", "💫", "🎈"][Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="relative z-10 flex justify-center py-8">
        <div className="relative">
          {/* Ice Cream Stand/Pedestal */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-40 h-4 bg-gradient-to-r from-purple-200 to-pink-200 rounded-full shadow-lg"></div>

          {/* Ice Cream Structure */}
          <div className="flex flex-col items-center">
            {/* Ice Cream Scoops */}
            <div className="relative z-10 mb-2">
              {iceCream.flavors.map((flavor, index) => (
                <div
                  key={`${flavor}-${index}`}
                  className={`w-28 h-28 ${flavorColors[flavor]} rounded-full border-4 border-white shadow-lg relative animate-pulse`}
                  style={{
                    marginTop: index === 0 ? "0" : "-16px",
                    marginLeft: index % 2 === 0 ? "0" : `${(index % 2) * 8}px`,
                    zIndex: 10 - index,
                    animationDelay: `${index * 0.5}s`,
                    animationDuration: "2s",
                  }}
                >
                  {/* Enhanced Scoop highlights for realism */}
                  <div
                    className="absolute top-3 left-3 w-6 h-6 bg-white/40 rounded-full animate-pulse"
                    style={{ animationDuration: "3s" }}
                  />
                  <div
                    className="absolute top-6 right-4 w-3 h-3 bg-white/30 rounded-full animate-pulse"
                    style={{ animationDuration: "2.5s" }}
                  />
                  <div
                    className="absolute bottom-4 left-1/2 w-2 h-2 bg-white/20 rounded-full animate-pulse"
                    style={{ animationDuration: "2s" }}
                  />

                  {/* Toppings layer */}
                  {renderToppings()}
                </div>
              ))}

              {/* Enhanced Sauces layer */}
              {renderSauces()}
            </div>

            {/* Cone/Cup Base */}
            {renderCone()}
          </div>

          {/* Enhanced Summary Card */}
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl border-2 border-purple-200 shadow-lg backdrop-blur-sm">
            <h3 className="text-center mb-2 text-purple-700">
              🎨 Your Masterpiece!
            </h3>
            <div className="text-sm space-y-1 text-center">
              {iceCream.cone && (
                <p>
                  <span className="inline-block w-4">🧇</span>{" "}
                  <strong>Base:</strong>{" "}
                  {iceCream.cone.charAt(0).toUpperCase() +
                    iceCream.cone.slice(1)}
                </p>
              )}
              {iceCream.flavors.length > 0 && (
                <p>
                  <span className="inline-block w-4">🍦</span>{" "}
                  <strong>Flavors:</strong> {iceCream.flavors.length} scoop
                  {iceCream.flavors.length > 1 ? "s" : ""}
                </p>
              )}
              {iceCream.toppings.length > 0 && (
                <p>
                  <span className="inline-block w-4">✨</span>{" "}
                  <strong>Toppings:</strong> {iceCream.toppings.length} type
                  {iceCream.toppings.length > 1 ? "s" : ""}
                </p>
              )}
              {iceCream.sauces.length > 0 && (
                <p>
                  <span className="inline-block w-4">🍯</span>{" "}
                  <strong>Sauces:</strong> {getUniqueSauceTypes().length} type
                  {getUniqueSauceTypes().length > 1 ? "s" : ""} (
                  {iceCream.sauces.length} application
                  {iceCream.sauces.length > 1 ? "s" : ""})
                </p>
              )}
            </div>

            {/* Fun Stats */}
            {(iceCream.flavors.length > 0 ||
              iceCream.toppings.length > 0 ||
              iceCream.sauces.length > 0) && (
              <div className="mt-3 pt-3 border-t border-purple-200">
                <div className="text-xs text-center space-y-1">
                  <p className="text-purple-600">
                    🌟 Deliciousness Level:{" "}
                    {Math.min(
                      100,
                      iceCream.flavors.length * 20 +
                        iceCream.toppings.length * 15 +
                        iceCream.sauces.length * 10
                    )}
                    %
                  </p>
                  <p className="text-green-600">
                    👨‍🍳 Sweetie's Rating:{" "}
                    {iceCream.flavors.length +
                      iceCream.toppings.length +
                      getUniqueSauceTypes().length >
                    4
                      ? "AMAZING! 🤩"
                      : iceCream.flavors.length +
                          iceCream.toppings.length +
                          getUniqueSauceTypes().length >
                        2
                      ? "Fantastic! 😍"
                      : "Great start! 😊"}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
