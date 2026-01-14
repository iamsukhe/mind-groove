import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";
import { useState } from "react";

import Avatar from "./Avatar";
import AvatarOne from "./store/AvatarOne";
import AvatarTwo from "./store/AvatarTwo";

export default function AvatarCustomizer({
  characterColors,
  setCharacterColors,
  onSave,
  coins,
  setCoins,
  chooseAvatar,
  setChooseAvatar,
  purchaseItems,
}) {
  const [selectedAvatar, setSelectedAvatar] = useState("Sam");
  const [isSaving, setIsSaving] = useState(false);

  const [tempColors, setTempColors] = useState({
    Sam: {
      hair: characterColors.sam.hairColor,
      shirt: characterColors.sam.shirtColor,
      pants: characterColors.sam.pantsColor,
    },
    Tony: {
      hat: characterColors.tony.hatColor,
    },
    Lily: {
      hat: characterColors.lily.hatColor,
    },
  });

  const [changedColors, setChangedColors] = useState({
    Sam: { hair: false, shirt: false, pants: false },
    Tony: { hat: false },
    Lily: { hat: false },
  });

  const isAvatarPurchased = (avatarName) => {
    switch (avatarName) {
      case "Tony":
        return purchaseItems.tony;
      case "Lily":
        return purchaseItems.lily;
      default:
        return true;
    }
  };

  const handleColorChange = (type, value) => {
    const current = selectedAvatar;

    setTempColors((prev) => ({
      ...prev,
      [current]: {
        ...prev[current],
        [type]: value,
      },
    }));

    const originalColor =
      current === "Sam"
        ? type === "hair"
          ? characterColors.sam.hairColor
          : type === "shirt"
          ? characterColors.sam.shirtColor
          : characterColors.sam.pantsColor
        : characterColors[current.toLowerCase()].hatColor;

    setChangedColors((prev) => ({
      ...prev,
      [current]: {
        ...prev[current],
        [type]: value !== originalColor,
      },
    }));
  };

  const handleSave = async () => {
    const current = selectedAvatar;
    const pendingChanges = Object.values(changedColors[current]).filter(
      Boolean
    ).length;

    if (pendingChanges === 0) {
      onSave(current);
      return;
    }

    if (coins < pendingChanges) {
      alert(`You need ${pendingChanges} coins to save these changes!`);
      return;
    }

    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    setCharacterColors((prev) => {
      const updated = { ...prev };

      if (current === "Sam") {
        if (changedColors[current].hair)
          updated.sam.hairColor = tempColors[current].hair;
        if (changedColors[current].shirt)
          updated.sam.shirtColor = tempColors[current].shirt;
        if (changedColors[current].pants)
          updated.sam.pantsColor = tempColors[current].pants;
      } else {
        if (changedColors[current].hat)
          updated[current.toLowerCase()].hatColor = tempColors[current].hat;
      }

      return updated;
    });

    setCoins(coins - pendingChanges);

    setChangedColors((prev) => ({
      ...prev,
      [current]: Object.fromEntries(
        Object.keys(prev[current]).map((key) => [key, false])
      ),
    }));

    setIsSaving(false);
    onSave(current);
  };

  const renderSelectedAvatar = () => {
    if (!isAvatarPurchased(selectedAvatar)) {
      return (
        <group position={[0, 1, 0]}>
          <mesh>
            <boxGeometry args={[1, 2, 1]} />
            <meshStandardMaterial color="#cccccc" />
          </mesh>
          <Text
            position={[0, 2, 0]}
            fontSize={0.5}
            color="#ff0000"
            anchorX="center"
            anchorY="middle"
          >
            LOCKED
          </Text>
        </group>
      );
    }

    const currentColors = tempColors[selectedAvatar];

    const props = {
      castShadow: true,
      receiveShadow: true,
      isMoving: false,
    };

    switch (selectedAvatar) {
      case "Tony":
        return (
          <AvatarOne
            {...props}
            position={[0, 0.2, 0]}
            scale={1.5}
            hatColor={currentColors.hat}
          />
        );
      case "Lily":
        return (
          <AvatarTwo
            {...props}
            position={[0, 0.4, 0]}
            scale={1.5}
            hatColor={currentColors.hat}
          />
        );
      default:
        return (
          <Avatar
            {...props}
            position={[0, 0, 0]}
            hairColor={currentColors.hair}
            shirtColor={currentColors.shirt}
            pantsColor={currentColors.pants}
          />
        );
    }
  };

  const getPartIcon = (part) => {
    switch (part) {
      case "hair":
        return "✂️";
      case "shirt":
        return "👕";
      case "pants":
        return "👖";
      case "hat":
        return "🧢";
      default:
        return "🎨";
    }
  };

  const avatarDescriptions = {
    Sam: "Default customizable avatar",
    Tony: "Stylish male avatar with hat",
    Lily: "Elegant female avatar with hat",
  };

  return (
    <div className="w-screen h-screen flex bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 text-gray-900 relative overflow-hidden">
      {/* Coin display + Back */}
      <div className="absolute top-4 right-4 flex items-center gap-4 bg-white bg-opacity-90 px-4 py-2 rounded-full shadow-lg z-10 backdrop-blur-sm border border-gray-200">
        <div className="flex items-center gap-2">
          <img
            src="/assets/coin.png"
            alt="coin"
            className="w-8 h-8 animate-bounce"
          />
          <span className="text-xl font-bold text-amber-600">{coins}</span>
        </div>
        <img
          src="/assets/game-menu/back.png"
          alt="Back to Start"
          onClick={onSave}
          className="w-10 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Avatar selection */}
      <div className="absolute top-4 left-4 z-10">
        <div className="flex gap-3 mb-3">
          {["Sam", "Tony", "Lily"].map((name) => {
            const isPurchased = isAvatarPurchased(name);
            return (
              <button
                key={name}
                onClick={() => isPurchased && setSelectedAvatar(name)}
                disabled={!isPurchased}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 ${
                  selectedAvatar === name
                    ? "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg"
                    : !isPurchased
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-white text-gray-700 shadow-md hover:shadow-lg"
                } ${isPurchased ? "hover:scale-105 active:scale-95" : ""}`}
              >
                {!isPurchased ? `🔒 ${name}` : name}
              </button>
            );
          })}
        </div>

        <div className="bg-white bg-opacity-90 p-3 rounded-xl shadow-md backdrop-blur-sm border border-gray-200 max-w-xs">
          <p className="text-sm text-gray-600 mb-2">
            {avatarDescriptions[selectedAvatar]}
            {!isAvatarPurchased(selectedAvatar) && (
              <span className="block mt-1 text-amber-600 font-medium">
                🔒 Locked - Purchase in store to unlock
              </span>
            )}
          </p>

          {chooseAvatar === selectedAvatar ? (
            <button
              disabled
              className="w-full px-4 py-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold shadow-md flex items-center justify-center gap-2"
            >
              <span>✓</span> Current Avatar
            </button>
          ) : (
            <button
              onClick={() => setChooseAvatar(selectedAvatar)}
              disabled={!isAvatarPurchased(selectedAvatar)}
              className={`w-full px-4 py-2 rounded-xl font-semibold shadow-md transition-all duration-200 flex items-center justify-center gap-2 ${
                isAvatarPurchased(selectedAvatar)
                  ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white hover:shadow-lg hover:scale-[1.02] active:scale-95"
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
              }`}
            >
              {isAvatarPurchased(selectedAvatar) ? (
                <>
                  <span>👤</span> Select This Avatar
                </>
              ) : (
                "🔒 Locked"
              )}
            </button>
          )}
        </div>
      </div>

      {/* Canvas Area */}
      <div className="w-1/2 h-full relative">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100 to-transparent opacity-30 pointer-events-none"></div>
        <Canvas
          shadows
          camera={{ position: [0, 1.5, 4], fov: 60 }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.6} />
          <directionalLight
            castShadow
            position={[5, 10, 5]}
            intensity={1}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-5, 5, 5]} intensity={0.5} color="#f0f" />
          <pointLight position={[5, 5, -5]} intensity={0.5} color="#0ff" />
          <mesh
            receiveShadow
            position={[0, -1, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[20, 20]} />
            <shadowMaterial opacity={0.3} />
          </mesh>
          <OrbitControls
            target={[0, 1, 0]}
            enablePan={false}
            minDistance={2}
            maxDistance={10}
          />
          {renderSelectedAvatar()}
        </Canvas>
      </div>

      {/* Customization Panel */}
      {isAvatarPurchased(selectedAvatar) ? (
        <div className="w-1/2 h-full flex items-center justify-center p-8">
          <div className="space-y-6 w-full max-w-md bg-white bg-opacity-90 p-8 rounded-3xl shadow-2xl backdrop-blur-sm border border-gray-200">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-1">
                Avatar Customizer
              </h2>
              <p className="text-gray-500">
                Personalize your character's appearance
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {Object.keys(tempColors[selectedAvatar]).map((part) => (
                <div
                  key={part}
                  className="bg-gray-50 p-4 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <label className="flex items-center gap-2 font-semibold text-lg mb-3 text-gray-700">
                    <span className="text-xl">{getPartIcon(part)}</span>
                    <span className="capitalize">{part}</span>
                    {changedColors[selectedAvatar][part] && (
                      <span className="ml-auto text-xs px-2 py-1 bg-amber-100 text-amber-800 rounded-full">
                        1 coin
                      </span>
                    )}
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="color"
                      value={tempColors[selectedAvatar][part]}
                      onChange={(e) => handleColorChange(part, e.target.value)}
                      className={`w-12 h-12 rounded-lg cursor-pointer border-2 transition-all hover:scale-105`}
                    />
                    <input
                      type="text"
                      value={tempColors[selectedAvatar][part]}
                      onChange={(e) => handleColorChange(part, e.target.value)}
                      className="text-white w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`mt-4 p-4 rounded-xl ${
                Object.values(changedColors[selectedAvatar]).filter(Boolean)
                  .length > 0
                  ? "bg-blue-50 border border-blue-200"
                  : "bg-gray-50 border border-gray-200"
              }`}
            >
              <p className="text-center font-medium text-gray-700">
                {Object.values(changedColors[selectedAvatar]).filter(Boolean)
                  .length > 0 ? (
                  <>
                    You have{" "}
                    <span className="font-bold text-blue-600">
                      {
                        Object.values(changedColors[selectedAvatar]).filter(
                          Boolean
                        ).length
                      }
                    </span>{" "}
                    change(s) pending.
                    <span className="block mt-1">
                      Cost:{" "}
                      <span className="font-bold text-amber-600">
                        {
                          Object.values(changedColors[selectedAvatar]).filter(
                            Boolean
                          ).length
                        }{" "}
                        coin(s)
                      </span>
                    </span>
                  </>
                ) : (
                  "No unsaved changes"
                )}
              </p>
            </div>

            <button
              onClick={handleSave}
              disabled={
                coins <
                  Object.values(changedColors[selectedAvatar]).filter(Boolean)
                    .length || isSaving
              }
              className={`mt-4 w-full px-6 py-3 text-white font-bold rounded-xl shadow-lg transition-all duration-300 ${
                coins >=
                  Object.values(changedColors[selectedAvatar]).filter(Boolean)
                    .length && !isSaving
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 hover:shadow-xl hover:scale-[1.02]"
                  : "bg-gray-400 cursor-not-allowed"
              } active:scale-95 flex items-center justify-center gap-2`}
            >
              {isSaving ? (
                <>
                  <svg
                    className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Saving...
                </>
              ) : (
                "💾 Save & Return to World"
              )}
            </button>
          </div>
        </div>
      ) : (
        <div className="w-1/2 h-full flex items-center justify-center p-8">
          <div className="w-full max-w-md bg-white bg-opacity-90 p-8 rounded-3xl shadow-2xl backdrop-blur-sm border border-gray-200 text-center">
            <div className="text-6xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Avatar Locked
            </h2>
            <p className="text-gray-600 mb-6">
              Purchase this avatar in the store to unlock customization options
            </p>
            <button
              onClick={onSave}
              className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-95"
            >
              Return to Store
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
