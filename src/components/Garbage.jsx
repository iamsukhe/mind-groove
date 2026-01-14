import { forwardRef } from "react";
import { useDracoGLTF } from "../hooks/useDracoGLTF";

const Garbage = forwardRef((props, ref) => {
  const { nodes, materials } = useDracoGLTF("/assets/models/garbage.glb");

  return (
    <group
      ref={ref}
      {...props}
      dispose={null}
      visible={props.visible !== false} // default to true
    >
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Trash_Pile_03_GEO_Pile_of_Trash_0.geometry}
        material={materials.Pile_of_Trash}
        position={[4.582, 0, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Trash_Pile_02_GEO_Pile_of_Trash_0.geometry}
        material={materials.Pile_of_Trash}
        position={[2.568, 0, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Trahs_Pile_01_GEO_Pile_of_Trash_0.geometry}
        material={materials.Pile_of_Trash}
      />
    </group>
  );
});

useDracoGLTF.preload("/assets/models/garbage.glb");

export default Garbage;
