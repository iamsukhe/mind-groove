import { useLoader } from "@react-three/fiber";
import * as THREE from "three";

const BoneWaste = ({ ref, position, visible = true }) => {
  const texture = useLoader(
    THREE.TextureLoader,
    "/assets/garbage/bone-waste.png"
  );

  return (
    <mesh
      ref={ref}
      position={position}
      rotation={[-Math.PI / 2, 0, 0]} // Lay flat on XZ plane
      scale={[3, 3, 1]} // Smaller size
      visible={visible}
      onPointerOver={() => ref.current.scale.set(3.6, 3.6, 1)}
      onPointerOut={() => ref.current.scale.set(3, 3, 1)}
    >
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent />
    </mesh>
  );
};

export default BoneWaste;
