import React, { useRef, useEffect, useState, forwardRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Car } from "./Car";

const MovableCar = forwardRef(
  ({ initialPosition, boundingBoxes = [], isControllable }, ref) => {
    const keys = useRef({});
    const speed = 0.3;
    const pos = useRef([...initialPosition]);
    const rotationY = useRef(0);
    const movingRef = useRef(false);
    const [isCarMoving, setCarIsMoving] = useState(false);

    useEffect(() => {
      const downHandler = (e) => {
        keys.current[e.key.toLowerCase()] = true;
      };
      const upHandler = (e) => {
        keys.current[e.key.toLowerCase()] = false;
      };

      if (isControllable) {
        window.addEventListener("keydown", downHandler);
        window.addEventListener("keyup", upHandler);
      }

      return () => {
        window.removeEventListener("keydown", downHandler);
        window.removeEventListener("keyup", upHandler);
      };
    }, [isControllable]);

    useFrame(() => {
      if (!ref.current || !isControllable) {
        if (movingRef.current) {
          movingRef.current = false;
          setCarIsMoving(false);
        }
        return;
      }

      let dx = 0;
      let dz = 0;
      if (keys.current["w"] || keys.current["arrowup"]) dz -= 1;
      if (keys.current["s"] || keys.current["arrowdown"]) dz += 1;
      if (keys.current["a"] || keys.current["arrowleft"]) dx -= 1;
      if (keys.current["d"] || keys.current["arrowright"]) dx += 1;

      const moving = dx !== 0 || dz !== 0;

      if (moving !== movingRef.current) {
        movingRef.current = moving;
        setCarIsMoving(moving);
      }

      if (moving) {
        const length = Math.sqrt(dx * dx + dz * dz);
        dx /= length;
        dz /= length;

        const nextPos = [
          pos.current[0] + dx * speed,
          pos.current[1],
          pos.current[2] + dz * speed,
        ];

        const playerBox = new THREE.Box3().setFromCenterAndSize(
          new THREE.Vector3(...nextPos),
          new THREE.Vector3(2, 1.5, 4)
        );

        const willCollide = boundingBoxes.some((box) =>
          box.intersectsBox(playerBox)
        );

        if (!willCollide) {
          pos.current = nextPos;
          ref.current.position.set(...pos.current);
          rotationY.current = Math.atan2(dx, dz);
          ref.current.rotation.y = rotationY.current;
        }
      }
    });

    return (
      <group ref={ref} position={initialPosition} scale={25}>
        <Car rotation={[0, 0, 0]} isMoving={isCarMoving} />
      </group>
    );
  }
);

export default MovableCar;
