import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import { Howl, Howler } from "howler";
import * as THREE from "three";

import Ground from "./components/Ground";
import MovableBoy from "./components/MovableBoy";
import CameraController from "./components/CameraController";
import Boundary from "./components/Boundary";
import GameMenu from "./components/GameMenu";
import World from "./components/World";
import StartScreen from "./components/StartScreen";

import Bin from "./components/Bin";
import NPCDialog from "./components/NPCDialog";
import BuildingCard from "./components/BuildingCard";
import AvatarCustomizer from "./components/AvatarCustomizer";
import SchoolMenu from "./components/SchoolMenu";
import LearnEnglish from "./components/LearnEnglish";
import LearnMaths from "./components/LearnMaths";
import LearnScience from "./components/LearnScience";
import LearnGeneralKnowledge from "./components/LearnGeneralKnowledge";
import Store from "./components/Store";
import House from "./components/House";
import Dog from "./components/store/Dog";
import Cat from "./components/store/Cat";
import IceCreamGame from "./components/IceCreamGame";

import JoystickWrapper from "./components/JoystickWrapper";
import RoutineReminder from "./components/RoutineReminder";
import NoteGame from "./components/games/NoteGame";
import SpriteArrow from "./components/SpriteArrow";
import MovableCar from "./components/MovableCar";
import FoodWaste from "./components/garbage/FoodWaste";
import BoneWaste from "./components/garbage/BoneWaste";
import PlasticBag from "./components/garbage/PlasticBag";
import Rain from "./components/Rain";
import User from "./Models/Users";

