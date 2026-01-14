import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Rain({ count = 1200, speed = 5, size = 0.1 }) {
  const rainRef = useRef();
  const splashRef = useRef();
  const particles = useRef(
    Array(count)
      .fill()
      .map(() => ({
        y: Math.random() * 50 + 20,
        x: Math.random() * 100 - 50,
        z: Math.random() * 100 - 50,
        speed: 3 + Math.random() * 0.5,
        splash: 0, // 0 = falling, >0 = splashing
      }))
  );

  useFrame(() => {
    if (!rainRef.current || !splashRef.current) return;

    const rainPositions = rainRef.current.geometry.attributes.position.array;
    const splashPositions =
      splashRef.current.geometry.attributes.position.array;
    const splashSizes = splashRef.current.geometry.attributes.size.array;

    let splashCount = 0;

    particles.current.forEach((p, i) => {
      const idx = i * 3;

      if (p.splash === 0) {
        // Falling rain
        p.y -= p.speed * speed * 0.01;

        if (p.y <= 0) {
          // Hit ground
          p.splash = 1; // Start splash animation
          p.y = 0;
        }

        rainPositions[idx] = p.x;
        rainPositions[idx + 1] = p.y;
        rainPositions[idx + 2] = p.z;
      } else {
        // Splash effect
        p.splash += 0.02;
        if (p.splash > 1) {
          // Reset to falling
          p.y = Math.random() * 50 + 20;
          p.x = Math.random() * 100 - 50;
          p.z = Math.random() * 100 - 50;
          p.splash = 0;
        } else {
          // Add to splash render
          const splashIdx = splashCount * 3;
          splashPositions[splashIdx] = p.x;
          splashPositions[splashIdx + 1] = 0.01; // Slightly above ground
          splashPositions[splashIdx + 2] = p.z;
          splashSizes[splashCount] = Math.sin(p.splash * Math.PI) * 0.3;
          splashCount++;
        }
      }
    });

    rainRef.current.geometry.attributes.position.needsUpdate = true;

    if (splashCount > 0) {
      splashRef.current.geometry.setDrawRange(0, splashCount);
      splashRef.current.geometry.attributes.position.needsUpdate = true;
      splashRef.current.geometry.attributes.size.needsUpdate = true;
    } else {
      splashRef.current.geometry.setDrawRange(0, 0);
    }
  });

  return (
    <>
      <points ref={rainRef}>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={new Float32Array(count * 3)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          attach="material"
          size={size}
          sizeAttenuation={true}
          color="#aaccff"
          transparent
          opacity={0.7}
        />
      </points>

      <points ref={splashRef}>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={new Float32Array(count * 3)}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-size"
            count={count}
            array={new Float32Array(count)}
            itemSize={1}
          />
        </bufferGeometry>
        <pointsMaterial
          attach="material"
          size={0.1}
          sizeAttenuation={true}
          color="#88aaff"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  );
}
