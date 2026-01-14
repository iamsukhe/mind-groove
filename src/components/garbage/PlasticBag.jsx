import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

const PlasticBag = ({ ref, position, path, visible = true }) => {
  const texture = useLoader(THREE.TextureLoader, path);

  return (
    <sprite
      ref={ref}
      position={position}
      scale={[2, 2, 1]} // Smaller size
      onPointerOver={() => ref.current.scale.set(2, 2, 1)}
      onPointerOut={() => ref.current.scale.set(2.2, 2.2, 1)}
      visible={visible}
    >
      <spriteMaterial attach="material" map={texture} />
    </sprite>
  );
};

export default PlasticBag;
