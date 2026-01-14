import { useState } from "react";
import { ConeSelector } from "./iceCream/ConeSelector";
import { FlavorSelector } from "./iceCream/FlavorSelector";
import { ToppingsSelector } from "./iceCream/ToppingsSelector";
import { SauceSelector } from "./iceCream/SauceSelector";
import { IceCreamDisplay } from "./iceCream/IceCreamDisplay";
import { IceCreamCharacter } from "./iceCream/IceCreamCharacter";

export default function IceCreamGame({ coins, setCoins, onClose }) {
  // Helper function for reward messages
  function getCoinRewardMessage(coins) {
    if (coins >= 30) return "Wow! That's a premium creation!";
    if (coins >= 20) return "Excellent combination!";
    if (coins >= 15) return "Great job! Sweetie loves it!";
    return "Nice simple creation!";
  }

  const [currentStep, setCurrentStep] = useState(0);
  const [iceCream, setIceCream] = useState({
    cone: "",
    flavors: [],
    toppings: [],
    sauces: [],
  });
  const [isComplete, setIsComplete] = useState(false);
  const [showCharacter, setShowCharacter] = useState(false);
  const [activeSauce, setActiveSauce] = useState(null);
  const [coinsEarned, setCoinsEarned] = useState(0);

  const steps = [
    { title: "Choose Your Cone! 🧇", component: ConeSelector },
    { title: "Pick Your Flavors! 🍨", component: FlavorSelector },
    { title: "Add Some Toppings! ✨", component: ToppingsSelector },
    { title: "Drizzle Some Sauce! 🍯", component: SauceSelector },
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate and award coins when ice cream is complete
      const earnedCoins = calculateCoinsEarned();
      setCoinsEarned(earnedCoins);
      setCoins((prev) => prev + earnedCoins);
      setIsComplete(true);
      setTimeout(() => setShowCharacter(true), 1000);
    }
  };

  const calculateCoinsEarned = () => {
    // Base reward for completing an ice cream
    let coins = 10;

    // Bonus for each flavor (more flavors = more coins)
    coins += iceCream.flavors.length * 5;

    // Bonus for toppings
    coins += iceCream.toppings.length * 3;

    // Bonus for sauces
    coins += iceCream.sauces.length * 2;

    return coins;
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIceCream({
      cone: "",
      flavors: [],
      toppings: [],
      sauces: [],
    });
    setIsComplete(false);
    setShowCharacter(false);
    setActiveSauce(null);
    setCoinsEarned(0);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return iceCream.cone !== "";
      case 1:
        return iceCream.flavors.length > 0;
      case 2:
        return true;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const CurrentStepComponent = steps[currentStep]?.component;

  if (isComplete) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 p-4 overflow-y-auto">
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border p-6 md:p-8 text-center bg-white/95 backdrop-blur-sm border-4 border-purple-300 shadow-2xl">
            {/* Top right coins and back button */}
            <div className="absolute top-4 right-4 flex items-center gap-3">
              <div className="flex items-center gap-2 bg-blue-50/80 px-3 py-2 rounded-full border border-blue-200">
                <img
                  src="/assets/coin.png"
                  alt="coin"
                  className="w-8 h-8 object-contain"
                />
                <span className="text-xl font-bold text-blue-800">{coins}</span>
              </div>
              <button
                onClick={onClose}
                className="bg-blue-50/80 p-2 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors"
              >
                <img
                  src="/assets/game-menu/back.png"
                  alt="Back to Start"
                  className="w-6 h-6"
                />
              </button>
            </div>

            <div className="mb-6 pt-6">
              <h1 className="text-4xl md:text-5xl mb-4 animate-pulse">
                🎉 AMAZING ICE CREAM! 🎉
              </h1>
              <p className="text-xl md:text-2xl text-purple-600 mb-2">
                You created the most delicious ice cream ever!
              </p>
              <p className="text-lg text-gray-600">
                Time for the taste test...
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 items-center mb-6">
              <div className="order-1">
                <IceCreamDisplay iceCream={iceCream} showConfetti={true} />
              </div>

              <div className="order-2">
                {showCharacter ? (
                  <IceCreamCharacter />
                ) : (
                  <div className="h-40 flex items-center justify-center">
                    <div className="text-4xl animate-bounce">👀</div>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {/* Coin reward notification */}
              <div className="p-4 bg-gradient-to-r from-yellow-100 to-yellow-200 rounded-2xl border-2 border-yellow-300 animate-bounce">
                <div className="flex items-center justify-center gap-2">
                  <img src="/assets/coin.png" alt="Coins" className="w-8 h-8" />
                  <h3 className="text-xl text-yellow-800">
                    +{coinsEarned} Coins Earned!
                  </h3>
                </div>
                <p className="text-yellow-700 mt-1">
                  {getCoinRewardMessage(coinsEarned)}
                </p>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl border-2 border-green-300">
                <h3 className="text-lg md:text-xl text-green-700 mb-2">
                  🏆 Ice Cream Master Achievement Unlocked! 🏆
                </h3>
                <p className="text-green-600">
                  You've created a masterpiece that even our expert taste tester
                  loves!
                </p>
              </div>

              <button
                onClick={handleReset}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white text-xl md:text-2xl px-8 py-4 md:px-12 md:py-6 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                🍦 Create Another Masterpiece! 🍦
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50 overflow-y-auto">
      {/* Top right coins and back button */}
      <div className="absolute top-4 right-4 flex items-center gap-3 z-10">
        <div className="flex items-center gap-2 bg-blue-50/80 px-3 py-2 rounded-full border border-blue-200">
          <img
            src="/assets/coin.png"
            alt="coin"
            className="w-8 h-8 object-contain"
          />
          <span className="text-xl font-bold text-blue-800">{coins}</span>
        </div>
        <button
          onClick={onClose}
          className="bg-blue-50/80 p-2 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors"
        >
          <img
            src="/assets/game-menu/back.png"
            alt="Back to Start"
            className="w-6 h-6"
          />
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-4xl">
          <div className="text-center mb-4 md:mb-6">
            <h1 className="text-black text-3xl md:text-5xl mb-3">
              🍦 Sweetie's Ice Cream Parlor 🍦
            </h1>
            <p className="text-xl md:text-2xl text-purple-600">
              Create your dream ice cream with Sweetie!
            </p>
            <p className="text-lg text-gray-600 mt-2">
              She'll taste-test it when you're done! 👩‍🍳
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="order-2 lg:order-1">
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border p-4 md:p-6 bg-white/95 backdrop-blur-sm border-4 border-purple-300 shadow-xl">
                <h2 className="text-2xl md:text-3xl text-center mb-4 md:mb-6 text-purple-700">
                  🎨 Your Ice Cream Creation
                </h2>
                <IceCreamDisplay
                  iceCream={iceCream}
                  activeSauce={activeSauce}
                  onBottleAnimationComplete={() => setActiveSauce(null)}
                />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border p-4 md:p-6 bg-white/95 backdrop-blur-sm border-4 border-purple-300 shadow-xl">
                <div className="mb-4 md:mb-6">
                  <div className="flex justify-between items-center mb-3 md:mb-4">
                    <h2 className="text-2xl md:text-3xl text-purple-700">
                      {steps[currentStep].title}
                    </h2>
                    <div className="text-base md:text-lg bg-purple-200 px-3 py-1 md:px-4 md:py-2 rounded-full border-2 border-purple-300">
                      Step {currentStep + 1} of {steps.length}
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3 md:h-4 border-2 border-gray-300">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-500 h-full rounded-full transition-all duration-500 relative overflow-hidden"
                      style={{
                        width: `${((currentStep + 1) / steps.length) * 100}%`,
                      }}
                    >
                      <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {CurrentStepComponent && (
                  <CurrentStepComponent
                    iceCream={iceCream}
                    setIceCream={setIceCream}
                    activeSauce={activeSauce}
                    setActiveSauce={setActiveSauce}
                  />
                )}

                <div className="flex justify-between gap-4 mt-6 md:mt-8">
                  <button
                    onClick={handlePrevious}
                    disabled={currentStep === 0}
                    className="px-4 py-3 md:px-8 md:py-4 text-lg md:text-xl rounded-2xl border-3 border-gray-400 hover:border-purple-400 disabled:opacity-50 transition-colors"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-4 py-3 md:px-8 md:py-4 text-lg md:text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {currentStep === steps.length - 1
                      ? "🎉 Let Sweetie Taste It! 🎉"
                      : "Next →"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
