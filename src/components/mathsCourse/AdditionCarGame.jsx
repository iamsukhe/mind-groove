import { useEffect, useRef, useState } from "react";
import { Howl } from "howler";

const LANE_X = [60, 160, 260]; // lane centers for a 400px-wide road

const AdditionCarGame = ({ onExit, coinCount, setCoinCount }) => {
  const clickSoundRef = useRef(null);
  const engineSoundRef = useRef(null);
  const gameAreaRef = useRef(null);

  const [player, setPlayer] = useState({ x: 180, y: 500, speed: 3 });
  const [keys, setKeys] = useState({});
  const [score, setScore] = useState(0);
  const [start, setStart] = useState(false);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [problem, setProblem] = useState({ question: "", answer: 0 });
  const [enemyCars, setEnemyCars] = useState([]);
  const [lineOffset, setLineOffset] = useState(0);
  const [ipadMode, setIpadMode] = useState(false); // big touch controls

  // ---------- Sounds ----------
  useEffect(() => {
    clickSoundRef.current = new Howl({
      src: ["/assets/audio/click.mp3"],
      volume: 0.5,
    });

    engineSoundRef.current = new Howl({
      src: ["/assets/audio/engine.mp3"],
      loop: true,
      volume: 0.5,
    });
  }, []);

  // ---------- Problem generation ----------
  function generateProblem() {
    const a = Math.floor(Math.random() * 9) + 1;
    const b = Math.floor(Math.random() * 9) + 1;
    return { question: `${a} + ${b}`, answer: a + b };
  }

  // pick a random lane, optionally excluding the given lane
  function randomLane(excludeX = null) {
    const options =
      excludeX == null ? LANE_X : LANE_X.filter((x) => x !== excludeX);
    return options[Math.floor(Math.random() * options.length)];
  }

  // set up 3 cars (1 correct + 2 wrong) with randomized lanes and Y positions
  // eslint-disable-next-line react-hooks/exhaustive-deps
  function generateEnemyCars(correctAnswer) {
    const answers = new Set([correctAnswer]);
    while (answers.size < 3) {
      const wrong = Math.floor(Math.random() * 17) + 2; // 2..18
      if (wrong !== correctAnswer) answers.add(wrong);
    }
    const arr = Array.from(answers);

    // shuffle answers so the correct one appears at random positions
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    let lastLane = null;
    return arr.map((num, i) => {
      const lane = randomLane(lastLane);
      lastLane = lane;
      return {
        id: i,
        number: num,
        x: lane,
        y: -120 * (i + 1) - Math.floor(Math.random() * 120), // random stagger
      };
    });
  }

  // ---------- Keyboard ----------
  useEffect(() => {
    function keyDown(e) {
      const k = e.key.toLowerCase();
      setKeys((prev) => ({ ...prev, [k]: true }));
      if (k === "p") togglePause();
    }
    function keyUp(e) {
      const k = e.key.toLowerCase();
      setKeys((prev) => ({ ...prev, [k]: false }));
    }
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- Game loop ----------
  useEffect(() => {
    if (!start || paused) return;

    let animationFrameId;

    const gameLoop = () => {
      // move player
      setPlayer((prev) => {
        if (!gameAreaRef.current) return prev;
        const road = gameAreaRef.current.getBoundingClientRect();

        let newX = prev.x;
        let newY = prev.y;

        if ((keys["arrowup"] || keys["w"]) && newY > 0) newY -= prev.speed;
        if ((keys["arrowdown"] || keys["s"]) && newY < road.height - 50)
          newY += prev.speed;
        if ((keys["arrowleft"] || keys["a"]) && newX > 0) newX -= prev.speed;
        if ((keys["arrowright"] || keys["d"]) && newX < road.width - 30)
          newX += prev.speed;

        return { ...prev, x: newX, y: newY };
      });

      // move enemies + collisions
      setEnemyCars((prevEnemies) => {
        if (!gameAreaRef.current) return prevEnemies;
        const road = gameAreaRef.current.getBoundingClientRect();

        let newEnemies = prevEnemies.map((enemy) => {
          let newY = enemy.y + player.speed;
          let newX = enemy.x;
          if (newY > road.height) {
            // recycle above with new random lane and offset
            newY = -150 - Math.floor(Math.random() * 150);
            newX = randomLane(enemy.x);
          }
          return { ...enemy, y: newY, x: newX };
        });

        const playerRect = {
          top: player.y,
          bottom: player.y + 50,
          left: player.x,
          right: player.x + 30,
        };

        for (let enemy of newEnemies) {
          const enemyRect = {
            top: enemy.y,
            bottom: enemy.y + 50,
            left: enemy.x,
            right: enemy.x + 30,
          };

          const colliding = !(
            playerRect.bottom < enemyRect.top ||
            playerRect.top > enemyRect.bottom ||
            playerRect.right < enemyRect.left ||
            playerRect.left > enemyRect.right
          );

          if (colliding) {
            if (enemy.number === problem.answer) {
              // correct: increase score + coins, refresh problem & enemies
              setScore((s) => s + 1);
              setCoinCount?.((c) => (typeof c === "number" ? c + 5 : 5)); // +5 coins
              const next = generateProblem();
              setProblem(next);
              return generateEnemyCars(next.answer);
            } else {
              // wrong: game over
              setStart(false);
              setPaused(false);
              setGameOver(true);
              engineSoundRef.current?.stop();
              return prevEnemies;
            }
          }
        }

        return newEnemies;
      });

      setLineOffset((prev) => (prev + player.speed) % 120);
      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [
    keys,
    start,
    paused,
    player.speed,
    player.x,
    player.y,
    problem.answer,
    setCoinCount,
    generateEnemyCars,
  ]);

  // ---------- Start / Pause ----------
  function startGame() {
    clickSoundRef.current?.play();
    const newProblem = generateProblem();
    setProblem(newProblem);
    setEnemyCars(generateEnemyCars(newProblem.answer));
    setPlayer({ x: 180, y: 500, speed: 3 });
    setScore(0);
    setLineOffset(0);
    setGameOver(false);
    setPaused(false);
    setStart(true);
    engineSoundRef.current?.play();
  }

  function togglePause() {
    if (!start) return;
    clickSoundRef.current?.play();
    setPaused((p) => {
      const next = !p;
      if (next) engineSoundRef.current?.pause();
      else engineSoundRef.current?.play();
      return next;
    });
  }

  // ---------- initial setup ----------
  useEffect(() => {
    const newProblem = generateProblem();
    setProblem(newProblem);
    setEnemyCars(generateEnemyCars(newProblem.answer));
  }, [generateEnemyCars]);

  // ---------- iPad touch helpers ----------
  const setKeyHeld = (key, held) => {
    setKeys((prev) => ({ ...prev, [key]: held }));
  };

  const TouchButton = ({ label, onStartHold, onEndHold, className = "" }) => (
    <button
      className={`select-none rounded-2xl px-6 py-5 text-lg font-bold shadow-lg bg-black/50 text-white active:scale-95 ${className}`}
      onMouseDown={(e) => {
        e.preventDefault();
        onStartHold?.();
      }}
      onMouseUp={(e) => {
        e.preventDefault();
        onEndHold?.();
      }}
      onMouseLeave={onEndHold}
      onTouchStart={(e) => {
        e.preventDefault();
        onStartHold?.();
      }}
      onTouchEnd={(e) => {
        e.preventDefault();
        onEndHold?.();
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      className="carGame relative w-screen h-screen bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: "url('assets/addition-game-bg.jpg')" }}
    >
      {/* Close Button */}
      <img
        src="/assets/back.png"
        alt="Exit Game"
        onClick={() => {
          engineSoundRef.current?.stop();
          onExit();
        }}
        className="absolute bottom-4 right-4 z-40 w-14 h-14 cursor-pointer hover:scale-105 transition-transform duration-300"
      />

      {/* Top-right controls: Pause + iPad Mode */}
      <div className="absolute top-4 right-4 z-40 flex gap-3">
        <button
          onClick={togglePause}
          disabled={!start}
          className={`px-4 py-2 rounded-xl text-white font-semibold shadow ${
            start
              ? paused
                ? "bg-green-600 hover:bg-green-700"
                : "bg-yellow-600 hover:bg-yellow-700"
              : "bg-gray-500 cursor-not-allowed"
          }`}
          title="Press P to toggle"
        >
          {paused ? "Resume" : "Pause"}
        </button>
        <button
          onClick={() => {
            clickSoundRef.current?.play();
            setIpadMode((v) => !v);
          }}
          className={`px-4 py-2 rounded-xl text-white font-semibold shadow ${
            ipadMode
              ? "bg-blue-700 hover:bg-blue-800"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {ipadMode ? "iPad Mode: On" : "iPad Mode: Off"}
        </button>
      </div>

      {/* Overlay: Play / Paused / Game Over */}
      {(!start || paused || gameOver) && (
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-30 flex flex-col justify-center items-center space-y-6">
          {gameOver && (
            <div className="text-white text-3xl font-bold">
              Game Over! Final Score: {score}
            </div>
          )}
          {paused && !gameOver && start && (
            <div className="text-white text-3xl font-bold">Paused</div>
          )}
          {(!start || gameOver) && (
            <img
              src="assets/play-button.png"
              alt="Start Game"
              onClick={startGame}
              className="w-[160px] h-auto cursor-pointer drop-shadow-lg transition hover:scale-105"
            />
          )}
          {paused && (
            <button
              onClick={togglePause}
              className="px-6 py-3 rounded-2xl bg-green-600 hover:bg-green-700 text-white font-bold shadow"
            >
              Resume
            </button>
          )}
        </div>
      )}

      {/* Game Area */}
      <div
        ref={gameAreaRef}
        className="gameArea relative mx-auto w-[400px] h-screen bg-gray-800 border-r-4 border-l-4 border-dashed border-gray-300 overflow-hidden"
      >
        {/* HUD: Score + Coins */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 flex gap-4">
          <div className="bg-green-600 min-w-[160px] h-[54px] px-4 flex justify-center items-center text-white text-lg font-bold shadow-md select-none rounded-xl">
            Score: {score}
          </div>
          <div className="bg-yellow-500 min-w-[160px] h-[54px] px-4 flex justify-center items-center text-white text-lg font-bold shadow-md select-none rounded-xl">
            Coins: {coinCount ?? 0} 🪙
          </div>
        </div>

        {/* Player Car */}
        <div
          className="car absolute w-[50px] h-[80px] bg-center bg-no-repeat bg-contain rounded-md z-10"
          style={{
            top: player.y,
            left: player.x,
            backgroundImage: "url('assets/car.png')",
          }}
        >
          <div className="absolute -top-8 w-full text-center text-white font-extrabold text-xl select-none whitespace-nowrap">
            {problem.question}
          </div>
        </div>

        {/* Enemy Cars */}
        {enemyCars.map((enemy) => (
          <div
            key={enemy.id}
            className="enemyCar absolute w-[30px] h-[50px] bg-center bg-no-repeat bg-contain rounded-md flex justify-center items-center text-white font-extrabold select-none z-10"
            style={{
              top: enemy.y,
              left: enemy.x,
              backgroundImage: "url('https://i.imgur.com/OdL0XPt.png')",
            }}
          >
            {enemy.number}
          </div>
        ))}

        {/* Center dashed lines */}
        {(() => {
          if (!gameAreaRef.current) return null;
          const roadHeight = gameAreaRef.current.clientHeight;
          const lineSpacing = 120;
          const dashCount = Math.ceil(roadHeight / lineSpacing) + 2;

          return [...Array(dashCount)].map((_, i) => (
            <div
              key={i}
              className="line absolute w-3 h-24 bg-white left-1/2 -translate-x-1/2 rounded-sm z-0"
              style={{
                top:
                  ((i * lineSpacing + lineOffset) % (dashCount * lineSpacing)) -
                  lineSpacing,
              }}
            />
          ));
        })()}
      </div>

      {/* iPad Mode: On-screen controls */}
      {ipadMode && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-4">
          {!start && !gameOver && (
            <TouchButton
              label="Start"
              onStartHold={startGame}
              onEndHold={() => {}}
              className="w-44"
            />
          )}
          <div className="grid grid-cols-3 gap-4">
            <div />
            <TouchButton
              label="↑"
              onStartHold={() => setKeyHeld("arrowup", true)}
              onEndHold={() => setKeyHeld("arrowup", false)}
              className="w-24"
            />
            <div />
            <TouchButton
              label="←"
              onStartHold={() => setKeyHeld("arrowleft", true)}
              onEndHold={() => setKeyHeld("arrowleft", false)}
              className="w-24"
            />
            <TouchButton
              label={paused ? "Resume" : "Pause"}
              onStartHold={togglePause}
              onEndHold={() => {}}
              className="w-24"
            />
            <TouchButton
              label="→"
              onStartHold={() => setKeyHeld("arrowright", true)}
              onEndHold={() => setKeyHeld("arrowright", false)}
              className="w-24"
            />
            <div />
            <TouchButton
              label="↓"
              onStartHold={() => setKeyHeld("arrowdown", true)}
              onEndHold={() => setKeyHeld("arrowdown", false)}
              className="w-24"
            />
            <div />
          </div>
        </div>
      )}
    </div>
  );
};

export default AdditionCarGame;