export default function App() {
  const [showGameMenu, setShowGameMenu] = useState(false);
  const [showSchoolMenu, setShowSchoolMenu] = useState(false);

  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const [worldBounds, setWorldBounds] = useState([]);
  const [hasStarted, setHasStarted] = useState(false);
  const [fadeOutStartScreen, setFadeOutStartScreen] = useState(false);
  const [isNight, setIsNight] = useState(false);

  const [carryingGarbage, setCarryingGarbage] = useState(false);
  const [nearBin, setNearBin] = useState(false);
  const [showDropMessage, setShowDropMessage] = useState(false);

  const [npcMessage, setNpcMessage] = useState("");
  const [showNPCDialog, setShowNPCDialog] = useState(false);
  const [showEmotions, setShowEmotions] = useState(false);
  const [_animateArrow, setAnimateArrow] = useState(false);

  const [directionHint, setDirectionHint] = useState("");

  const [selectedBuilding, setSelectedBuilding] = useState(null);

  // State for coin collection
  const [coinCount, setCoinCount] = useState(0);

  // User States
  const [globalUser, setGlobalUser] = useState(null);
  const [userId, setUserId] = useState(null);

  // State for navigation target
  const [navigationTarget, setNavigationTarget] = useState(null);

  // Avatar customization of default avatar
  const [characterColors, setCharacterColors] = useState({
    sam: {
      hairColor: null,
      shirtColor: null,
      pantsColor: null,
    },
    tony: {
      hatColor: null,
    },
    lily: {
      hatColor: null,
    },
  });

  // Avatar selection
  const [chosenAvatar, setChosenAvatar] = useState("Sam");

  const [customizingAvatar, setCustomizingAvatar] = useState(false);

  const [openStore, setOpenStore] = useState(false);
  const [openIceCreamStore, setOpenIceCreamStore] = useState(false);
  const [openRoutineBuilder, setOpenRoutineBuilder] = useState(false);

  const [showAgeGroup, setShowAgeGroup] = useState(false);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(null);

  const [showFAQs, setShowFAQs] = useState(false);
  const [showHelpButton, setShowHelpButton] = useState(false);

  // Sound/Music State
  const [isMuted, setIsMuted] = useState(false);

  const toggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    Howler.mute(newMute);
  };

  // Add to your existing state declarations
  const [isRaining, setIsRaining] = useState(false);

  const isTouchDevice = useMemo(() => {
    if (typeof window === "undefined") return false;
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  }, []);

  // Purchase items
  const [purchaseItems, setPurchaseItems] = useState({
    room1: true,
    room2: false,
    sam: true, // Default avatar
    tony: false,
    luna: false,
    pet1: false, // Dog
    pet2: false, // Cat
    car: false, // Car
  });

  const binRef = useRef();
  const boyRef = useRef();
  const dogRef = useRef();
  const carRef = useRef();
  const catRef = useRef();

  const [inCar, setInCar] = useState(false);
  const [showEnterHint, setShowEnterHint] = useState(false);

  // Nature Music
  const musicRef = useRef(null);
  const [playingNature, setPlayingNature] = useState(false);

  // Add these states
  const [joystickDirection, setJoystickDirection] = useState({ x: 0, y: 0 });

  const [showControlsHint, setShowControlsHint] = useState(false);

  useEffect(() => {
    if (hasStarted) {
      setShowControlsHint(true);
      const t = setTimeout(() => setShowControlsHint(false), 5000);
      return () => clearTimeout(t);
    }
  }, [hasStarted]);

  // Track each garbage item individually
  const [garbageItems, setGarbageItems] = useState([
    {
      id: 1,
      type: "food",
      position: [6, 1.5, -1.5],
      collected: false,
      collectedTime: null,
      visible: true,
      ref: useRef(),
    },
    {
      id: 2,
      type: "bone",
      position: [2, 1.5, -30],
      collected: false,
      collectedTime: null,
      visible: true,
      ref: useRef(),
    },
    {
      id: 3,
      type: "plastic-black",
      position: [-3.984, 2.5, -6],
      path: "/assets/garbage/plastic-bag-black.png",
      collected: false,
      collectedTime: null,
      visible: true,
      ref: useRef(),
    },
    {
      id: 4,
      type: "plastic-pink",
      position: [30.984, 2.5, -6],
      path: "/assets/garbage/plastic-bag-pink.png",
      collected: false,
      collectedTime: null,
      visible: true,
      ref: useRef(),
    },
  ]);

  useEffect(() => {
    const updateCoins = async () => {
      if (globalUser && typeof globalUser.update === "function") {
        try {
          await globalUser.update({ coins: coinCount });
        } catch (error) {
          console.error("Error updating coins:", error);
        }
      }
    };

    updateCoins();
  }, [coinCount, globalUser]);

  useEffect(() => {
    const updateCoins = async () => {
      if (globalUser && typeof globalUser.update === "function") {
        try {
          await globalUser.update({
            selectedAvatar: chosenAvatar,
            avatarCustomization: characterColors,
          });
        } catch (error) {
          console.error("Error updating avatar:", error);
        }
      }
    };

    updateCoins();
  }, [chosenAvatar, characterColors, globalUser]);

  // Effect to check and respawn garbage every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setGarbageItems((prevItems) => {
        const now = Date.now();
        return prevItems.map((item) => {
          if (item.collected && now - item.collectedTime >= 15 * 60 * 1000) {
            return {
              ...item,
              collected: false,
              collectedTime: null,
              visible: true,
            };
          }
          return item;
        });
      });
    }, 60 * 1000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    musicRef.current = new Howl({
      src: ["/assets/audio/nature.mp3"],
      loop: true,
      volume: 0,
    });

    return () => {
      musicRef.current?.unload();
    };
  }, []);

  useEffect(() => {
    const music = musicRef.current;
    if (!music) return;

    if (playingNature) {
      music.play();
      music.fade(0, 0.5, 2000);
    } else {
      music.fade(0.5, 0, 1000);
      setTimeout(() => music.stop(), 1000);
    }
  }, [playingNature]);

  useEffect(() => {
    if (hasStarted) {
      setTimeout(() => {
        setPlayingNature(true); // start music after opening animation
      }, 1500);
    }
  }, [hasStarted]);

  // Check distance between avatar and car
  useEffect(() => {
    const checkProximity = () => {
      if (!boyRef.current || !carRef.current || inCar) return;

      const boyPos = new THREE.Vector3().copy(boyRef.current.position);
      const carPos = new THREE.Vector3().copy(carRef.current.position);
      const distance = boyPos.distanceTo(carPos);

      setShowEnterHint(distance < 3); // threshold to show hint
    };

    const interval = setInterval(checkProximity, 100);
    return () => clearInterval(interval);
  }, [inCar]);

  // Press "E" to enter the car
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key.toLowerCase() === "e") {
        if (!inCar && showEnterHint) {
          // Enter the car
          setInCar(true);
        } else if (inCar) {
          // Exit the car
          setInCar(false);
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [inCar, showEnterHint]);

  // ✅ Inside useEffect that has checkProximity
  useEffect(() => {
    const checkProximity = () => {
      if (!boyRef.current) return;
      const boyPos = boyRef.current.position;

      // Check proximity to each garbage item
      setGarbageItems((prevItems) =>
        prevItems.map((item) => {
          if (item.ref.current && !item.collected && item.visible) {
            const garbagePos = item.ref.current.position;
            const distToGarbage = boyPos.distanceTo(garbagePos);
            return {
              ...item,
              near: distToGarbage < 3,
            };
          }
          return item;
        })
      );

      // Check bin proximity if carrying garbage
      if (carryingGarbage && binRef.current) {
        const binPos = binRef.current.position;
        const distToBin = boyPos.distanceTo(binPos);
        setNearBin(distToBin < 5);
      }

      // Navigation hint logic (unchanged from your original)
      if (navigationTarget && boyRef.current) {
        const destinations = {
          "school-room": new THREE.Vector3(12, 0, -40),
          "home-room": new THREE.Vector3(-8.5, 0, -37),
          "garbage-room": new THREE.Vector3(-45.5, 0, 7),
          "game-room": new THREE.Vector3(-12, 0, 7),
          "store-room": new THREE.Vector3(-8.984, 9, -11),
          "ice-cream-room": new THREE.Vector3(10, 12, 6.416),
        };

        const targetPos = destinations[navigationTarget];
        const boy = boyRef.current;

        const directionToTarget = new THREE.Vector3()
          .subVectors(targetPos, boy.position)
          .normalize();

        const boyForward = new THREE.Vector3(0, 0, -1);
        boyForward.applyQuaternion(boy.quaternion).normalize();

        const angle = boyForward.angleTo(directionToTarget);
        const cross = new THREE.Vector3().crossVectors(
          boyForward,
          directionToTarget
        );
        const turnDirection = cross.y > 0 ? "left" : "right";

        let newHint = "";

        if (boy.position.distanceTo(targetPos) < 12) {
          newHint = "🎯 You're here!";
          setNavigationTarget(null);
          setTimeout(() => setDirectionHint(""), 3000);
        } else if (angle < 0.2) {
          newHint = "⬆️ Go straight";
        } else if (angle < 0.5) {
          newHint = `↪️ Slightly turn ${turnDirection}`;
        } else if (angle < 1.2) {
          newHint = `🔄 Turn ${turnDirection}`;
        } else {
          newHint = "🔁 Turn around";
        }

        setDirectionHint((prev) => (prev !== newHint ? newHint : prev));
      }
    };

    const interval = setInterval(checkProximity, 100);
    return () => clearInterval(interval);
  }, [carryingGarbage, navigationTarget]);

  useEffect(() => {
    const interval = setInterval(() => {
      setGarbageItems((prevItems) => {
        const now = Date.now();
        return prevItems.map((item) => {
          if (item.collected && now - item.collectedTime >= 15 * 60 * 1000) {
            return {
              ...item,
              collected: false,
              collectedTime: null,
              visible: true,
            };
          }
          return item;
        });
      });
    }, 60 * 1000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const handleInteraction = () => {
    const nearItem = garbageItems.find(
      (item) => item.near && !item.collected && item.visible
    );

    if (nearItem) {
      setGarbageItems((prevItems) =>
        prevItems.map((item) =>
          item.id === nearItem.id
            ? {
                ...item,
                collected: true,
                collectedTime: Date.now(),
                visible: false,
              }
            : item
        )
      );
      setCarryingGarbage(true);
      setAnimateArrow(true);
    } else if (nearBin && carryingGarbage) {
      setCarryingGarbage(false);
      setShowDropMessage(true);
      setCoinCount((prev) => prev + 1);
      setAnimateArrow(false);

      setTimeout(() => setShowDropMessage(false), 2000);
    }
  };

  useEffect(() => {
    const handleInteraction = () => {
      const nearItem = garbageItems.find(
        (item) => item.near && !item.collected && item.visible
      );

      if (nearItem) {
        setGarbageItems((prevItems) =>
          prevItems.map((item) =>
            item.id === nearItem.id
              ? {
                  ...item,
                  collected: true,
                  collectedTime: Date.now(),
                  visible: false,
                }
              : item
          )
        );
        setCarryingGarbage(true);
        setAnimateArrow(true);
      } else if (nearBin && carryingGarbage) {
        setCarryingGarbage(false);
        setShowDropMessage(true);
        setCoinCount((prev) => prev + 1);
        setAnimateArrow(false);

        setTimeout(() => setShowDropMessage(false), 2000);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key.toLowerCase() === "e") {
        handleInteraction();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [garbageItems, nearBin, carryingGarbage]);

  useEffect(() => {
    const initUserFlow = async () => {
      try {
        // 1. Fetch or use existing user
        const user = globalUser || (await User.fetch(userId));

        // 2. Initialize global user state if not already set
        if (!globalUser) {
          const {
            userId,
            name,
            ageGroup,
            coins = 0, // Default value if undefined
            emotion,
            emotionDate,
            purchaseItems = {}, // Default empty object
            routine = [],
            selectedAvatar = "Sam", // Default avatar
            avatarCustomization = {
              sam: { hairColor: null, shirtColor: null, pantsColor: null },
              tony: { hatColor: null },
              lily: { hatColor: null },
            },
          } = user;

          setGlobalUser(
            new User(
              userId,
              name,
              ageGroup,
              coins,
              emotion,
              emotionDate,
              purchaseItems,
              routine,
              selectedAvatar,
              avatarCustomization
            )
          );
        }

        // 3. Initialize user-specific states
        const today = new Date().toISOString().split("T")[0];
        const isNewDay = !user.emotionDate || user.emotionDate !== today;

        setCoinCount(user.coins || 0);
        setSelectedAgeGroup(user.ageGroup);
        setPurchaseItems(user.purchaseItems || {});
        setPlayingNature(true);
        setChosenAvatar(user.selectedAvatar || "Sam");
        setCharacterColors(
          user.avatarCustomization || {
            sam: { hairColor: null, shirtColor: null, pantsColor: null },
            tony: { hatColor: null },
            lily: { hatColor: null },
          }
        );

        // 4. Handle user greeting flow
        if (user.ageGroup) {
          // Existing user flow
          setNpcMessage("🌍 Welcome back to the world!");
          setShowNPCDialog(true);

          if (isNewDay) {
            setTimeout(() => {
              setNpcMessage("🙂 How are you feeling today?");
              setShowEmotions(true);
            }, 2000);
          } else {
            setTimeout(() => {
              setShowNPCDialog(false);
              setShowHelpButton(true);
            }, 4000);
          }
        } else {
          // New user flow
          setTimeout(() => {
            setPlayingNature(true);
            setNpcMessage("🌍 Welcome to the world!");
            setShowNPCDialog(true);

            setTimeout(() => {
              setNpcMessage("👋 Hello! My name is Jack.");
              setTimeout(() => {
                setNpcMessage("Can you tell me your age group?");
                setShowAgeGroup(true);
              }, 2000);
            }, 2000);
          }, 1500);
        }
      } catch (error) {
        console.error("Error initializing user flow:", error);
        // Fallback or error handling UI could go here
        setNpcMessage("⚠️ Error loading your data. Please refresh.");
        setShowNPCDialog(true);
      }
    };

    if (hasStarted) {
      initUserFlow();
    }
  }, [hasStarted, userId, globalUser]);

  const handleAgeGroupSelect = async (ageGroup) => {
    setSelectedAgeGroup(ageGroup);
    setShowAgeGroup(false);

    await globalUser.update({
      ageGroup: ageGroup,
    });

    setCoinCount(200); // Set initial coin count

    setTimeout(() => {
      setNpcMessage("🙂 How are you feeling today?");
      setShowEmotions(true);
    }, 1000);
  };

  const handleEmotionSelect = async (emotion) => {
    setShowEmotions(false);

    await globalUser.update({
      emotion: emotion,
      emotionDate: new Date().toISOString().split("T")[0],
    });

    let suggestion = "";
    switch (emotion) {
      case "energetic":
        suggestion =
          "You’ve got lots of energy! Try the Increase Game or explore the Game Room.";
        break;
      case "focused":
        suggestion = "Great! Head to the Game Room for some learning games.";
        break;
      case "sad":
        suggestion =
          "Let's do something fun. Try customizing your avatar or visiting the Store!";
        break;
      case "not-well":
        suggestion =
          "Take it easy. You can relax at Home or just explore slowly.";
        break;
      default:
        suggestion = "Let's explore together!";
    }

    setNpcMessage(suggestion);

    setTimeout(() => {
      setShowNPCDialog(false);
      setShowHelpButton(true);
    }, 4000);
  };

  const handleCallJackForHelp = () => {
    setShowFAQs(true);
    setNpcMessage("");
    setShowNPCDialog(true);
    setShowHelpButton(false);
  };

  const groundSize = 150;
  const halfSize = groundSize / 2;
  const segmentLength = 5;
  const segmentsCount = groundSize / segmentLength;

  const frontBackPositions = useMemo(() => {
    const positions = [];
    const zBack = -halfSize;
    const zFront = halfSize;
    for (let i = 0; i < segmentsCount; i++) {
      const x = -halfSize + i * segmentLength + segmentLength / 2;
      positions.push({
        position: [x, 0, zBack],
        rotation: [0, Math.PI / 2, 0],
      });
      positions.push({
        position: [x, 0, zFront],
        rotation: [0, Math.PI / 2, 0],
      });
    }
    return positions;
  }, [segmentsCount, halfSize, segmentLength]);

  const leftRightPositions = useMemo(() => {
    const positions = [];
    const xLeft = -halfSize;
    const xRight = halfSize;
    for (let i = 0; i < segmentsCount; i++) {
      const z = -halfSize + i * segmentLength + segmentLength / 2;
      positions.push({ position: [xLeft, 0, z], rotation: [0, 0, 0] });
      positions.push({ position: [xRight, 0, z], rotation: [0, Math.PI, 0] });
    }
    return positions;
  }, [segmentsCount, halfSize, segmentLength]);

  const handleGameSelect = (gameId) => {
    setPlayingNature(false); // stop music
    setShowGameMenu(false);
    setSelectedGame(gameId);
  };

  const handleCloseMenu = () => {
    setShowGameMenu(false);
    setSelectedGame(null);
    setPlayingNature(true); // resume music
  };

  const handleSchoolSelect = (subjectId) => {
    setPlayingNature(false); // stop music
    setShowSchoolMenu(false);
    setSelectedCourse(subjectId);
  };

  const handleSchoolCloseMenu = () => {
    setShowSchoolMenu(false);
    setSelectedCourse(null);
    setPlayingNature(true); // resume music
  };

  const handleCubeClick = (cubeName) => {
    if (cubeName === "gameRoom") {
      setSelectedBuilding({
        name: "Game Room",
        description:
          "This room is made for fun and learning. Children can play games that help them learn math, colors, and emotions. It’s a happy place with bright colors, friendly sounds, and exciting activities that make learning fun and enjoyable.",
        imageUrl: "/assets/buildings/game-room.png",
        onClick: () => setShowGameMenu(true),
      });
    } else if (cubeName === "homeRoom") {
      setSelectedBuilding({
        name: "Home Room",
        description: "Your personal house where you can relax.",
        imageUrl: "/assets/buildings/home-room.png",
        onClick: () => setSelectedGame("homeRoom"),
      });
    } else if (cubeName === "garbageRoom") {
      setSelectedBuilding({
        name: "Garbage Zone",
        description:
          "This room is all about keeping our world clean! Children can learn how to recycle and take care of the environment. It has fun games that show why it’s important to throw garbage in the right place and keep our surroundings tidy.",
        imageUrl: "/assets/buildings/garbage-room.png",
      });
    } else if (cubeName === "schoolRoom") {
      setSelectedBuilding({
        name: "School",
        description:
          "This is the school – a fun place to learn, grow, and make new friends! Inside, you'll find classrooms full of exciting lessons, colorful books, and helpful teachers. You can play during break time, join group activities, and explore your favorite subjects like math, science, and art. The school is where every day becomes a new adventure in learning!",
        imageUrl: "/assets/buildings/school-room.png",
        onClick: () => setShowSchoolMenu(true),
      });
    } else if (cubeName === "store") {
      setSelectedBuilding({
        name: "Store",
        description:
          "This is the store to buy items for your avatar. You can purchase house, accessories, and other fun items to customize your character.",
        imageUrl: "/assets/buildings/store-room.png",
        onClick: () => setOpenStore(true),
      });
    } else if (cubeName === "iceCreamRoom") {
      setSelectedBuilding({
        name: "Ice Cream Shop",
        description:
          "Welcome to the Ice Cream Shop! Enjoy a variety of delicious frozen treats, from classic cones to creative sundaes.",
        imageUrl: "/assets/buildings/ice-cream-room.png",
        onClick: () => setOpenIceCreamStore(true),
      });
    }
  };

  const handleNavigateTo = (destination) => {
    if (navigationTarget === destination) {
      setNavigationTarget(null);
      setAnimateArrow(false);
    } else {
      setNavigationTarget(destination);
      setAnimateArrow(true);
    }
  };

  if (showGameMenu) {
    return (
      <GameMenu onSelectGame={handleGameSelect} onClose={handleCloseMenu} />
    );
  }

  if (showSchoolMenu) {
    return (
      <SchoolMenu
        onSelectSubject={handleSchoolSelect}
        onClose={handleSchoolCloseMenu}
      />
    );
  }

  if (selectedGame === "homeRoom") {
    return <House onClose={handleCloseMenu} purchaseItems={purchaseItems} />;
  } else if (selectedGame === "note-game") {
    return <NoteGame onClose={handleCloseMenu} />;
  }

  if (selectedCourse === "english") {
    return (
      <LearnEnglish
        onBack={() => {
          setShowSchoolMenu(true); // open school menu
          setSelectedCourse(null); // reset selected course
        }}
        selectedAgeGroup={selectedAgeGroup}
        setSelectedAgeGroup={setSelectedAgeGroup}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "maths") {
    return (
      <LearnMaths
        onBack={() => {
          setShowSchoolMenu(true); // open school menu
          setSelectedCourse(null); // reset selected course
        }}
        selectedAgeGroup={selectedAgeGroup}
        setSelectedAgeGroup={setSelectedAgeGroup}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "science") {
    return (
      <LearnScience
        onBack={() => {
          setShowSchoolMenu(true); // open school menu
          setSelectedCourse(null); // reset selected course
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  } else if (selectedCourse === "basic-knowledge") {
    return (
      <LearnGeneralKnowledge
        onBack={() => {
          setShowSchoolMenu(true); // open school menu
          setSelectedCourse(null); // reset selected course
        }}
        coinCount={coinCount}
        setCoinCount={setCoinCount}
      />
    );
  }

  if (!hasStarted) {
    return (
      <StartScreen
        onStart={() => {
          setFadeOutStartScreen(true);
          setTimeout(() => {
            setHasStarted(true);
          }, 1000); // match CSS transition duration
        }}
        fadeOut={fadeOutStartScreen}
        isNight={isNight}
        setIsNight={setIsNight}
        isRaining={isRaining}
        setIsRaining={setIsRaining}
        userId={userId}
        setUserId={setUserId}
        setGlobalUser={setGlobalUser}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
      />
    );
  }

  if (customizingAvatar) {
    return (
      <AvatarCustomizer
        characterColors={characterColors}
        setCharacterColors={setCharacterColors}
        chooseAvatar={chosenAvatar}
        setChooseAvatar={setChosenAvatar}
        onSave={() => setCustomizingAvatar(false)} // Return to world
        coins={coinCount}
        setCoins={setCoinCount}
        purchaseItems={purchaseItems}
      />
    );
  }

  if (openStore) {
    return (
      <Store
        userId={userId}
        coins={coinCount}
        setCoins={setCoinCount}
        onClose={() => setOpenStore(false)}
        purchaseItems={purchaseItems}
        setPurchaseItems={setPurchaseItems}
      />
    );
  }

  if (openIceCreamStore) {
    return (
      <IceCreamGame
        coins={coinCount}
        setCoins={setCoinCount}
        onClose={() => setOpenIceCreamStore(false)}
      />
    );
  }

  if (openRoutineBuilder) {
    return (
      <RoutineReminder
        onClose={() => setOpenRoutineBuilder(false)}
        user={globalUser}
      />
    );
  }

  return (
    <div className="w-screen h-screen bg-gray-200">
      <div className="absolute top-4 right-4 z-50 flex items-center gap-3">
        {/* Routine Builder Button */}
        <button
          onClick={() => {
            setPlayingNature(false);
            setOpenRoutineBuilder(true);
          }}
          className="flex items-center gap-2 
             bg-gradient-to-r from-purple-100 to-blue-100 
             text-purple-800 font-semibold px-3 py-1 
             rounded-full shadow-lg hover:shadow-xl 
             border-2 border-purple-200 hover:border-purple-300
             transition-all duration-300 hover:scale-105"
        >
          <span className="text-xl">⏰</span>
          <span>Routine Builder</span>
        </button>

        {/* Avatar Customization Button */}
        <button
          onClick={() => {
            setPlayingNature(false);
            setCustomizingAvatar(true);
          }}
          className="flex items-center gap-2 
             bg-gradient-to-r from-pink-100 to-indigo-100 
             text-indigo-800 font-semibold px-3 py-1 
             rounded-full shadow-lg hover:shadow-xl 
             border-2 border-indigo-200 hover:border-indigo-300
             transition-all duration-300 hover:scale-105"
        >
          <span className="text-xl">🎨</span>
          <span>Customize</span>
        </button>

        <div
          className="flex items-center gap-2 
    bg-white rounded-full px-3 py-1 
    shadow-md transition-all duration-300 hover:scale-105"
        >
          <img
            src="/assets/coin.png"
            alt="coin"
            className="w-6 h-6 object-contain"
          />
          <span className="text-lg font-bold text-purple-800">{coinCount}</span>
        </div>

        <button
          onClick={() => setIsRaining((prev) => !prev)}
          className="flex items-center gap-2 
             bg-gradient-to-r from-pink-100 to-indigo-100 
             text-indigo-800 font-semibold px-5 py-2 
             rounded-full shadow-lg hover:shadow-xl 
             border-2 border-indigo-200 hover:border-indigo-300
             transition-all duration-300 hover:scale-105"
        >
          <img
            src={
              isRaining
                ? "/assets/weather/umbrella.png"
                : "/assets/weather/rain.png"
            }
            alt={isRaining ? "Stop Rain" : "Start Rain"}
            className="w-5 h-5"
          />
        </button>

        {/* Day/Night Toggle Button - now smaller and more compact */}
        <button
          onClick={() => setIsNight((prev) => !prev)}
          className="bg-white/90 backdrop-blur-sm text-black p-2 rounded-full shadow-lg flex items-center justify-center
               border-2 border-gray-200 hover:border-indigo-200 transition-all duration-200 hover:scale-105"
        >
          <img
            src={
              isNight
                ? "/assets/dark-mode/sun.svg"
                : "/assets/dark-mode/moon.svg"
            }
            alt={isNight ? "Switch to Day" : "Switch to Night"}
            className="w-5 h-5"
          />
        </button>

        <button
          onClick={toggleMute}
          className="flex items-center justify-center p-0 border-none bg-transparent shadow-none hover:scale-105 transition-all duration-200"
        >
          <img
            src={`/assets/home/${isMuted ? "sound-off.png" : "sound-on.png"}`}
            alt="Sound Toggle"
            className="w-8 h-8"
          />
        </button>

        <div
          onClick={() => {
            setHasStarted(false);
            setFadeOutStartScreen(false);
            setPlayingNature(false);
          }}
          className="flex items-center gap-2 
    font-semibold px-5 py-2 
    hover:border-indigo-300
    transition-all duration-300 hover:scale-105"
        >
          <img
            src="/assets/home/home.png"
            alt="home"
            className="w-12 h-12 object-contain"
          />
        </div>
      </div>

      <Canvas
        shadows
        camera={{ position: [0, 15, 30], fov: 60 }}
        style={{ background: isNight ? "#0a0a1f" : "#d0eaff" }}
      >
        <World
          onBoundsGenerated={setWorldBounds}
          onCubeClick={handleCubeClick}
        />
        <ambientLight
          intensity={isNight ? (isRaining ? 0.15 : 0.2) : isRaining ? 0.4 : 0.5}
        />
        // Update your directional light when raining
        <directionalLight
          castShadow
          position={[10, 20, 10]}
          intensity={isNight ? (isRaining ? 0.2 : 0.3) : isRaining ? 0.7 : 1}
          color={isNight ? "#aabbff" : isRaining ? "#ccccff" : "#ffffff"}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        // Update your Sky component when raining
        <Sky
          sunPosition={isNight ? [-100, -20, -100] : [100, 20, 100]}
          turbidity={isRaining ? 20 : isNight ? 2 : 10}
          rayleigh={isRaining ? 0.5 : isNight ? 0.1 : 1}
        />
        <Ground />
        {frontBackPositions.map(({ position, rotation }, i) => (
          <Boundary key={`fb-${i}`} position={position} rotation={rotation} />
        ))}
        {leftRightPositions.map(({ position, rotation }, i) => (
          <Boundary key={`lr-${i}`} position={position} rotation={rotation} />
        ))}
        {/* Render Avatar only if not in car */}
        {!inCar && (
          <MovableBoy
            ref={boyRef}
            initialPosition={[0, 1.65, -2.0]}
            boundingBoxes={worldBounds}
            characterColors={characterColors}
            chosenAvatar={chosenAvatar}
            joystickDirection={joystickDirection}
          />
        )}
        {purchaseItems.pet1 && (
          <Dog
            targetRef={boyRef}
            ref={dogRef}
            position={[1.2, 1.65, -4.0]}
            rotation={[0, Math.PI, 0]}
          />
        )}
        {purchaseItems.pet2 && (
          <Cat
            targetRef={boyRef}
            ref={catRef}
            position={[1.2, 1.65, -8.0]}
            scale={0.04}
          />
        )}
        {/* Car is always rendered; only controllable if inCar === true */}
        {purchaseItems.car && (
          <MovableCar
            ref={carRef}
            initialPosition={[0, 1.2, 5]}
            boundingBoxes={worldBounds}
            isControllable={inCar}
          />
        )}
        {garbageItems.map((item) => {
          if (!item.visible) return null;

          if (item.type === "food") {
            return (
              <FoodWaste
                key={item.id}
                ref={item.ref}
                position={item.position}
              />
            );
          } else if (item.type === "bone") {
            return (
              <BoneWaste
                key={item.id}
                ref={item.ref}
                position={item.position}
              />
            );
          } else if (item.type.includes("plastic")) {
            return (
              <PlasticBag
                key={item.id}
                ref={item.ref}
                position={item.position}
                path={item.path}
              />
            );
          }
          return null;
        })}
        {/* Added By Sukhvinder: This is for initial load becuase when i am clicking on the arrow it is
        making unappropriated movement */}
        <SpriteArrow visible={false} />
        {/* ✅ Navigation arrows */}
        {navigationTarget === "game-room" && (
          <SpriteArrow
            position={[-14.984, 16, 9.416]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        {navigationTarget === "home-room" && (
          <SpriteArrow
            position={[-8.5, 13, -37]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        {navigationTarget === "garbage-room" && (
          <SpriteArrow
            position={[-45.5, 9, 7]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        {navigationTarget === "school-room" && (
          <SpriteArrow
            position={[12, 18, -40]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        {navigationTarget === "store-room" && (
          <SpriteArrow
            position={[-8.984, 9, -11]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        {navigationTarget === "ice-cream-room" && (
          <SpriteArrow
            position={[10, 8, 18.416]}
            onClick={() => {
              setNavigationTarget(null);
              setShowGameMenu(true);
            }}
          />
        )}
        <Bin ref={binRef} position={[-50.5, 1.99, 4.5]} />
        <CameraController
          targetRef={inCar ? carRef : boyRef}
          followMode={true}
        />
        {isRaining && (
          <Rain
            count={5000}
            speed={isNight ? 8 : 15}
            size={isNight ? 0.15 : 0.1}
          />
        )}
      </Canvas>
      <JoystickWrapper onMove={setJoystickDirection} />

      {showControlsHint && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center">
          <div className="bg-black/80 text-white rounded-3xl px-10 py-8 shadow-2xl text-center max-w-md">
            <h2 className="text-xl font-bold mb-4">
              How to Move Your Character 🚶‍♂️
            </h2>

            {/* WASD cross layout */}
            <div className="grid grid-cols-3 gap-3 justify-items-center items-center mb-6">
              <div></div>
              <kbd className="w-12 h-12 rounded-lg border border-white/70 bg-white/10 flex items-center justify-center text-xl font-bold">
                W
              </kbd>
              <div></div>

              <kbd className="w-12 h-12 rounded-lg border border-white/70 bg-white/10 flex items-center justify-center text-xl font-bold">
                A
              </kbd>
              <kbd className="w-12 h-12 rounded-lg border border-white/70 bg-white/10 flex items-center justify-center text-xl font-bold">
                S
              </kbd>
              <kbd className="w-12 h-12 rounded-lg border border-white/70 bg-white/10 flex items-center justify-center text-xl font-bold">
                D
              </kbd>
            </div>

            {/* Clear supportive text */}
            <p className="text-base font-medium mb-2">
              Use these keys to move your character around the world.
            </p>
            <p className="text-base font-medium">
              If you are on a tablet, you can also use the 🎮 joystick on the
              screen.
            </p>
            <p className="text-sm text-gray-200 mt-4">
              Tip: Take your time — you can practice moving slowly.
            </p>
          </div>
        </div>
      )}

      {showEnterHint && !inCar && (
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 18,
            zIndex: 10,
            textAlign: "center",
          }}
        >
          {isTouchDevice ? (
            <button
              onClick={() => setInCar(true)}
              style={{
                background: "#4f46e5",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: 8,
                fontSize: 16,
                border: "none",
                cursor: "pointer",
              }}
            >
              Tap to Enter Car
            </button>
          ) : (
            <>
              Press <strong>E</strong> to enter the car
            </>
          )}
        </div>
      )}

      {inCar && (
        <div
          style={{
            position: "absolute",
            bottom: 100,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(0,0,0,0.7)",
            color: "#fff",
            padding: "10px 20px",
            borderRadius: 10,
            fontSize: 18,
            zIndex: 10,
            textAlign: "center",
          }}
        >
          {isTouchDevice ? (
            <button
              onClick={() => setInCar(false)}
              style={{
                background: "#dc2626",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: 8,
                fontSize: 16,
                border: "none",
                cursor: "pointer",
              }}
            >
              Tap to Exit Car
            </button>
          ) : (
            <>
              Press <strong>E</strong> to exit the car
            </>
          )}
        </div>
      )}

      {selectedBuilding && (
        <BuildingCard
          name={selectedBuilding.name}
          description={selectedBuilding.description}
          imageUrl={selectedBuilding.imageUrl}
          onClick={selectedBuilding.onClick || null}
          onClose={() => setSelectedBuilding(null)}
        />
      )}
      {directionHint && (
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 bg-white text-black px-6 py-2 rounded shadow z-50 font-bold text-lg">
          {directionHint}
        </div>
      )}
      {/* Circular Map Navigation */}
      <div className="absolute top-5 left-8 z-50">
        <div className="relative w-72 h-72">
          {" "}
          {/* Increased container size */}
          {/* Center Circle */}
          <div
            onClick={() => handleNavigateTo(null)}
            className="absolute inset-0 flex items-center justify-center"
          >
            <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm border-2 border-indigo-300 shadow-lg flex items-center justify-center">
              <img
                src={`/assets/buildings/maps.png`}
                alt={"maps"}
                className="w-full h-full object-contain object-center"
              />
            </div>
          </div>
          {/* Building Icons - Positioned in a circle */}
          {[
            { name: "game-room", angle: 0, label: "Game Room" },
            { name: "home-room", angle: 60, label: "Home" },
            { name: "garbage-room", angle: 120, label: "Garbage" },
            { name: "school-room", angle: 180, label: "School" },
            { name: "ice-cream-room", angle: 240, label: "Ice Cream Builder" },
            { name: "store-room", angle: 300, label: "Store" },
          ].map((building) => {
            const radius = 120; // Increased distance from center
            const x = radius * Math.cos((building.angle * Math.PI) / 180);
            const y = radius * Math.sin((building.angle * Math.PI) / 180);

            return (
              <div
                key={building.name}
                className="absolute w-20 h-20 transition-all duration-300 hover:scale-105" // Increased size
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
                onClick={() => handleNavigateTo(building.name)}
              >
                <div className="flex flex-col items-center gap-1">
                  {/* Building Image - Now with round shape */}
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-indigo-200  p-1 shadow-md">
                    <img
                      src={`/assets/buildings/${building.name}.png`}
                      alt={building.label}
                      className="w-full h-full object-contain object-center"
                    />
                  </div>

                  {/* Name with curvy border */}
                  <div
                    className="px-3 py-1 bg-white/90 rounded-full border border-indigo-200 shadow-sm 
                          text-xs font-medium text-indigo-800 whitespace-nowrap"
                  >
                    {building.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Optional navigation status */}
      {navigationTarget && (
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 bg-blue-100 text-blue-800 px-6 py-2 rounded shadow z-50 font-semibold text-center">
          Navigating to:{" "}
          {navigationTarget
            .replace("-", " ")
            .replace("room", "Room")
            .replace(/\b\w/g, (c) => c.toUpperCase())}
          <br />
          <span className="text-sm text-blue-700">
            Click on building to open
          </span>
        </div>
      )}

      {/* Existing UI prompts remain unchanged */}
      {garbageItems.some((item) => item.near && !item.collected) && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-white text-black font-semibold px-4 py-2 rounded shadow z-50">
          {isTouchDevice ? (
            <button
              onClick={handleInteraction}
              className="bg-blue-600 text-white px-3 py-1 rounded"
            >
              Tap to pick up garbage
            </button>
          ) : (
            <>
              Press <span className="text-blue-600">E</span> to pick up garbage
            </>
          )}
        </div>
      )}
      {carryingGarbage && !nearBin && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-yellow-100 text-yellow-800 font-semibold px-4 py-2 rounded shadow z-50">
          Carrying garbage — go to the bin!
        </div>
      )}
      {nearBin && carryingGarbage && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-green-100 text-green-800 font-semibold px-4 py-2 rounded shadow z-50">
          {isTouchDevice ? (
            <button
              onClick={handleInteraction}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Tap to drop in bin
            </button>
          ) : (
            <>
              Press <span className="text-green-600">E</span> to drop garbage in
              bin
            </>
          )}
        </div>
      )}
      {showDropMessage && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white font-bold px-4 py-2 rounded shadow z-50">
          Garbage dropped! Good job 🎉
        </div>
      )}

      {/* Show Help Button only after onboarding */}
      {showHelpButton && (
        <button
          onClick={handleCallJackForHelp}
          className="absolute bottom-10 right-10 z-50
    flex items-center gap-2 
    bg-gradient-to-r from-purple-100 to-blue-100 
    text-purple-800 font-semibold px-5 py-2 
    rounded-full shadow-lg hover:shadow-xl 
    border-2 border-purple-200 hover:border-purple-300
    transition-all duration-300 hover:scale-105"
        >
          <span className="text-xl">📞</span>
          <span>Call Jack</span>
        </button>
      )}

      {/* NPC Dialog (shown initially + when help is called) */}
      {showNPCDialog && (
        <NPCDialog
          message={npcMessage}
          showAgeGroup={showAgeGroup}
          onAgeSelect={handleAgeGroupSelect}
          showEmotions={showEmotions}
          onEmotionSelect={handleEmotionSelect}
          showFAQs={showFAQs}
          onCloseFAQs={() => {
            setShowFAQs(false);
            setShowNPCDialog(false);
            setShowHelpButton(true);
          }}
        />
      )}
    </div>
  );
}
