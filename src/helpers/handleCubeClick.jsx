const handleCubeClick = (
  setSelectedBuilding,
  setShowGameMenu,
  setOpenStore,
  setSelectedGame,
  setShowSchoolMenu
) => {
  // Handle the cube click event

  return (cubeName) => {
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
    } else if (cubeName === "police-station") {
      setSelectedBuilding({
        name: "Police Station",
        description:
          "This is the school – a fun place to learn, grow, and make new friends! Inside, you'll find classrooms full of exciting lessons, colorful books, and helpful teachers. You can play during break time, join group activities, and explore your favorite subjects like math, science, and art. The school is where every day becomes a new adventure in learning!",
        imageUrl: "/assets/buildings/school-room.png",
      });
    } else if (cubeName === "store") {
      setSelectedBuilding({
        name: "Store",
        description:
          "This is the store to buy items for your avatar. You can purchase house, accessories, and other fun items to customize your character.",
        imageUrl: "/assets/buildings/school-room.png",
        onClick: () => setOpenStore(true),
      });
    }
  };
};

export default handleCubeClick;
