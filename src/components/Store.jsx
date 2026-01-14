import { useState, useEffect } from "react";
import User from "../Models/Users";

// Initial items with image paths instead of 3D components
const initialItems = [
  {
    id: "lily",
    name: "Lily",
    price: 500,
    image: "/assets/store/lily.png",
    description: "A premium avatar for your virtual world.",
  },
  {
    id: "tony",
    name: "Tony",
    price: 500,
    image: "/assets/store/tony.png",
    description: "A premium avatar for your virtual world.",
  },
  {
    id: "room1",
    name: "Basic Room",
    price: 0,
    image: "/assets/store/room1.png",
    description: "Your default isometric room.",
  },
  {
    id: "room2",
    name: "Cute Room",
    price: 100,
    image: "/assets/store/room2.png",
    description: "A cozy, cute isometric room upgrade.",
  },
  {
    id: "pet1",
    name: "Dog",
    price: 200,
    image: "/assets/store/pet2.png",
    description: "A loyal dog companion.",
  },
  {
    id: "pet2",
    name: "Cat",
    price: 200,
    image: "/assets/store/pet1.png",
    description: "An adorable feline friend.",
  },
  {
    id: "car",
    name: "Car",
    price: 200,
    image: "/assets/store/car.png",
    description: "A stylish ride for your virtual world.",
  },
];

export default function Store({
  userId,
  coins,
  setCoins,
  onClose,
  purchaseItems,
  setPurchaseItems,
}) {
  const [items, setItems] = useState(() =>
    initialItems.map((item) => ({
      ...item,
      owned: purchaseItems[item.id] || false,
    }))
  );
  const [selectedItem, setSelectedItem] = useState(null);

  // Update owned status of items when purchaseItems change
  useEffect(() => {
    setItems((prevItems) =>
      prevItems.map((item) => ({
        ...item,
        owned: purchaseItems[item.id] || false,
      }))
    );
  }, [purchaseItems]);

  // Update selected item with new owned status when items list changes
  useEffect(() => {
    if (selectedItem) {
      const updated = items.find((i) => i.id === selectedItem.id);
      if (updated) setSelectedItem(updated);
    }
  }, [items, selectedItem]);

  const handleBuy = async () => {
    if (!selectedItem || selectedItem.owned || coins < selectedItem.price)
      return;

    const newCoins = coins - selectedItem.price;

    // Update local owned status immediately
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === selectedItem.id ? { ...item, owned: true } : item
      )
    );

    // Update parent state
    setPurchaseItems((prev) => ({
      ...prev,
      [selectedItem.id]: true,
    }));
    setCoins(newCoins);

    // 🔄 Update Firestore
    try {
      const user = new User(userId);
      await user.update({
        [`purchaseItems.${selectedItem.id}`]: true,
      });
    } catch (error) {
      console.error("❌ Failed to update coins or item in Firestore:", error);
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-b from-blue-100 to-gray-50 text-gray-900 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-blue-300 bg-blue-50 shadow-sm flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-blue-700">
          <span>🛒</span>
          <span>3D Store</span>
        </h2>
        <div className="flex items-center gap-4">
          <img
            src="/assets/coin.png"
            alt="coin"
            className="w-14 h-14 object-contain"
          />
          <span className="text-3xl font-bold text-blue-700 drop-shadow-lg">
            {coins}
          </span>
          <img
            src="/assets/game-menu/back.png"
            alt="Back to Start"
            onClick={onClose}
            className="w-10 cursor-pointer hover:scale-105 transition-transform duration-300"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Items */}
        <div className="flex-[3] grid grid-cols-2 gap-6 p-6 overflow-y-auto bg-white rounded-r-3xl shadow-lg">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`flex flex-col cursor-pointer rounded-2xl border-4 transition-all shadow-md bg-gradient-to-br ${
                selectedItem?.id === item.id
                  ? "from-blue-300 to-blue-100 border-blue-500 ring-4 ring-blue-300"
                  : "from-gray-100 to-white border-gray-300 hover:border-blue-400 hover:shadow-lg"
              }`}
              style={{ height: "500px" }}
            >
              <div className="flex-1 relative p-2 flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  className="max-h-64 object-contain rounded-t-xl"
                />
              </div>
              <div className="mb-4 rounded-b-2xl px-4">
                <div className="bg-white rounded-2xl border border-gray-200 w-full p-4 shadow-sm box-border">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-lg text-gray-900 truncate">
                      {item.name}
                    </p>
                    {!item.owned ? (
                      <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-full text-yellow-500 font-semibold text-sm">
                        <img
                          src="/assets/coin.png"
                          alt="coin"
                          className="w-5 h-5 object-contain"
                        />
                        {item.price}
                      </div>
                    ) : (
                      <p className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full">
                        ✅ Owned
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Panel - Item Details */}
        <div className="w-full md:w-80 lg:w-96 bg-gradient-to-b from-white to-blue-50 p-6 overflow-y-auto border-t md:border-t-0 md:border-l border-blue-300 shadow-inner flex flex-col rounded-l-3xl">
          {selectedItem ? (
            <div className="flex flex-col h-full gap-6">
              <div>
                <h3 className="text-3xl font-extrabold text-blue-900 mb-3">
                  {selectedItem.name}
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-center justify-between p-4 bg-blue-100 rounded-lg">
                  <span className="font-semibold text-lg text-blue-800">
                    Price:
                  </span>
                  <span className="text-xl font-extrabold text-yellow-600 flex items-center gap-1">
                    <img
                      src="/assets/coin.png"
                      alt="coin"
                      className="w-14 h-14 object-contain"
                    />
                    {selectedItem.price}
                  </span>
                </div>
                <div className="p-4 bg-white rounded-lg border border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold text-lg text-blue-700">
                      Your Balance
                    </span>
                    <span className="font-semibold text-lg flex items-center gap-1 text-yellow-700">
                      <img
                        src="/assets/coin.png"
                        alt="coin"
                        className="w-14 h-14 object-contain"
                      />
                      {coins}
                    </span>
                  </div>
                  <div
                    className={`text-center py-2 rounded font-semibold text-lg ${
                      selectedItem.owned
                        ? "text-green-700"
                        : coins >= selectedItem.price
                        ? "text-green-700"
                        : "text-red-600"
                    }`}
                  >
                    {selectedItem.owned
                      ? "You already own this item"
                      : coins >= selectedItem.price
                      ? "You can afford this!"
                      : "Not enough coins"}
                  </div>
                </div>
              </div>

              <div className="mt-auto pt-4">
                <button
                  onClick={handleBuy}
                  disabled={selectedItem.owned || coins < selectedItem.price}
                  className={`w-full px-4 py-4 text-white text-lg font-semibold rounded-lg transition-all shadow-md ${
                    selectedItem.owned
                      ? "bg-green-600 cursor-not-allowed"
                      : coins >= selectedItem.price
                      ? "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  {selectedItem.owned
                    ? "✅ Already Owned"
                    : coins >= selectedItem.price
                    ? `Purchase ${selectedItem.name}`
                    : "Insufficient Funds"}
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center p-6 max-w-md text-blue-600">
                <div className="text-6xl mb-4">🛍️</div>
                <h3 className="text-2xl font-semibold mb-2">Select an Item</h3>
                <p className="text-lg">
                  Click on an item from the collection to view details and make
                  a purchase.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
