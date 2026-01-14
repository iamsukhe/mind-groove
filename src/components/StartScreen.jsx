import { useState, useEffect } from "react";
import { Howl, Howler } from "howler";
import Cookies from "js-cookie";
import User from "../Models/Users";

function StartScreen({
  onStart,
  fadeOut,
  isNight,
  setIsNight,
  isRaining,
  setIsRaining,
  userId,
  setUserId,
  setGlobalUser,
  isMuted,
  setIsMuted,
}) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showSettings, setShowSettings] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const [currentGuideStep, setCurrentGuideStep] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [hasCheckedCookies, setHasCheckedCookies] = useState(false);
  const [userIdError, setUserIdError] = useState(null);
  const [isCheckingUser, setIsCheckingUser] = useState(false);

  // Check for user ID cookie when component mounts
  useEffect(() => {
    const savedUserId = Cookies.get("userId");
    if (savedUserId) {
      setUserId(savedUserId);
      setShowGuide(false);
    } else {
      setShowGuide(true);
    }
    setHasCheckedCookies(true);
  }, [setUserId]);

  // Save user ID to cookies whenever it changes
  useEffect(() => {
    if (userId) {
      Cookies.set("userId", userId, { expires: 365 });
    }
  }, [userId]);

  // Guide steps
  const guideSteps = [
    {
      title: "Welcome to Our Web World!",
      content:
        "This is a safe and fun space for you to learn and explore! Ask a grown-up if you're unsure about anything.",
      note: "Parent Tip: Explore the interface together with your child for better understanding.",
      image: "/assets/guide/welcome.png",
    },
    {
      title: "Navigation Basics",
      content:
        "Tap the buttons to move around. The play button starts the game. The gear icon opens settings.",
      note: "Teacher Tip: Show how to use buttons before letting students try on their own.",
      image: "/assets/guide/navigation.png",
    },
    {
      title: "Sound and Volume",
      content:
        "You can turn sounds on or off and change how loud they are. Set it to a level that's comfy for your ears.",
      note: "Parent Tip: Adjust the sound to suit your child's sensory needs.",
      image: "/assets/guide/sound.png",
    },
    {
      title: "Weather and Time",
      content:
        "Try sunny or rainy. Choose day or night. These change how the world looks and sounds.",
      note: "Educational Tip: Use this to talk about real weather and day-night changes.",
      image: "/assets/guide/weather.png",
    },
    {
      title: "Explore Safely",
      content:
        "Take breaks every 20-30 minutes. If something is confusing, ask a grown-up for help.",
      note: "Safety Tip: Remind children not to share personal info online.",
      image: "/assets/guide/safety.png",
    },
    {
      title: "Learning Goals",
      content:
        "This world helps you learn new things like thinking, solving problems, and using computers.",
      note: "Educational Value: Supports creative and digital learning.",
      image: "/assets/guide/learning.png",
    },
    {
      title: "Let's Get Ready!",
      content:
        "Now you're all set! Please enter your User ID below. Ask your parent or teacher to help.",
      note: "Final Tip: Use a unique ID per child to save progress and personalize learning.",
      image: "/assets/guide/ready.png",
    },
  ];

  // Preload all images
  useEffect(() => {
    const imageUrls = [
      "/assets/home/settings-board.png",
      "/assets/home/sound-on.png",
      "/assets/home/sound-off.png",
      "/assets/home/back.png",
      "/assets/guide/welcome.png",
      "/assets/guide/navigation.png",
      "/assets/guide/sound.png",
      "/assets/guide/weather.png",
      "/assets/guide/safety.png",
      "/assets/guide/learning.png",
      "/assets/guide/ready.png",
      "/assets/guide/next.png",
      "/assets/guide/prev.png",
      "/assets/guide/close.png",
    ];

    const loadImage = (url) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve(url);
        img.onerror = () => reject(url);
      });
    };

    Promise.all(imageUrls.map(loadImage))
      .then(() => setImagesLoaded(true))
      .catch((error) => console.log("Failed to load images", error));
  }, []);

  // Lock scroll when guide is open
  useEffect(() => {
    if (showGuide) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.height = "100%";
      document.body.style.top = "0";
      document.body.style.left = "0";
      document.body.style.touchAction = "none";
      document.body.style.webkitOverflowScrolling = "none";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.height = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.touchAction = "";
      document.body.style.webkitOverflowScrolling = "";
    };
  }, [showGuide]);

  // Prevent default touch behavior
  useEffect(() => {
    const preventDefault = (e) => {
      if (showSettings || showGuide) {
        e.preventDefault();
      }
    };

    const options = { passive: false };
    document.addEventListener("touchmove", preventDefault, options);
    document.addEventListener("wheel", preventDefault, options);
    document.addEventListener("scroll", preventDefault, options);

    return () => {
      document.removeEventListener("touchmove", preventDefault);
      document.removeEventListener("wheel", preventDefault);
      document.removeEventListener("scroll", preventDefault);
    };
  }, [showSettings, showGuide]);

  // Sound setup
  const clickSound = new Howl({
    src: ["/assets/audio/click.mp3"],
    volume,
  });

  const handleMouseMove = (e) => {
    setMousePosition({
      x: e.clientX / window.innerWidth - 0.5,
      y: e.clientY / window.innerHeight - 0.5,
    });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const handleStartClick = () => {
    clickSound.play();
    onStart();
  };

  const handleSettingsClick = () => {
    clickSound.play();
    setShowSettings((prev) => !prev);
  };

  const handleMenuClick = () => {
    clickSound.play();
    setShowGuide(true);
    setCurrentGuideStep(userId ? 0 : guideSteps.length - 1);
  };

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    Howler.mute(newMute);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    Howler.volume(newVolume);
  };

  const adjustVolume = (amount) => {
    clickSound.play();
    const newVolume = Math.min(1, Math.max(0, volume + amount));
    setVolume(newVolume);
    Howler.volume(newVolume);
  };

  const nextGuideStep = () => {
    clickSound.play();
    setCurrentGuideStep((prev) => Math.min(prev + 1, guideSteps.length - 1));
  };

  const prevGuideStep = () => {
    clickSound.play();
    setCurrentGuideStep((prev) => Math.max(prev - 1, 0));
  };

  const closeGuide = () => {
    clickSound.play();
    setShowGuide(false);
  };

  const handleUserIdSubmit = async () => {
    // NEW: if user already set (cookie or state), just close
    if (userId && String(userId).trim() !== "") {
      closeGuide();
      return;
    }

    const inputValue = document.getElementById("user-id")?.value?.trim();

    if (!inputValue || inputValue === "") {
      setUserIdError("Please enter a valid User ID");
      return;
    }

    setIsCheckingUser(true);
    setUserIdError(null);

    try {
      // Fetch user data
      const user = await User.fetch(inputValue);

      if (!user) {
        setUserIdError(
          "User not found. Please check your ID or create a new one."
        );
        setIsCheckingUser(false);
        return;
      }
      // If user exists, set the global user state
      setGlobalUser(
        new User(
          user.userId,
          user.name,
          user.ageGroup,
          user.coins,
          user.emotion,
          user.emotionDate,
          user.purchaseItems,
          user.routine,
          user.selectedAvatar,
          user.avatarCustomization
        )
      );

      // Set the userId in the component state and cookies
      setUserId(inputValue);
      Cookies.set("userId", inputValue, { expires: 365 });
      // Close the guide
      closeGuide();
      setIsCheckingUser(false);
    } catch (error) {
      setIsCheckingUser(false);
      console.error("Error fetching user:", error);
      setUserIdError("An error occurred. Please try again.");
    }
  };

  return (
    <div
      className={`w-screen h-screen flex flex-col items-center justify-center gap-4 text-center overflow-hidden relative transition-opacity duration-1000 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background */}
      <div
        className="fixed top-0 left-0 w-full h-full"
        style={{
          backgroundImage: "url('/assets/home/backdrop.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          transform: `translate(${mousePosition.x * 20}px, ${
            mousePosition.y * 20
          }px)`,
          filter: `
            blur(${Math.abs(mousePosition.x) * 0.5}px)
            drop-shadow(0 0 10px rgba(0,0,0,0.3))
          `,
          transition: "transform 0.3s ease-out, filter 0.3s ease-out",
          zIndex: -1,
          willChange: "transform",
        }}
      />

      {/* Main content */}
      <div className="flex flex-col items-center z-10 px-4">
        <img
          src="/assets/home/logo.png"
          alt="Logo"
          className="w-full max-w-[32rem] md:max-w-[36rem] mb-4 md:mb-6"
        />
        <img
          src="/assets/home/play.png"
          alt="Start Game"
          onClick={handleStartClick}
          className="w-28 md:w-36 cursor-pointer hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Bottom Left - Menu */}
      <img
        src="/assets/home/menu.png"
        alt="Menu"
        onClick={handleMenuClick}
        className="absolute bottom-4 left-4 w-24 md:w-28 lg:w-32 cursor-pointer hover:scale-110 transition-transform duration-300"
        style={{
          left: "max(1rem, env(safe-area-inset-left))",
          bottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
      />

      {/* Bottom Right - Settings */}
      <img
        src="/assets/home/setting.png"
        alt="Settings"
        onClick={handleSettingsClick}
        className="absolute bottom-4 right-4 w-24 md:w-28 lg:w-32 cursor-pointer hover:scale-110 transition-transform duration-300"
        style={{
          right: "max(1rem, env(safe-area-inset-right))",
          bottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
      />

      {/* Settings Board */}
      {showSettings && (
        <div className="fixed inset-0 flex items-center justify-center z-20 bg-black bg-opacity-50 overflow-hidden">
          <div className="relative w-full max-w-[38rem] h-auto aspect-[5/4] mx-4">
            {/* Settings Board background with loading state */}
            <div
              className={`absolute w-full h-full bg-no-repeat bg-cover bg-center pointer-events-none transition-opacity duration-300 ${
                imagesLoaded ? "opacity-100" : "opacity-0"
              }`}
              style={{
                backgroundImage: "url('/assets/home/settings-board.png')",
              }}
            ></div>

            {/* Loading placeholder */}
            {!imagesLoaded && (
              <div className="absolute w-full h-full bg-amber-900 bg-opacity-70 flex items-center justify-center">
                <div className="animate-pulse text-white">
                  Loading settings...
                </div>
              </div>
            )}

            {/* Settings Content - only show when images are loaded */}
            {imagesLoaded && (
              <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center pt-8 md:pt-12 px-4 md:px-8 z-10">
                {/* Sound Toggle with wooden text */}
                <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                  <span className="font-bold text-lg md:text-xl whitespace-nowrap wooden-text">
                    {isMuted ? "SOUND OFF" : "SOUND ON"}
                  </span>
                  <img
                    src={`/assets/home/${
                      isMuted ? "sound-off.png" : "sound-on.png"
                    }`}
                    alt="Sound Toggle"
                    onClick={toggleMute}
                    className="w-10 md:w-14 cursor-pointer hover:scale-110 transition-transform"
                  />
                </div>

                {/* Volume Slider with wooden text */}
                <div className="w-full flex flex-col items-center mb-4 md:mb-6">
                  <div className="relative w-full max-w-[90%] md:max-w-[80%] flex items-center gap-3 md:gap-4">
                    <label
                      htmlFor="volume-slider"
                      className="font-bold text-base md:text-lg whitespace-nowrap wooden-text"
                    >
                      VOLUME
                    </label>

                    {/* Minus button */}
                    <button
                      onClick={() => adjustVolume(-0.1)}
                      className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-amber-700 rounded-full border-2 border-amber-900 hover:scale-110 transition-transform"
                    >
                      <span className="text-white font-bold">-</span>
                    </button>

                    <div className="flex-1 relative">
                      <div className="h-3 md:h-4 w-full bg-amber-800 rounded-lg border-2 border-amber-900 shadow-inner">
                        <div
                          className="h-full bg-amber-600 rounded-l-lg border-r-2 border-amber-700"
                          style={{ width: `${volume * 100}%` }}
                        ></div>
                      </div>
                      <input
                        id="volume-slider"
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={volume}
                        onChange={handleVolumeChange}
                        className="absolute top-0 left-0 w-full h-3 md:h-4 opacity-0 cursor-pointer"
                      />
                      <div
                        className="absolute top-1/2 h-5 md:h-6 w-5 md:w-6 -translate-y-1/2 bg-amber-700 rounded-full border-2 border-amber-900 shadow-md transform hover:scale-125 transition-transform"
                        style={{
                          left: `${volume * 100}%`,
                          transform: "translateX(-50%) translateY(-50%)",
                        }}
                      ></div>
                    </div>

                    {/* Plus button */}
                    <button
                      onClick={() => adjustVolume(0.1)}
                      className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-amber-700 rounded-full border-2 border-amber-900 hover:scale-110 transition-transform"
                    >
                      <span className="text-white font-bold">+</span>
                    </button>
                  </div>
                </div>

                {/* Weather Selection */}
                <div className="w-full flex flex-col items-center mb-4 md:mb-6">
                  <div className="relative w-full max-w-[90%] md:max-w-[80%] flex items-center gap-3 md:gap-4">
                    <span className="font-bold text-base md:text-lg whitespace-nowrap wooden-text">
                      WEATHER
                    </span>
                    <div className="flex-1 flex justify-center gap-2 md:gap-4">
                      <button
                        onClick={() => setIsRaining(false)}
                        className={`px-3 py-1 md:px-4 md:py-2 rounded-lg border-2 ${
                          isRaining === false
                            ? "bg-amber-400 border-amber-700"
                            : "bg-amber-200 border-amber-400"
                        } hover:scale-105 transition-transform`}
                      >
                        <span className="font-bold">Sunny</span>
                      </button>
                      <button
                        onClick={() => setIsRaining(true)}
                        className={`px-3 py-1 md:px-4 md:py-2 rounded-lg border-2 ${
                          isRaining === true
                            ? "bg-amber-400 border-amber-700"
                            : "bg-amber-200 border-amber-400"
                        } hover:scale-105 transition-transform`}
                      >
                        <span className="font-bold">Rainy</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Time of Day Selection */}
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-full max-w-[90%] md:max-w-[80%] flex items-center gap-3 md:gap-4">
                    <span className="font-bold text-base md:text-lg whitespace-nowrap wooden-text">
                      TIME
                    </span>
                    <div className="flex-1 flex justify-center gap-2 md:gap-4">
                      <button
                        onClick={() => setIsNight(false)}
                        className={`px-3 py-1 md:px-4 md:py-2 rounded-lg border-2 ${
                          isNight === false
                            ? "bg-amber-400 border-amber-700"
                            : "bg-amber-200 border-amber-400"
                        } hover:scale-105 transition-transform`}
                      >
                        <span className="font-bold">Day</span>
                      </button>
                      <button
                        onClick={() => setIsNight(true)}
                        className={`px-3 py-1 md:px-4 md:py-2 rounded-lg border-2 ${
                          isNight === true
                            ? "bg-amber-400 border-amber-700"
                            : "bg-amber-200 border-amber-400"
                        } hover:scale-105 transition-transform`}
                      >
                        <span className="font-bold">Night</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Close Button - only show when images are loaded */}
            {imagesLoaded && (
              <div className="absolute bottom-12 md:bottom-20 left-0 w-full flex justify-center">
                <img
                  src="/assets/home/back.png"
                  alt="Close"
                  onClick={() => setShowSettings(false)}
                  className="w-10 md:w-12 cursor-pointer hover:scale-110 transition-transform z-10"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Guide Board */}
      {hasCheckedCookies && showGuide && (
        <div className="fixed inset-0 flex items-center justify-center z-30 bg-black bg-opacity-70">
          <div className="relative w-full max-w-[50rem] h-auto max-h-[90vh] aspect-[4/3] mx-4 bg-amber-100 rounded-xl border-8 border-amber-700 shadow-xl overflow-hidden">
            {/* Guide Content */}
            <div className="absolute inset-0 flex flex-col p-6 md:p-8">
              {/* Header */}
              <div className="text-center mb-4">
                <h2 className="text-2xl md:text-3xl font-bold text-amber-900">
                  {guideSteps[currentGuideStep].title}
                </h2>
              </div>

              {/* Content Area */}
              <div className="flex-1 flex flex-col md:flex-row gap-4 md:gap-6 overflow-hidden">
                {/* Image */}
                <div className="flex-shrink-0 w-full md:w-1/2 aspect-[4/3] md:aspect-auto bg-amber-50 rounded-lg border-4 border-amber-600 overflow-hidden flex items-center justify-center">
                  <img
                    src={guideSteps[currentGuideStep].image}
                    alt="Guide Visual"
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Text Content */}
                <div className="flex-1 flex flex-col overflow-y-auto">
                  <div className="bg-amber-50 p-4 rounded-lg border-4 border-amber-600 flex-1">
                    <p className="text-lg md:text-xl text-amber-900 mb-4">
                      {guideSteps[currentGuideStep].content}
                    </p>

                    {/* Show input only in last step and if no userId */}
                    {currentGuideStep === guideSteps.length - 1 && !userId && (
                      <div className="mb-4">
                        <label className="block font-semibold text-amber-900 mb-2">
                          Enter Your User ID:
                        </label>
                        <input
                          id="user-id"
                          type="text"
                          placeholder="Ask your parent or teacher"
                          className="w-full px-4 py-2 rounded border-2 border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                        />
                        {userIdError && (
                          <p className="text-red-600 text-sm mt-1">
                            {userIdError}
                          </p>
                        )}
                        {isCheckingUser && (
                          <p className="text-amber-700 text-sm mt-1">
                            Checking user...
                          </p>
                        )}
                      </div>
                    )}

                    <div className="bg-amber-200 p-3 rounded-lg border-l-4 border-amber-700">
                      <p className="text-sm md:text-base font-semibold text-amber-900">
                        <span className="font-bold">
                          Note to Parents/Teachers:
                        </span>{" "}
                        {guideSteps[currentGuideStep].note}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={prevGuideStep}
                  disabled={currentGuideStep === 0}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                    currentGuideStep === 0
                      ? "bg-amber-300 opacity-50"
                      : "bg-amber-500 hover:bg-amber-600"
                  } transition-colors`}
                >
                  <img
                    src="/assets/guide/prev.png"
                    alt="Previous"
                    className="w-6 h-6"
                  />
                  <span className="font-bold text-white">Previous</span>
                </button>

                <div className="flex gap-2">
                  {guideSteps.map((_, index) => (
                    <div
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        currentGuideStep === index
                          ? "bg-amber-700"
                          : "bg-amber-400"
                      }`}
                    />
                  ))}
                </div>

                {currentGuideStep < guideSteps.length - 1 ? (
                  <button
                    onClick={nextGuideStep}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 transition-colors"
                  >
                    <span className="font-bold text-white">Next</span>
                    <img
                      src="/assets/guide/next.png"
                      alt="Next"
                      className="w-6 h-6"
                    />
                  </button>
                ) : (
                  <button
                    onClick={async () => await handleUserIdSubmit()}
                    disabled={isCheckingUser}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg ${
                      isCheckingUser
                        ? "bg-gray-500"
                        : "bg-green-600 hover:bg-green-700"
                    } transition-colors`}
                  >
                    <span className="font-bold text-white">
                      {isCheckingUser ? "Checking..." : "Got It!"}
                    </span>
                    <img
                      src="/assets/guide/close.png"
                      alt="Close"
                      className="w-6 h-6"
                    />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StartScreen;
