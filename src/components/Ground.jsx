import React from "react";

export default function Ground() {
  return (
    <mesh position={[0, 0, 0]} rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[150, 150]} />
      <meshStandardMaterial color="#04a71b" />
    </mesh>
  );
}
