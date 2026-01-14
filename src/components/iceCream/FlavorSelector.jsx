const flavorOptions = [
  { id: "vanilla", name: "Vanilla", emoji: "🤍", color: "bg-yellow-100" },
  { id: "chocolate", name: "Chocolate", emoji: "🤎", color: "bg-amber-200" },
  { id: "strawberry", name: "Strawberry", emoji: "🍓", color: "bg-pink-200" },
  { id: "mint", name: "Mint Chip", emoji: "🍃", color: "bg-green-200" },
  { id: "cookies", name: "Cookies & Cream", emoji: "🍪", color: "bg-gray-200" },
  { id: "bubblegum", name: "Bubblegum", emoji: "🫧", color: "bg-pink-300" },
  {
    id: "rainbow",
    name: "Rainbow",
    emoji: "🌈",
    color: "bg-gradient-to-r from-red-200 via-yellow-200 to-blue-200",
  },
  { id: "banana", name: "Banana", emoji: "🍌", color: "bg-yellow-200" },
];

export function FlavorSelector({ iceCream, setIceCream }) {
  const toggleFlavor = (flavorId) => {
    const currentFlavors = iceCream.flavors;
    let newFlavors;

    if (currentFlavors.includes(flavorId)) {
      newFlavors = currentFlavors.filter((f) => f !== flavorId);
    } else if (currentFlavors.length < 3) {
      newFlavors = [...currentFlavors, flavorId];
    } else {
      return; // Maximum 3 flavors
    }

    setIceCream({ ...iceCream, flavors: newFlavors });
  };

  const isSelected = (flavorId) => iceCream.flavors.includes(flavorId);
  const canAddMore = iceCream.flavors.length < 3;

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <p className="text-lg text-gray-600 mb-2">
          Choose up to 3 delicious flavors! 🍨
        </p>
        <p className="text-sm text-purple-600">
          Selected: {iceCream.flavors.length}/3
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {flavorOptions.map((flavor) => {
          const selected = isSelected(flavor.id);
          const disabled = !canAddMore && !selected;

          return (
            <button
              key={flavor.id}
              onClick={() => toggleFlavor(flavor.id)}
              disabled={disabled}
              variant={selected ? "default" : "outline"}
              className={`
                h-20 flex flex-col items-center justify-center text-sm rounded-xl border-2 transition-all duration-200
                ${
                  selected
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white border-purple-400 scale-105 shadow-lg"
                    : disabled
                    ? "opacity-50 cursor-not-allowed bg-gray-100"
                    : `${flavor.color} hover:scale-105 border-gray-300 hover:border-purple-400`
                }
              `}
            >
              <div className="text-2xl mb-1">{flavor.emoji}</div>
              <div className="text-xs text-center leading-tight">
                {flavor.name}
              </div>
            </button>
          );
        })}
      </div>

      {iceCream.flavors.length > 0 && (
        <div className="text-center mt-4 p-3 bg-green-50 rounded-xl">
          <p className="text-sm text-green-600">
            ✨ Great choice! Your flavors:{" "}
            {iceCream.flavors
              .map((f) => flavorOptions.find((opt) => opt.id === f)?.name)
              .join(", ")}
          </p>
        </div>
      )}

      <div className="text-center mt-4 p-4 bg-blue-50 rounded-xl">
        <p className="text-sm text-blue-600">
          💡 <strong>Tip:</strong> Mix and match flavors for the ultimate taste
          adventure!
        </p>
      </div>
    </div>
  );
}
