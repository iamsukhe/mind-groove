import React, { useEffect, useRef, useState } from "react";

const FISH_COLORS = ["#FF8C42", "#3E78B2", "#AA7BC3", "#FFD166", "#06D6A0"];
const FISH_SIZES = ["small", "medium", "large"];

const getSizeRadius = (size) =>
  size === "small" ? 10 : size === "medium" ? 16 : 24;
const getSizePoints = (size) =>
  size === "small" ? 30 : size === "medium" ? 20 : 10;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

function makeFish(id, width, height) {
  const size = FISH_SIZES[Math.floor(Math.random() * FISH_SIZES.length)];
  const color = FISH_COLORS[Math.floor(Math.random() * FISH_COLORS.length)];
  const y = rand(height * 0.25, height * 0.75);
  const leftToRight = Math.random() > 0.5;
  const x = leftToRight ? -50 : width + 50;
  const speed =
    rand(0.3, 1.0) * (size === "large" ? 0.6 : size === "medium" ? 0.9 : 1.2);
  return {
    id,
    x,
    y,
    size,
    color,
    dir: leftToRight ? 1 : -1,
    speed,
    bob: Math.random() * 1000,
    wiggleSeed: Math.random() * 1000,
    flip: leftToRight ? 1 : -1,
  };
}

