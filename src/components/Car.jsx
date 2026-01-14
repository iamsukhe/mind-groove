import { useEffect, useRef } from "react";
import { useAnimations } from "@react-three/drei";
import { useDracoGLTF } from "../hooks/useDracoGLTF";

export function Car({ isMoving = false, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useDracoGLTF(
    "/assets/models/car.glb"
  );
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    const walkAction = actions["Take 001"];

    if (walkAction) {
      if (isMoving) {
        walkAction.reset().fadeIn(0.3).play();
      } else {
        walkAction.fadeOut(0.3);
      }
    }
  }, [isMoving, actions]);

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group
            name="b137c15a2b4a4f4d896a47b3d5ff6b47fbx"
            rotation={[Math.PI / 2, 0, 0]}
            scale={0.01}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group
                  name="group"
                  position={[-1.397, 0.02, 0.063]}
                  scale={0.024}
                >
                  <group name="tyres">
                    <group name="polySurface1">
                      <mesh
                        name="polySurface1_tyres1_0"
                        castShadow
                        receiveShadow
                        geometry={nodes.polySurface1_tyres1_0.geometry}
                        material={materials.tyres1}
                      />
                    </group>
                    <group name="polySurface2">
                      <group name="transform3" />
                    </group>
                    <group name="polySurface3">
                      <group name="transform5" />
                    </group>
                    <group name="polySurface4">
                      <group name="transform7" />
                    </group>
                    <group name="polySurface5">
                      <group name="transform9" />
                    </group>
                    <group name="polySurface6">
                      <group name="transform8" />
                    </group>
                    <group name="polySurface7">
                      <group name="transform2" />
                    </group>
                    <group name="polySurface8">
                      <group name="transform4" />
                    </group>
                    <group name="polySurface9">
                      <group name="transform6" />
                    </group>
                    <group name="polySurface10">
                      <mesh
                        name="polySurface10_tyres1_0"
                        castShadow
                        receiveShadow
                        geometry={nodes.polySurface10_tyres1_0.geometry}
                        material={materials.tyres1}
                      />
                    </group>
                    <group name="transform1" />
                  </group>
                  <group name="main_color1">
                    <mesh
                      name="main_color1_main_color_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.main_color1_main_color_0.geometry}
                      material={materials.main_color}
                    />
                  </group>
                  <group name="seate">
                    <mesh
                      name="seate_seate_color_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.seate_seate_color_0.geometry}
                      material={materials.seate_color}
                    />
                  </group>
                  <group name="interior1">
                    <mesh
                      name="interior1_interior_color_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.interior1_interior_color_0.geometry}
                      material={materials.interior_color}
                    />
                  </group>
                  <group name="fremes">
                    <mesh
                      name="fremes_outer_glass_frem_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.fremes_outer_glass_frem_0.geometry}
                      material={materials.outer_glass_frem}
                    />
                  </group>
                  <group name="lover">
                    <mesh
                      name="lover_lover_color_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.lover_lover_color_0.geometry}
                      material={materials.lover_color}
                    />
                  </group>
                  <group name="miters">
                    <mesh
                      name="miters_digital_meter_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.miters_digital_meter_0.geometry}
                      material={materials.digital_meter}
                    />
                  </group>
                  <group name="mashine">
                    <mesh
                      name="mashine_mashine1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.mashine_mashine1_0.geometry}
                      material={materials.mashine1}
                    />
                  </group>
                  <group name="add_ons">
                    <mesh
                      name="add_ons_add_ons1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.add_ons_add_ons1_0.geometry}
                      material={materials.add_ons1}
                    />
                  </group>
                </group>
                <group name="polySurface2_1" position={[1.916, 1.706, 6.079]}>
                  <mesh
                    name="polySurface2_tyres1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface2_tyres1_0.geometry}
                    material={materials.tyres1}
                  />
                </group>
                <group name="polySurface3_1" position={[-4.653, 1.706, 6.079]}>
                  <mesh
                    name="polySurface3_tyres1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface3_tyres1_0.geometry}
                    material={materials.tyres1}
                  />
                </group>
                <group name="polySurface4_1" position={[-4.653, 1.706, -4.906]}>
                  <mesh
                    name="polySurface4_tyres1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface4_tyres1_0.geometry}
                    material={materials.tyres1}
                  />
                </group>
                <group name="polySurface5_1" position={[1.916, 1.706, -4.906]}>
                  <mesh
                    name="polySurface5_tyres1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface5_tyres1_0.geometry}
                    material={materials.tyres1}
                  />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useDracoGLTF.preload("/assets/models/car.glb");
