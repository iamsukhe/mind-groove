import { Canvas } from "@react-three/fiber";
import { OrbitControls, Center, Sky } from "@react-three/drei";
import { Suspense, useState } from "react";
import DefaultHouse from "./store/DefaultHouse";
import HouseOne from "./store/HouseOne";

export default function House({ onClose, purchaseItems }) {
  const [selectedHouse, setSelectedHouse] = useState("Default House");

  return (
    <div className="w-screen h-screen relative bg-gray-100 flex justify-center items-center">
      {/* Back Button */}
      <img
        src="/assets/game-menu/back.png"
        alt="Back to Start"
        onClick={onClose}
        className="absolute top-4 right-4 w-24 bg-white text-black px-4 py-2 rounded-full shadow-lg flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform duration-300 z-10"
      />

      {/* House Selection Buttons */}
      <div className="absolute top-4 left-4 z-10 flex gap-4">
        <button
          onClick={() => setSelectedHouse("Default House")}
          className={`px-4 py-2 rounded-full font-semibold ${
            selectedHouse === "Default House"
              ? "bg-blue-600 text-white"
              : "bg-white text-black shadow"
          } hover:bg-blue-500 hover:text-white transition`}
        >
          Default House
        </button>

        <button
          onClick={() => purchaseItems.room2 && setSelectedHouse("Cute House")}
          disabled={!purchaseItems.room2}
          className={`px-4 py-2 rounded-full font-semibold ${
            selectedHouse === "Cute House"
              ? "bg-blue-600 text-white"
              : !purchaseItems.room2
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-white text-black shadow hover:bg-blue-500 hover:text-white"
          } transition`}
        >
          {!purchaseItems.room2 ? "Locked House" : "Cute House"}
        </button>
      </div>

      {/* Wrapper to scale down on iPad */}
      <div className="house-canvas-wrapper">
        <Canvas shadows camera={{ position: [20, 15, 24], fov: 50 }}>
          <Sky sunPosition={[100, 20, 100]} turbidity={10} rayleigh={1} />
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 10, 5]}
            intensity={1}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />

          <Suspense fallback={null}>
            <Center>
              {selectedHouse === "Default House" ? (
                <DefaultHouse scale={0.2} />
              ) : (
                purchaseItems.room2 && <HouseOne scale={0.2} />
              )}
            </Center>
          </Suspense>

          <OrbitControls />
        </Canvas>
      </div>

      <style jsx>{`
        .house-canvas-wrapper {
          width: 100vw;
          height: 100vh;
          transition: transform 0.3s ease;
        }

        /* iPad portrait and landscape widths */
        @media (min-width: 768px) and (max-width: 1024px) {
          .house-canvas-wrapper {
            transform: scale(0.75);
            transform-origin: center center;
          }
        }
      `}</style>
    </div>
  );
}
