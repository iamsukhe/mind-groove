import { useGLTF, Text } from "@react-three/drei";

export default function NoticeBoard({ text, ...props }) {
  const { nodes, materials } = useGLTF("/assets/models/notice_board.glb");

  return (
    <group {...props} dispose={null}>
      <group scale={0.026}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Symmetry_5__0.geometry}
          material={materials["Scene_-_Root"]}
          position={[-0.88, 126.307, -0.722]}
        />
        {/* ✅ Add 3D Text */}
        <Text
          position={[0, 190, 10]} // moved z from 0 → 10
          rotation={[0, 0, 0]}
          fontSize={30}
          fontWeight={"bold"}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {text}
        </Text>
      </group>
    </group>
  );
}

useGLTF.preload("/assets/models/notice_board.glb");
