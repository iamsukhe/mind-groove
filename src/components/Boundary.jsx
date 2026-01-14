import { useDracoGLTF } from "../hooks/useDracoGLTF";

export default function Boundary(props) {
  const { nodes, materials } = useDracoGLTF("/assets/models/boundary.glb");
  return (
    <group {...props} dispose={null}>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Boundary.geometry}
        material={materials.M_Wood}
      />
    </group>
  );
}

useDracoGLTF.preload("/assets/models/boundary.glb");
