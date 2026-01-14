import { useRef } from "react";
import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

const SpriteArrow = ({ position, onClick, visible = true }) => {
  const ref = useRef();
  const texture = useLoader(THREE.TextureLoader, "/assets/arrow.png");

  return (
    <sprite
      ref={ref}
      position={position}
      scale={[5, 5, 1]}
      onClick={onClick}
      onPointerOver={() => ref.current.scale.set(6, 6, 1)}
      onPointerOut={() => ref.current.scale.set(5, 5, 1)}
      visible={visible}
    >
      <spriteMaterial attach="material" map={texture} />
    </sprite>
  );
};

export default SpriteArrow;
