const coneOptions = [
  { id: "waffle", name: "Waffle Cone", emoji: "🧇", color: "bg-orange-200" },
  { id: "sugar", name: "Sugar Cone", emoji: "🍦", color: "bg-yellow-200" },
  { id: "cake", name: "Cake Cone", emoji: "🎂", color: "bg-pink-200" },
  { id: "cup", name: "Cup", emoji: "🥤", color: "bg-blue-200" },
];

export function ConeSelector({ iceCream, setIceCream }) {
  const selectCone = (coneId) => {
    setIceCream({ ...iceCream, cone: coneId });
  };

  return (
    <div className="space-y-4">
      <p className="text-center text-lg text-gray-600 mb-6">
        Pick the perfect base for your ice cream! 🏠
      </p>

      <div className="grid grid-cols-2 gap-4">
        {coneOptions.map((cone) => (
          <button
            key={cone.id}
            onClick={() => selectCone(cone.id)}
            variant={iceCream.cone === cone.id ? "default" : "outline"}
            className={`
              h-24 flex flex-col items-center justify-center text-lg rounded-2xl border-3 transition-all duration-200
              ${
                iceCream.cone === cone.id
                  ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white border-purple-400 scale-105 shadow-lg"
                  : `${cone.color} hover:scale-105 border-gray-300 hover:border-purple-400`
              }
            `}
          >
            <div className="text-3xl mb-1">{cone.emoji}</div>
            <div className="text-sm">{cone.name}</div>
          </button>
        ))}
      </div>

      <div className="text-center mt-6 p-4 bg-blue-50 rounded-xl">
        <p className="text-sm text-blue-600">
          💡 <strong>Tip:</strong> Choose what will hold your delicious ice
          cream!
        </p>
      </div>
    </div>
  );
}
