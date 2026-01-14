import { useRef, useEffect, useState, forwardRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import Avatar from "./Avatar";
import * as THREE from "three";
import AvatarOne from "./store/AvatarOne";
import AvatarTwo from "./store/AvatarTwo";

const MovableBoy = forwardRef(
  (
    {
      initialPosition,
      boundingBoxes = [],
      characterColors,
      chosenAvatar = "sam",
      joystickDirection = { x: 0, y: 0 },
      followMode = true,
    },
    ref
  ) => {
    const { camera } = useThree();
    const keys = useRef({});
    const speed = 0.2;
    const pos = useRef([...initialPosition]);
    const rotationY = useRef(0);
    const [isMoving, setIsMoving] = useState(false);

    // Keyboard controls
    useEffect(() => {
      const downHandler = (e) => {
        keys.current[e.key.toLowerCase()] = true;
      };
      const upHandler = (e) => {
        keys.current[e.key.toLowerCase()] = false;
      };
      window.addEventListener("keydown", downHandler);
      window.addEventListener("keyup", upHandler);
      return () => {
        window.removeEventListener("keydown", downHandler);
        window.removeEventListener("keyup", upHandler);
      };
    }, []);

    // Collision detection parameters
    const capsuleHeight = 1.6;
    const capsuleRadius = 0.5;

    useFrame(() => {
      if (!ref.current) return;

      let dx = 0;
      let dz = 0;

      // Get movement vectors based on camera or character orientation
      const forward = new THREE.Vector3();
      const right = new THREE.Vector3();

      if (followMode) {
        // Camera-relative movement
        camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        right.crossVectors(new THREE.Vector3(0, 1, 0), forward);
      } else {
        // Character-relative movement
        forward.set(0, 0, -1);
        right.set(1, 0, 0);
      }

      // Movement input handling
      if (
        keys.current["w"] ||
        keys.current["arrowup"] ||
        joystickDirection.y > 0.5
      ) {
        dx += forward.x;
        dz += forward.z;
      }
      if (
        keys.current["s"] ||
        keys.current["arrowdown"] ||
        joystickDirection.y < -0.5
      ) {
        dx -= forward.x;
        dz -= forward.z;
      }
      if (
        keys.current["a"] ||
        keys.current["arrowleft"] ||
        joystickDirection.x < -0.5
      ) {
        dx += right.x;
        dz += right.z;
      }
      if (
        keys.current["d"] ||
        keys.current["arrowright"] ||
        joystickDirection.x > 0.5
      ) {
        dx -= right.x;
        dz -= right.z;
      }

      // Check if character is moving
      const moving = dx !== 0 || dz !== 0;
      setIsMoving(moving);

      if (moving) {
        // Normalize movement vector
        const length = Math.sqrt(dx * dx + dz * dz);
        dx = (dx / length) * speed;
        dz = (dz / length) * speed;

        // Calculate next position
        const nextPos = [
          pos.current[0] + dx,
          pos.current[1],
          pos.current[2] + dz,
        ];

        // Collision detection
        const playerBox = new THREE.Box3().setFromCenterAndSize(
          new THREE.Vector3(...nextPos),
          new THREE.Vector3(capsuleRadius * 2, capsuleHeight, capsuleRadius * 2)
        );

        const willCollide = boundingBoxes.some((box) => {
          const boxHeight = box.max.y - box.min.y;
          const playerCenter = new THREE.Vector3(...nextPos);
          const boxCenter = new THREE.Vector3();
          box.getCenter(boxCenter);
          const distance = playerCenter.distanceTo(boxCenter);

          if (boxHeight > 1 && distance < 15 && box.intersectsBox(playerBox)) {
            return true;
          }
          return false;
        });

        if (!willCollide) {
          // Update position
          pos.current = nextPos;
          ref.current.position.set(...pos.current);

          // Update rotation to face movement direction
          if (followMode) {
            rotationY.current = Math.atan2(dx, dz);
          } else {
            rotationY.current = Math.atan2(-dx, -dz);
          }
          ref.current.rotation.y = rotationY.current;
        }
      }
    });

    const renderSelectedAvatar = () => {
      const props = {
        rotation: [0, 0, 0],
        isMoving,
        castShadow: true,
        receiveShadow: true,
      };

      switch (chosenAvatar.toLowerCase()) {
        case "tony":
          return (
            <AvatarOne
              {...props}
              hatColor={characterColors.tony.hatColor}
              scale={2}
            />
          );
        case "lily":
          return (
            <AvatarTwo
              {...props}
              hatColor={characterColors.lily.hatColor}
              scale={2.8}
            />
          );
        case "sam":
        default:
          return (
            <Avatar
              rotation={[0, 0, 0]}
              isMoving={isMoving}
              scale={1.5}
              hairColor={characterColors.sam.hairColor}
              shirtColor={characterColors.sam.shirtColor}
              pantsColor={characterColors.sam.pantsColor}
            />
          );
      }
    };

    return (
      <group ref={ref} position={initialPosition} scale={0.9}>
        {renderSelectedAvatar()}
      </group>
    );
  }
);

MovableBoy.displayName = "MovableBoy";

export default MovableBoy;
