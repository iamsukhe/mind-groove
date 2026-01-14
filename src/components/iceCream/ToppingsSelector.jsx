const toppingOptions = [
  {
    id: "sprinkles",
    name: "Rainbow Sprinkles",
    emoji: "🌈",
    color: "bg-rainbow-100",
  },
  {
    id: "chocolate-chips",
    name: "Chocolate Chips",
    emoji: "🍫",
    color: "bg-amber-200",
  },
  { id: "gummy-bears", name: "Gummy Bears", emoji: "🐻", color: "bg-red-200" },
  {
    id: "marshmallows",
    name: "Mini Marshmallows",
    emoji: "☁️",
    color: "bg-white",
  },
  { id: "cherries", name: "Cherries", emoji: "🍒", color: "bg-red-200" },
  { id: "nuts", name: "Crushed Nuts", emoji: "🥜", color: "bg-amber-100" },
  { id: "oreos", name: "Crushed Oreos", emoji: "🍪", color: "bg-gray-200" },
  {
    id: "whipped-cream",
    name: "Whipped Cream",
    emoji: "🍦",
    color: "bg-blue-50",
  },
];

export function ToppingsSelector({ iceCream, setIceCream }) {
  const toggleTopping = (toppingId) => {
    const currentToppings = iceCream.toppings;
    let newToppings;

    if (currentToppings.includes(toppingId)) {
      newToppings = currentToppings.filter((t) => t !== toppingId);
    } else if (currentToppings.length < 5) {
      newToppings = [...currentToppings, toppingId];
    } else {
      return; // Maximum 5 toppings
    }

    setIceCream({ ...iceCream, toppings: newToppings });
  };

  const isSelected = (toppingId) => iceCream.toppings.includes(toppingId);
  const canAddMore = iceCream.toppings.length < 5;

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <p className="text-lg text-gray-600 mb-2">
          Add some fun toppings! ✨ (Optional)
        </p>
        <p className="text-sm text-purple-600">
          Selected: {iceCream.toppings.length}/5
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {toppingOptions.map((topping) => {
          const selected = isSelected(topping.id);
          const disabled = !canAddMore && !selected;

          return (
            <button
              key={topping.id}
              onClick={() => toggleTopping(topping.id)}
              disabled={disabled}
              variant={selected ? "default" : "outline"}
              className={`
                h-18 flex flex-col items-center justify-center text-sm rounded-xl border-2 transition-all duration-200
                ${
                  selected
                    ? "bg-gradient-to-br from-green-500 to-blue-500 text-white border-green-400 scale-105 shadow-lg"
                    : disabled
                    ? "opacity-50 cursor-not-allowed bg-gray-100"
                    : `${topping.color} hover:scale-105 border-gray-300 hover:border-green-400`
                }
              `}
            >
              <div className="text-2xl mb-1">{topping.emoji}</div>
              <div className="text-xs text-center leading-tight px-1">
                {topping.name}
              </div>
            </button>
          );
        })}
      </div>

      {iceCream.toppings.length > 0 && (
        <div className="text-center mt-4 p-3 bg-green-50 rounded-xl">
          <p className="text-sm text-green-600">
            🎉 Awesome toppings! Your ice cream is getting more delicious!
          </p>
        </div>
      )}

      <div className="text-center mt-4 p-4 bg-yellow-50 rounded-xl">
        <p className="text-sm text-yellow-600">
          💡 <strong>Tip:</strong> You can skip toppings if you want to keep it
          simple!
        </p>
      </div>
    </div>
  );
}
