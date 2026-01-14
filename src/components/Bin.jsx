import { forwardRef } from "react";
import { useDracoGLTF } from "../hooks/useDracoGLTF";

const Bin = forwardRef((props, ref) => {
  const { nodes, materials } = useDracoGLTF("/assets/models/bin.glb");
  return (
    <group
      ref={ref}
      {...props}
      dispose={null}
      visible={props.visible !== false}
    >
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.02}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_2.geometry}
          material={materials.Bottom}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Object_3.geometry}
          material={materials.material}
        />
      </group>
    </group>
  );
});

useDracoGLTF.preload("/assets/models/bin.glb");

export default Bin;
