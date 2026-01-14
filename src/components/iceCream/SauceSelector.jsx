const sauceOptions = [
  {
    id: "chocolate",
    name: "Chocolate Syrup",
    emoji: "🍫",
    color: "bg-amber-200",
  },
  { id: "caramel", name: "Caramel Sauce", emoji: "🍯", color: "bg-yellow-200" },
  {
    id: "strawberry",
    name: "Strawberry Sauce",
    emoji: "🍓",
    color: "bg-pink-200",
  },
  { id: "hot-fudge", name: "Hot Fudge", emoji: "🌋", color: "bg-red-200" },
  {
    id: "peanut-butter",
    name: "Peanut Butter",
    emoji: "🥜",
    color: "bg-orange-200",
  },
  {
    id: "rainbow",
    name: "Rainbow Sauce",
    emoji: "🌈",
    color: "bg-gradient-to-r from-red-200 via-yellow-200 to-blue-200",
  },
];

export function SauceSelector({
  iceCream,
  setIceCream,
  activeSauce,
  setActiveSauce,
}) {
  const getSauceCount = (sauceType) => {
    return iceCream.sauces.filter((s) => s.type === sauceType).length;
  };

  const canAddSauce = (sauceType) => {
    return getSauceCount(sauceType) < 3;
  };

  const addSauce = (sauceType) => {
    if (!canAddSauce(sauceType) || !setActiveSauce) return;

    const currentCount = getSauceCount(sauceType);
    const newSauce = {
      type: sauceType,
      layer: currentCount + 1,
      timestamp: Date.now(),
    };

    // Show bottle animation over the ice cream
    setActiveSauce(sauceType);

    // Add sauce after a short delay to sync with animation
    setTimeout(() => {
      setIceCream({
        ...iceCream,
        sauces: [...iceCream.sauces, newSauce],
      });
    }, 800);
  };

  const removeSauce = (sauceType) => {
    const saucesOfType = iceCream.sauces.filter((s) => s.type === sauceType);
    if (saucesOfType.length === 0) return;

    // Remove the most recent application
    const latestSauce = saucesOfType[saucesOfType.length - 1];
    const newSauces = iceCream.sauces.filter((s) => s !== latestSauce);

    setIceCream({
      ...iceCream,
      sauces: newSauces,
    });
  };

  const getTotalSauceApplications = () => {
    return iceCream.sauces.length;
  };

  return (
    <div className="space-y-4 relative">
      <div className="text-center mb-6">
        <p className="text-lg text-gray-600 mb-2">
          Drizzle on some yummy sauces! 🍯 (Optional)
        </p>
        <p className="text-sm text-purple-600">
          Total applications: {getTotalSauceApplications()}/18 (Up to 3 per
          sauce)
        </p>
        {activeSauce && (
          <p className="text-sm text-orange-600 animate-pulse mt-2">
            🍯 Pouring {sauceOptions.find((s) => s.id === activeSauce)?.name}...
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {sauceOptions.map((sauce) => {
          const count = getSauceCount(sauce.id);
          const canAdd = canAddSauce(sauce.id);
          const isAnimating = activeSauce === sauce.id;

          return (
            <div key={sauce.id} className="space-y-2">
              {/* Add Sauce Button */}
              <button
                onClick={() => addSauce(sauce.id)}
                disabled={!canAdd || isAnimating}
                variant={count > 0 ? "default" : "outline"}
                className={`
                  h-20 w-full flex flex-col items-center justify-center text-sm rounded-xl border-2 transition-all duration-200
                  ${
                    count > 0
                      ? "bg-gradient-to-br from-orange-500 to-red-500 text-white border-orange-400 shadow-lg"
                      : isAnimating
                      ? "bg-yellow-200 border-yellow-400 animate-pulse"
                      : canAdd
                      ? `${sauce.color} hover:scale-105 border-gray-300 hover:border-orange-400`
                      : "opacity-50 cursor-not-allowed bg-gray-100"
                  }
                `}
              >
                <div className="text-2xl mb-1">{sauce.emoji}</div>
                <div className="text-xs text-center leading-tight px-1">
                  {sauce.name}
                </div>
                {isAnimating && (
                  <div className="text-xs mt-1 animate-bounce">Pouring...</div>
                )}
              </button>

              {/* Sauce Counter & Remove Button */}
              {count > 0 && (
                <div className="flex items-center justify-between bg-orange-50 rounded-lg p-2 border border-orange-200">
                  <div className="flex items-center space-x-1">
                    <span className="text-sm text-orange-700">Applied:</span>
                    {Array.from({ length: count }, (_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 bg-orange-500 rounded-full"
                      ></div>
                    ))}
                    <span className="text-sm text-orange-700">({count}/3)</span>
                  </div>

                  <button
                    onClick={() => removeSauce(sauce.id)}
                    variant="outline"
                    size="sm"
                    className="h-6 px-2 text-xs border-orange-300 hover:border-orange-400"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {getTotalSauceApplications() > 0 && (
        <div className="text-center mt-4 p-3 bg-orange-50 rounded-xl">
          <p className="text-sm text-orange-600">
            🤤 {getTotalSauceApplications()} sauce application
            {getTotalSauceApplications() > 1 ? "s" : ""} added! That's going to
            taste amazing!
          </p>
        </div>
      )}

      <div className="text-center mt-4 p-4 bg-purple-50 rounded-xl">
        <p className="text-sm text-purple-600">
          💡 <strong>Tip:</strong> Click each sauce up to 3 times for extra
          flavor! Watch the magic bottle pour over your ice cream! ✨
        </p>
      </div>
    </div>
  );
}
