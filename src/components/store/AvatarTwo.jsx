import { useEffect, useRef } from "react";
import { useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { useDracoGLTF } from "../../hooks/useDracoGLTF";

export default function AvatarTwo({
  isMoving = false,
  hatColor = null,
  ...props
}) {
  const group = useRef();
  const { nodes, materials, animations } = useDracoGLTF(
    "/assets/models/avatar_two.glb"
  );

  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const walkAction = actions["HatKidGreg.ao|RunCycle"];
    const idleAction = actions["HatKidGreg.ao|Idle"];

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
        <group
          name="Sketchfab_model"
          rotation={[-Math.PI / 2, 0, 0]}
          // scale={3.704}
        >
          <group
            name="HatKidGregfbx"
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.01}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group
                  name="HatKidGregao"
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={100}
                >
                  <group name="Object_5">
                    <primitive object={nodes._rootJoint} />
                    <skinnedMesh
                      name="Object_110"
                      geometry={nodes.Object_110.geometry}
                      material={materials.material_0}
                      skeleton={nodes.Object_110.skeleton}
                    />
                    <skinnedMesh
                      name="Object_111"
                      geometry={nodes.Object_111.geometry}
                      material={
                        hatColor
                          ? new THREE.MeshStandardMaterial({
                              color: hatColor,
                            })
                          : materials.Invisible
                      } // Cap color
                      skeleton={nodes.Object_111.skeleton}
                    />
                    <skinnedMesh
                      name="Object_112"
                      geometry={nodes.Object_112.geometry}
                      material={materials.hatkid_facial_eyes}
                      skeleton={nodes.Object_112.skeleton}
                    />
                    <skinnedMesh
                      name="Object_113"
                      geometry={nodes.Object_113.geometry}
                      material={materials.HatKid_Facial_Expression}
                      skeleton={nodes.Object_113.skeleton}
                    />
                    <group
                      name="Object_109"
                      rotation={[-Math.PI / 2, 0, 0]}
                      scale={100}
                    />
                  </group>
                </group>
                <group
                  name="HatKidGregmo"
                  rotation={[-Math.PI / 2, 0, 0]}
                  scale={100}
                />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useDracoGLTF.preload("/assets/models/avatar_two.glb");