/** Small fish icon for the Target panel (matches pond fish shape) */
function FishIcon({ color, size, scale = 1 }) {
  const r = getSizeRadius(size) * 1.3 * scale;
  return (
    <div
      style={{
        position: "relative",
        width: r * 2.2,
        height: r * 1.4,
        filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.25))",
      }}
      aria-hidden
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color,
          borderRadius: `${r}px ${r}px ${r * 0.6}px ${r}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          right: r * 0.15,
          top: r * 0.28,
          width: r * 0.3,
          height: r * 0.3,
          background: "white",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: r * 0.22,
          top: r * 0.36,
          width: r * 0.16,
          height: r * 0.16,
          background: "black",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -r * 0.2,
          top: r * 0.25,
          width: r * 0.7,
          height: r * 0.5,
          background: color,
          clipPath: "polygon(100% 50%, 0% 0%, 0% 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -r * 0.22,
          left: r * 0.3,
          width: r * 0.8,
          height: r * 0.4,
          background: color,
          borderRadius: "50%",
          transform: "rotate(25deg)",
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -r * 0.22,
          left: r * 0.3,
          width: r * 0.8,
          height: r * 0.4,
          background: color,
          borderRadius: "50%",
          transform: "rotate(-25deg)",
          opacity: 0.9,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: `${r}px`,
          boxShadow: "inset -6px -6px 10px rgba(0,0,0,0.15)",
        }}
      />
    </div>
  );
}

export default function FishingPond({ onExit, coinCount = 0, setCoinCount }) {
  const pondRef = useRef(null);
  const rafRef = useRef(null);
  const splashAudioRef = useRef(null);
  const catchAudioRef = useRef(null);

  const [width, setWidth] = useState(720);
  const [height, setHeight] = useState(360);
  const [fish, setFish] = useState([]);
  const [nextFishId, setNextFishId] = useState(1);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [lives, setLives] = useState(3);
  const [target, setTarget] = useState({ color: "#FF8C42", size: "small" });
  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [splashes, setSplashes] = useState([]);
  const [muted, setMuted] = useState(false);
  const [highContrast, setHighContrast] = useState(false);

  // iPad: detect touch once to scale hit radius a bit
  const [isTouch, setIsTouch] = useState(false);

  // UNIQUE ID counters (fix duplicate key warnings)
  const rippleIdRef = useRef(1);
  const splashIdRef = useRef(1);

  // Audio
  useEffect(() => {
    splashAudioRef.current = new Audio("/assets/audio/splash.mp3");
    catchAudioRef.current = new Audio("/assets/audio/catch.mp3");
    [splashAudioRef.current, catchAudioRef.current].forEach((a) => {
      a.volume = 0.6;
    });
  }, []);
  useEffect(() => {
    if (splashAudioRef.current) splashAudioRef.current.muted = muted;
    if (catchAudioRef.current) catchAudioRef.current.muted = muted;
  }, [muted]);

  // ---- 100vh fix via --vh
  useEffect(() => {
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty("--vh", `${vh}px`);
    };
    setVh();
    window.addEventListener("resize", setVh);
    window.addEventListener("orientationchange", setVh);
    return () => {
      window.removeEventListener("resize", setVh);
      window.removeEventListener("orientationchange", setVh);
    };
  }, []);

  // Responsive size (tablet: slightly smaller)
  useEffect(() => {
    const updateSize = () => {
      const vw = Math.min(1280, window.innerWidth);
      const vh = Math.min(1366, window.innerHeight);
      const isTablet = vw >= 768 && vw < 1024;

      // Center pond target aspect 16:9
      const maxPondWidth = Math.min(
        isTablet ? 860 : 980,
        Math.max(520, vw * (isTablet ? 0.86 : 0.92))
      );
      const maxPondHeight = Math.min(
        isTablet ? 540 : 620,
        Math.max(320, vh * (isTablet ? 0.46 : 0.52))
      );
      const targetAspect = 16 / 9;
      let w = maxPondWidth;
      let h = w / targetAspect;
      if (h > maxPondHeight) {
        h = maxPondHeight;
        w = h * targetAspect;
      }
      setWidth(Math.round(w));
      setHeight(Math.round(h));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    window.addEventListener("orientationchange", updateSize);
    return () => {
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("orientationchange", updateSize);
    };
  }, []);

  // Initial fish
  useEffect(() => {
    const initial = [];
    for (let i = 0; i < 8; i++) initial.push(makeFish(i + 1, width, height));
    setNextFishId(9);
    setFish(initial);
  }, [width, height]);

  const pickNewTarget = () => {
    setTarget({
      color: FISH_COLORS[Math.floor(Math.random() * FISH_COLORS.length)],
      size: FISH_SIZES[Math.floor(Math.random() * FISH_SIZES.length)],
    });
  };

  // Fish movement
  useEffect(() => {
    if (paused || gameOver) return;

    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(2, (now - last) / 16.666);
      last = now;

      setFish((prev) => {
        let next = prev
          .map((f) => {
            const nx = f.x + f.dir * f.speed * dt * 1.4;
            const ny = f.y + Math.sin((f.bob + now * 0.0025) * 1.4);
            const wiggle = Math.sin((f.wiggleSeed + now * 0.008) * 2) * 6;
            return { ...f, x: nx, y: ny, wiggle, flip: f.dir === 1 ? 1 : -1 };
          })
          .filter((f) => {
            if (f.dir === 1 && f.x > width + 90) return false;
            if (f.dir === -1 && f.x < -90) return false;
            return true;
          });

        if (Math.random() < 0.02 && next.length < 10) {
          next = [...next, makeFish(nextFishId, width, height)];
          setNextFishId((n) => n + 1);
        }
        return next;
      });

      // Ripples & splashes evolve
      setRipples((prev) =>
        prev
          .map((r) => ({
            ...r,
            size: r.size + 0.7,
            opacity: r.opacity - 0.015,
          }))
          .filter((r) => r.opacity > 0.02)
      );
      setSplashes((prev) =>
        prev
          .map((s) => ({ ...s, size: s.size + 1.0, opacity: s.opacity - 0.03 }))
          .filter((s) => s.opacity > 0.03)
      );

      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused, gameOver, width, height, nextFishId]);

  const addRipple = (x, y, size = 8, opacity = 0.8) => {
    const id = rippleIdRef.current++;
    setRipples((prev) => [...prev, { id, x, y, size, opacity }]);
  };
  const addSplash = (x, y, size = 12, opacity = 1, color) => {
    const id = splashIdRef.current++;
    setSplashes((prev) => [...prev, { id, x, y, size, opacity, color }]);
  };

  // Unified pointer handler (mouse/touch/pen)
  const onPondPointerDown = (e) => {
    if (paused || gameOver) return;
    if (!pondRef.current) return;

    if (e.pointerType === "touch") setIsTouch(true);
    e.preventDefault();

    const rect = pondRef.current.getBoundingClientRect();
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY);
    if (clientX == null || clientY == null) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    setMoves((m) => m + 1);

    addSplash(x, y, 12, 1);
    addRipple(x, y, 8, 0.8);
    if (splashAudioRef.current) {
      splashAudioRef.current.currentTime = 0;
      splashAudioRef.current.play().catch(() => {});
    }

    setFish((prev) => {
      if (prev.length === 0) return prev;

      const pondW = pondRef.current.clientWidth || width;
      const pondH = pondRef.current.clientHeight || height;

      let best = null;
      let bestDist = Infinity;
      for (const f of prev) {
        const fx = (f.x / width) * pondW;
        const fy = (f.y / height) * (pondH * 0.9);
        const d = Math.hypot(fx - x, fy - y);
        if (d < bestDist) {
          bestDist = d;
          best = f;
        }
      }

      // Tablet: slightly smaller fish but fair hit radius
      const baseHit = best ? getSizeRadius(best.size) + 14 : 16;
      const hitRadius = isTouch ? baseHit + 8 : baseHit;

      if (best && bestDist <= hitRadius) {
        const isMatch =
          best.color === target.color && best.size === target.size;
        if (isMatch) {
          const points = getSizePoints(best.size);
          setScore((s) => s + points);
          setCoinCount?.((c) => c + Math.max(1, Math.round(points / 10)));

          for (let i = 0; i < 6; i++) {
            addSplash(
              x + (Math.random() * 40 - 20),
              Math.max(10, y - Math.random() * 20),
              14,
              1,
              "#FFD700"
            );
          }
          if (catchAudioRef.current) {
            catchAudioRef.current.currentTime = 0;
            catchAudioRef.current.play().catch(() => {});
          }
        } else {
          setLives((l) => Math.max(0, l - 1));
        }

        const filtered = prev.filter((f) => f.id !== best.id);
        setTimeout(pickNewTarget, 300);
        return filtered;
      }
      return prev;
    });
  };

  // Game over
  useEffect(() => {
    if (lives <= 0) setGameOver(true);
  }, [lives]);

  // Keyboard
  useEffect(() => {
    const handler = (e) => {
      if (e.key === " " || e.key === "Enter") {
        if (!pondRef.current) return;
        const rect = pondRef.current.getBoundingClientRect();
        onPondPointerDown({
          preventDefault: () => {},
          clientX: rect.left + rect.width / 2,
          clientY: rect.top + rect.height / 2,
        });
      } else if (e.key === "Escape") {
        onExit?.();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onExit]);

  const renderFish = () =>
    fish.map((f) => {
      const left = (f.x / width) * 100;
      const top = (f.y / height) * 80 + 10;

      // Slightly smaller fish on tablet
      const tabletScale =
        typeof window !== "undefined" &&
        window.innerWidth >= 768 &&
        window.innerWidth < 1024
          ? 0.9
          : 1;

      const r = getSizeRadius(f.size) * (isTouch ? 1.02 : 1) * tabletScale;

      return (
        <div
          key={f.id}
          className="fish-animation"
          style={{
            position: "absolute",
            left: `${left}%`,
            top: `${top}%`,
            transform: `translate(-50%, -50%) scaleX(${f.flip})`,
            width: `${r * 2}px`,
            height: `${r * 1.3}px`,
            zIndex: 5,
            rotate: `${f.wiggle}deg`,
            transition: "transform 0.15s ease-out",
            willChange: "transform",
            WebkitTapHighlightColor: "transparent",
          }}
        >
          <div className="fish">
            <div
              className="fish-body"
              style={{
                backgroundColor: f.color,
                width: "100%",
                height: "100%",
                borderRadius: `${r}px ${r}px ${r / 2}px ${r}px`,
              }}
            >
              <div className="eye">
                <div className="pupil" />
              </div>
              <div className="mouth" />
              <div className="scale scale-1" />
              <div className="scale scale-2" />
              <div className="scale scale-3" />
            </div>
            <div className="fin top-fin" style={{ backgroundColor: f.color }} />
            <div
              className="fin bottom-fin"
              style={{ backgroundColor: f.color }}
            />
            <div className="tail" style={{ backgroundColor: f.color }} />
          </div>
        </div>
      );
    });

  return (
    <div
      className={`w-screen min-h-[calc(var(--vh,1vh)*100)] flex items-center justify-center p-2 sm:p-3 ${
        highContrast ? "bg-black" : "bg-gradient-to-b from-blue-900 to-teal-900"
      }`}
      style={{ WebkitTapHighlightColor: "transparent" }}
    >
      <style jsx>{`
        .fish {
          position: relative;
          width: 100%;
          height: 100%;
        }
        .fish-body {
          position: relative;
          border-radius: 50%;
          box-shadow: inset -5px -5px 10px rgba(0, 0, 0, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          filter: drop-shadow(2px 4px 3px rgba(0, 0, 0, 0.3));
        }
        .eye {
          position: absolute;
          right: 15%;
          top: 15%;
          width: 15%;
          height: 15%;
          background: white;
          border-radius: 50%;
          z-index: 3;
        }
        .pupil {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 50%;
          height: 50%;
          background: black;
          border-radius: 50%;
          transform: translate(-50%, -50%);
        }
        .mouth {
          position: absolute;
          right: 5%;
          top: 30%;
          width: 10%;
          height: 5%;
          border-bottom: 2px solid #333;
          border-radius: 0 0 50% 50%;
        }
        .scale {
          position: absolute;
          width: 15%;
          height: 15%;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
        }
        .scale-1 {
          top: 20%;
          left: 30%;
        }
        .scale-2 {
          top: 25%;
          left: 50%;
        }
        .scale-3 {
          top: 20%;
          left: 70%;
        }
        .fin {
          position: absolute;
          border-radius: 50%;
          filter: drop-shadow(1px 2px 3px rgba(0, 0, 0, 0.2));
        }
        .top-fin {
          top: -15%;
          left: 30%;
          width: 40%;
          height: 25%;
          transform: rotate(30deg);
          animation: finWave 0.8s infinite ease-in-out alternate;
        }
        .bottom-fin {
          bottom: -15%;
          left: 30%;
          width: 40%;
          height: 25%;
          transform: rotate(-30deg);
          animation: finWave 1s infinite ease-in-out alternate-reverse;
        }
        .tail {
          position: absolute;
          left: -10%;
          top: 15%;
          width: 30%;
          height: 40%;
          border-radius: 50% 0 0 50%;
          transform: rotate(10deg);
          animation: tailWag 0.5s infinite ease-in-out alternate;
          clip-path: polygon(100% 50%, 0% 0%, 0% 100%);
        }
        @keyframes finWave {
          0% {
            transform: rotate(30deg);
          }
          100% {
            transform: rotate(42deg);
          }
        }
        @keyframes tailWag {
          0% {
            transform: rotate(8deg);
          }
          100% {
            transform: rotate(-8deg);
          }
        }
        /* Make everything smaller on tablets (md: 768–1023px) */
        @media (min-width: 768px) and (max-width: 1023px) {
          .tablet-tight p,
          .tablet-tight li,
          .tablet-tight div,
          .tablet-tight button {
            font-size: 0.9rem !important;
          }
          .tablet-tight .tight-pad {
            padding: 0.6rem !important;
          }
        }
      `}</style>

      {/* Three columns on md+ : Left Panel | Game | Right Panel */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {/* LEFT PANEL (Instructions + Target) */}
        <div
          className={`col-span-1 ${
            highContrast ? "bg-white/10" : "bg-white/15"
          } tablet-tight tight-pad p-3 sm:p-4 rounded-2xl backdrop-blur-sm text-white shadow-xl border border-white/10`}
        >
          <h2 className="text-xl sm:text-2xl font-extrabold mb-2">
            🎣 Fishing Pond
          </h2>

          {/* Instructions */}
          <div className="mb-3 bg-white/10 p-3 sm:p-4 rounded-xl leading-relaxed text-white">
            <p className="font-bold text-sm sm:text-base">How to Play</p>
            <ol className="list-decimal ml-5 mt-1 space-y-1 text-sm">
              <li>
                Look at the <span className="underline">Target Fish</span>.
              </li>
              <li>Tap or click a fish in the pond.</li>
              <li>
                Match the same <b>colour</b> and <b>size</b> to win coins.
              </li>
              <li>Wrong fish? That’s okay — try again!</li>
            </ol>
          </div>

          {/* Target */}
          <div className="bg-white/10 p-3 sm:p-4 rounded-xl">
            <div className="text-xs sm:text-sm text-white/90 mb-2">
              Target Fish
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <FishIcon color={target.color} size={target.size} scale={0.9} />
              <div className="text-base sm:text-lg font-bold capitalize">
                {target.size}{" "}
                <span
                  style={{
                    color: target.color,
                    textShadow: "0 1px 1px rgba(0,0,0,0.25)",
                  }}
                >
                  {target.color.replace("#", "").toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* GAME CENTER */}
        <div className="col-span-1 relative">
          <div
            ref={pondRef}
            role="button"
            aria-label="Fishing pond — tap or click fish to catch"
            onPointerDown={onPondPointerDown}
            style={{
              width: "100%",
              height: height,
              position: "relative",
              borderRadius: 18,
              overflow: "hidden",
              touchAction: "none",
              background: highContrast
                ? "linear-gradient(180deg, #0a0a0a 0%, #111 100%)"
                : `linear-gradient(180deg, rgba(42,130,255,0.25) 0%, rgba(3,105,161,0.35) 50%, rgba(3,86,131,0.5) 100%)`,
              border: "2px solid rgba(255, 255, 255, 0.15)",
              boxShadow: `inset 0 20px 40px rgba(0, 0, 0, 0.35), 0 10px 20px rgba(0, 0, 0, 0.2)`,
              cursor: "pointer",
              WebkitTapHighlightColor: "transparent",
            }}
          >
            {/* Water sparkle */}
            {!highContrast && (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "20%",
                  background:
                    "linear-gradient(to bottom, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)",
                  pointerEvents: "none",
                }}
              />
            )}

            {/* Light rays */}
            {!highContrast && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: `
                    repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 12px,
                      rgba(255,255,255,0.03) 12px,
                      rgba(255,255,255,0.03) 24px
                    )`,
                  opacity: 0.3,
                  pointerEvents: "none",
                }}
              />
            )}

            {/* Fish */}
            {renderFish()}

            {/* Ripples */}
            {ripples.map((r) => (
              <div
                key={r.id}
                style={{
                  position: "absolute",
                  left: `${r.x}px`,
                  top: `${r.y}px`,
                  transform: "translate(-50%, -50%)",
                  width: `${r.size}px`,
                  height: `${r.size}px`,
                  borderRadius: "50%",
                  border: `2px solid rgba(255, 255, 255, ${r.opacity * 0.6})`,
                  opacity: r.opacity,
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Splashes */}
            {splashes.map((s) => (
              <div
                key={s.id}
                style={{
                  position: "absolute",
                  left: `${s.x}px`,
                  top: `${s.y}px`,
                  transform: "translate(-50%, -50%)",
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  background: s.color || "rgba(255, 255, 255, 0.8)",
                  borderRadius: "50%",
                  opacity: s.opacity,
                  filter: "blur(1px)",
                  pointerEvents: "none",
                }}
              />
            ))}

            {/* Plants */}
            {!highContrast && (
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "15%",
                  background:
                    "linear-gradient(to bottom, transparent, rgba(34,139,34,0.33) 25%, rgba(0,100,0,0.45) 100%)",
                  pointerEvents: "none",
                }}
              />
            )}
          </div>

          {/* Helper text */}
          <div className="mt-2 flex items-center justify-center">
            <p className="text-white/95 text-xs sm:text-sm bg-black/20 px-3 py-1.5 rounded-xl">
              Tap or click a fish to catch it!
            </p>
          </div>

          {/* Game over modal */}
          {gameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-xl">
              <div className="bg-gradient-to-b from-blue-800 to-blue-900 p-4 sm:p-5 rounded-2xl max-w-sm w-full text-center border border-white/10 text-white">
                <h3 className="text-xl sm:text-2xl font-extrabold mb-2">
                  Game Over
                </h3>
                <p className="mb-4 text-base sm:text-lg">
                  Final score: {score}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setFish(
                        Array.from({ length: 8 }, (_, i) =>
                          makeFish(i + 10000, width, height)
                        )
                      );
                      setScore(0);
                      setMoves(0);
                      setLives(3);
                      setGameOver(false);
                      pickNewTarget();
                    }}
                    className="px-3 py-2 sm:px-4 sm:py-3 bg-green-500 hover:bg-green-600 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Play Again
                  </button>
                  <button
                    onClick={onExit}
                    className="px-3 py-2 sm:px-4 sm:py-3 bg-gray-600 hover:bg-gray-500 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Exit
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT PANEL (Stats + Controls) */}
        <div
          className={`col-span-1 ${
            highContrast ? "bg-white/10" : "bg-white/15"
          } tablet-tight tight-pad p-3 sm:p-4 rounded-2xl backdrop-blur-sm text-white shadow-xl border border-white/10`}
        >
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3">
            <div className="bg-white/10 p-2.5 sm:p-3 rounded-xl">
              <div className="text-xs sm:text-sm text-white/90">Score</div>
              <div className="text-xl sm:text-2xl font-extrabold">{score}</div>
            </div>
            <div className="bg-white/10 p-2.5 sm:p-3 rounded-xl">
              <div className="text-xs sm:text-sm text-white/90">Moves</div>
              <div className="text-lg sm:text-xl font-bold">{moves}</div>
            </div>
          </div>

          <div className="mb-3 bg-white/10 p-2.5 sm:p-3 rounded-xl">
            <div className="text-xs sm:text-sm text-white/90 mb-2">Lives</div>
            <div className="flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={`life-${i}`}
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${
                    i < lives ? "bg-red-500" : "bg-red-500/30"
                  }`}
                  aria-label={i < lives ? "life" : "lost life"}
                />
              ))}
            </div>
          </div>

          <div className="mb-3 bg-white/10 p-2.5 sm:p-3 rounded-xl">
            <div className="text-xs sm:text-sm text-white/90 mb-1">Coins</div>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-yellow-400 rounded-full flex items-center justify-center text-xs font-extrabold text-yellow-900">
                ¢
              </div>
              <div className="text-lg sm:text-xl font-extrabold">
                {coinCount}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col gap-2">
            <button
              className="px-3 py-2 text-sm sm:text-base bg-white/20 hover:bg-white/30 rounded-xl transition-all font-semibold"
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? "▶ Resume" : "⏸ Pause"}
            </button>
            <button
              className="px-3 py-2 text-sm sm:text-base bg-white/20 hover:bg-white/30 rounded-xl font-semibold"
              onClick={() => {
                setFish(
                  Array.from({ length: 8 }, (_, i) =>
                    makeFish(i + 1000, width, height)
                  )
                );
                setScore(0);
                setMoves(0);
                setLives(3);
                setGameOver(false);
                pickNewTarget();
              }}
            >
              🔄 New Pond
            </button>
            <button
              className="px-3 py-2 text-sm sm:text-base bg-white/20 hover:bg-white/30 rounded-xl font-semibold"
              onClick={() => setMuted((m) => !m)}
            >
              {muted ? "🔊 Sound On" : "🔈 Mute"}
            </button>
            <button
              className="px-3 py-2 text-sm sm:text-base bg-white/20 hover:bg-white/30 rounded-xl font-semibold"
              onClick={() => setHighContrast((v) => !v)}
            >
              {highContrast ? "🌈 Normal Contrast" : "🌓 High Contrast"}
            </button>
            <button
              className="px-3 py-2 text-sm sm:text-base bg-red-500/70 hover:bg-red-500/80 rounded-xl font-bold"
              onClick={onExit}
            >
              ← Exit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
