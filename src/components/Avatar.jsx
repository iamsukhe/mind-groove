import { useEffect, useRef } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { useDracoGLTF } from "../hooks/useDracoGLTF";

export default function Avatar({
  isMoving = false,
  shirtColor = null,
  pantsColor = null,
  hairColor = null,
  ...props
}) {
  const group = useRef();
  const { nodes, materials, animations } = useDracoGLTF(
    "/assets/models/avatar-compressed.glb"
  );
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const walkAction = actions["Puppet Kid Armature|Walk"];
    const idleAction = actions["Puppet Kid Armature|Idle"];

    if (walkAction && idleAction) {
      // Fade out the other animation
      if (isMoving) {
        idleAction.fadeOut(0.3);
        walkAction.reset().fadeIn(0.3).play();
      } else {
        walkAction.fadeOut(0.3);
        idleAction.reset().fadeIn(0.3).play();
      }
    }
  }, [isMoving, actions]);

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group
            name="2ab5a54e0de8404ab8056003d6acf768fbx"
            rotation={[Math.PI / 2, 0, 0]}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group name="Puppet_Kid_Armature">
                  a
                  <group name="Object_5">
                    <primitive object={nodes.Hips_01} />
                    <group name="Object_36" />
                    <group name="Object_39" />
                    <group name="Object_42" />
                    <group name="Object_45" />
                    <group name="Object_48" />
                    <group name="Object_51" />
                    <group name="Object_54" />
                    <group name="Object_57" />
                    <group name="Object_60" />
                  </group>
                </group>
                <group name="head" />
                <group name="body" />
                <group name="eyebrows" />
                <group name="eyes" />
                <group name="hair" />
                <group name="mouth" />
                <group name="slippers" />
                <group name="shirt" />
                <group name="shorts" />
              </group>
            </group>
          </group>
          <skinnedMesh
            name="Object_37"
            geometry={nodes.Object_37.geometry}
            material={materials.puppet_material}
            skeleton={nodes.Object_37.skeleton}
          />
          <skinnedMesh
            name="Object_38"
            geometry={nodes.Object_38.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_38.skeleton}
          />
          <skinnedMesh
            name="Object_40"
            geometry={nodes.Object_40.geometry}
            material={materials.puppet_material}
            skeleton={nodes.Object_40.skeleton}
          />
          <skinnedMesh
            name="Object_41"
            geometry={nodes.Object_41.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_41.skeleton}
          />
          <skinnedMesh
            name="Object_43"
            geometry={nodes.Object_43.geometry}
            // material={new THREE.MeshStandardMaterial({ color: "red" })}  // eye brows
            material={
              hairColor
                ? new THREE.MeshStandardMaterial({ color: hairColor })
                : materials.puppet_material
            }
            skeleton={nodes.Object_43.skeleton}
          />
          <skinnedMesh
            name="Object_44"
            geometry={nodes.Object_44.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_44.skeleton}
          />
          <skinnedMesh
            name="Object_46"
            geometry={nodes.Object_46.geometry}
            material={materials.puppet_material}
            skeleton={nodes.Object_46.skeleton}
          />
          <skinnedMesh
            name="Object_47"
            geometry={nodes.Object_47.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_47.skeleton}
          />
          <skinnedMesh
            name="Object_49"
            geometry={nodes.Object_49.geometry}
            material={
              hairColor
                ? new THREE.MeshStandardMaterial({ color: hairColor })
                : materials.puppet_material
            }
            skeleton={nodes.Object_49.skeleton}
          />
          <skinnedMesh
            name="Object_50"
            geometry={nodes.Object_50.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_50.skeleton}
          />
          <skinnedMesh
            name="Object_52"
            geometry={nodes.Object_52.geometry}
            material={materials.puppet_material}
            skeleton={nodes.Object_52.skeleton}
          />
          <skinnedMesh
            name="Object_53"
            geometry={nodes.Object_53.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_53.skeleton}
          />
          <skinnedMesh
            name="Object_55"
            geometry={nodes.Object_55.geometry}
            material={materials.puppet_material}
            skeleton={nodes.Object_55.skeleton}
            // material={new THREE.MeshStandardMaterial({ color: "blue" })} slipper
          />
          <skinnedMesh
            name="Object_56"
            geometry={nodes.Object_56.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_56.skeleton}
          />
          <skinnedMesh
            name="Object_58"
            geometry={nodes.Object_58.geometry}
            material={
              shirtColor
                ? new THREE.MeshStandardMaterial({ color: shirtColor })
                : materials.puppet_material
            }
            skeleton={nodes.Object_58.skeleton}
          />
          <skinnedMesh
            name="Object_59"
            geometry={nodes.Object_59.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_59.skeleton}
          />
          <skinnedMesh
            name="Object_61"
            geometry={nodes.Object_61.geometry}
            material={
              pantsColor
                ? new THREE.MeshStandardMaterial({ color: pantsColor })
                : materials.puppet_material
            }
            skeleton={nodes.Object_61.skeleton}
          />
          <skinnedMesh
            name="Object_62"
            geometry={nodes.Object_62.geometry}
            material={materials.Outline_Material}
            skeleton={nodes.Object_62.skeleton}
          />
        </group>
      </group>
    </group>
  );
}

useGLTF.preload("/assets/models/avatar-compressed.glb");
