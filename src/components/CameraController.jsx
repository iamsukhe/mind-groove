import { useRef, useEffect, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import { useThree, useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CameraController({ targetRef }) {
  const controlsRef = useRef();
  const { camera } = useThree();

  const initialPos = useRef(new THREE.Vector3(0, 40, 80)); // start far
  const finalPos = useRef(new THREE.Vector3(0, 15, 30)); // normal view

  const [animationDone, setAnimationDone] = useState(false);
  const progress = useRef(0);

  useEffect(() => {
    camera.position.copy(initialPos.current); // start from far
  }, [camera]);

  useFrame(() => {
    if (!targetRef.current || !controlsRef.current) return;

    if (!animationDone) {
      progress.current += 0.01; // speed of zoom-in
      if (progress.current >= 1) {
        progress.current = 1;
        setAnimationDone(true);
      }

      camera.position.lerpVectors(
        initialPos.current,
        finalPos.current,
        progress.current
      );
      camera.lookAt(targetRef.current.position);
    } else {
      // Maintain OrbitControls behavior after animation
      controlsRef.current.target.lerp(targetRef.current.position, 0.1);
      controlsRef.current.update();
    }
  });

  return <OrbitControls ref={controlsRef} enabled={animationDone} />;
}
