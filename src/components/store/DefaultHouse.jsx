import { useRef } from "react";
import { useDracoGLTF } from "../../hooks/useDracoGLTF";

export default function DefaultHouse({ ...props }) {
  const group = useRef();
  const { nodes, materials } = useDracoGLTF(
    "assets/models//store/default_house.glb"
  );

  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group
            name="b0a4bfb18e8840e9a80f6bf6c26897d3fbx"
            rotation={[Math.PI / 2, 0, 0]}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group
                  name="pCube1"
                  position={[-6.5, 0, 6.467]}
                  scale={[36.308, 0.49, 36.474]}
                >
                  <mesh
                    name="pCube1_lambert2_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube1_lambert2_0.geometry}
                    material={materials.lambert2}
                  />
                </group>
                <group
                  name="group"
                  position={[7.853, 0, 6.74]}
                  rotation={[-Math.PI, -1.566, -Math.PI]}
                >
                  <group
                    name="pasted__pCube1"
                    position={[-5.218, 2.745, 2.474]}
                    scale={[0.502, 5.463, 0.502]}
                  >
                    <mesh
                      name="pasted__pCube1_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube1_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube2"
                    position={[0, 5.614, 0]}
                    scale={[12.072, 0.371, 6.191]}
                  >
                    <mesh
                      name="pasted__pCube2_pasted__phong1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube2_pasted__phong1_0.geometry}
                      material={materials.pasted__phong1}
                    />
                  </group>
                  <group
                    name="pasted__pCube3"
                    position={[-5.218, 2.745, -2.511]}
                    scale={[0.502, 5.463, 0.502]}
                  >
                    <mesh
                      name="pasted__pCube3_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube3_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube4"
                    position={[5.238, 2.745, 2.474]}
                    scale={[0.502, 5.463, 0.502]}
                  >
                    <mesh
                      name="pasted__pCube4_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube4_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube5"
                    position={[5.238, 2.745, -2.564]}
                    scale={[0.502, 5.463, 0.502]}
                  >
                    <mesh
                      name="pasted__pCube5_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube5_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder1"
                    position={[-5.21, 4.626, 0]}
                    rotation={[-1.564, 0, 0]}
                    scale={[0.076, 2.265, 0.076]}
                  >
                    <mesh
                      name="pasted__pCylinder1_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder1_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder2"
                    position={[5.251, 4.626, 0]}
                    rotation={[-1.564, 0, 0]}
                    scale={[0.076, 2.265, 0.076]}
                  >
                    <mesh
                      name="pasted__pCylinder2_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder2_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                </group>
                <group
                  name="group1"
                  position={[1.589, 0.266, 8.617]}
                  rotation={[-Math.PI, -0.037, -Math.PI]}
                  scale={[1, 1.138, 1]}
                >
                  <group
                    name="pasted__pCylinder1_1"
                    position={[0, 4.422, 0]}
                    scale={[0.168, 4.445, 0.168]}
                  >
                    <mesh
                      name="pasted__pCylinder1_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder1_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder2_1"
                    position={[0, 4.422, 3.015]}
                    scale={[0.168, 4.445, 0.168]}
                  >
                    <mesh
                      name="pasted__pCylinder2_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder2_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder3"
                    position={[-2.995, 1.735, 0]}
                    scale={[0.168, 1.722, 0.168]}
                  >
                    <mesh
                      name="pasted__pCylinder3_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder3_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder4"
                    position={[-2.995, 1.737, 3.021]}
                    scale={[0.168, 1.722, 0.168]}
                  >
                    <mesh
                      name="pasted__pCylinder4_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder4_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube1_1"
                    position={[-1.682, 3.45, 1.531]}
                    scale={[3.771, 0.538, 3.568]}
                  >
                    <mesh
                      name="pasted__pCube1_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube1_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube2_1"
                    position={[0, 6.291, 1.496]}
                    scale={[0.29, 0.166, 3.122]}
                  >
                    <mesh
                      name="pasted__pCube2_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube2_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube3_1"
                    position={[0, 7.468, 1.496]}
                    scale={[0.29, 1.038, 3.122]}
                  >
                    <mesh
                      name="pasted__pCube3_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube3_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube5_1"
                    position={[0, 5.096, 0.424]}
                    scale={[0.234, 2.24, 0.281]}
                  >
                    <mesh
                      name="pasted__pCube5_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube5_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube6"
                    position={[0, 5.096, 2.567]}
                    scale={[0.234, 2.24, 0.281]}
                  >
                    <mesh
                      name="pasted__pCube6_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube6_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube7"
                    position={[0, 5.096, 1.488]}
                    scale={[0.202, 2.24, 1.163]}
                  >
                    <mesh
                      name="pasted__pCube7_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube7_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCube8"
                    position={[0, 3.919, 1.496]}
                    scale={[0.29, 0.166, 3.122]}
                  >
                    <mesh
                      name="pasted__pCube8_pasted__lambert4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube8_pasted__lambert4_0.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                </group>
                <group
                  name="group2"
                  position={[7.884, 5.879, 4.942]}
                  rotation={[0, -1.565, 0]}
                >
                  <group
                    name="pasted__pCube1_2"
                    position={[-1.159, 0.108, 0]}
                    scale={[1.458, 0.39, 2.123]}
                  >
                    <mesh
                      name="pasted__pCube1_lambert1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube1_lambert1_0.geometry}
                      material={materials.lambert1}
                    />
                  </group>
                  <group
                    name="pasted__pCube2_2"
                    position={[-1.159, 0.497, 0]}
                    rotation={[0, -0.477, 0]}
                    scale={[1.458, 0.39, 2.123]}
                  >
                    <mesh
                      name="pasted__pCube2_lambert1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube2_lambert1_0.geometry}
                      material={materials.lambert1}
                    />
                  </group>
                  <group
                    name="pasted__pCube5_2"
                    position={[1.774, -0.047, 1.225]}
                    rotation={[0, -0.047, 0]}
                    scale={[1.619, 0.01, 2.174]}
                  >
                    <mesh
                      name="pasted__pCube5_pasted__lambert3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube5_pasted__lambert3_0.geometry
                      }
                      material={materials.pasted__lambert3}
                    />
                  </group>
                  <group
                    name="pasted__pCube6_1"
                    position={[4.01, -0.049, 1.044]}
                    rotation={[0, -0.047, -0.034]}
                    scale={[1.619, 0.01, 2.174]}
                  >
                    <mesh
                      name="pasted__pCube6_pasted__lambert2_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube6_pasted__lambert2_0.geometry
                      }
                      material={materials.pasted__lambert2}
                    />
                  </group>
                  <group
                    name="pasted__pCube7_1"
                    position={[-0.951, 0.011, -0.035]}
                    rotation={[0, -0.153, 0]}
                    scale={[1.619, 0.01, 2.174]}
                  >
                    <mesh
                      name="pasted__pCube7_pasted__lambert3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube7_pasted__lambert3_0.geometry
                      }
                      material={materials.pasted__lambert3}
                    />
                  </group>
                  <group
                    name="pasted__pCube8_1"
                    position={[-1.002, 0.523, 0.023]}
                    rotation={[0, -0.542, 0]}
                    scale={[1.619, 0.01, 2.174]}
                  >
                    <mesh
                      name="pasted__pCube8_pasted__lambert3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCube8_pasted__lambert3_0.geometry
                      }
                      material={materials.pasted__lambert3}
                    />
                  </group>
                </group>
                <group
                  name="group3"
                  position={[-2.771, 0.29, 6.74]}
                  scale={[2.805, 1, 2.805]}
                >
                  <group
                    name="pasted__pDisc1"
                    position={[0.146, 0.019, 0]}
                    scale={[2.208, 1.479, 2.704]}
                  >
                    <mesh
                      name="pasted__pDisc1_phong6_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pDisc1_phong6_0.geometry}
                      material={materials.phong6}
                    />
                  </group>
                </group>
                <group
                  name="group4"
                  position={[8.806, 0.273, -2.094]}
                  rotation={[-Math.PI, -1.212, -Math.PI]}
                  scale={1.462}
                >
                  <group
                    name="pasted__pCylinder1_2"
                    position={[0, 0.145, 0]}
                    scale={[1.38, 0.135, 1.38]}
                  >
                    <mesh
                      name="pasted__pCylinder1_lambert2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCylinder1_lambert2_0.geometry}
                      material={materials.lambert2}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder2_2"
                    position={[-0.894, 2.681, 0]}
                    rotation={[0, 0, 0.173]}
                    scale={[0.149, 2.593, 0.149]}
                  >
                    <mesh
                      name="pasted__pCylinder2_pasted__lambert4_0_2"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder2_pasted__lambert4_0_2.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder3_1"
                    position={[-0.764, 5.817, 0]}
                    rotation={[0, 0, -0.423]}
                    scale={[0.149, 1.739, 0.149]}
                  >
                    <mesh
                      name="pasted__pCylinder3_pasted__lambert5_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder3_pasted__lambert5_0.geometry
                      }
                      material={materials.pasted__lambert5}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder4_1"
                    position={[0.6, 7.353, 0]}
                    rotation={[0, 0, -1.227]}
                    scale={[0.149, 1.181, 0.149]}
                  >
                    <mesh
                      name="pasted__pCylinder4_pasted__lambert6_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder4_pasted__lambert6_0.geometry
                      }
                      material={materials.pasted__lambert6}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder5"
                    position={[2.143, 7.399, 0]}
                    rotation={[0, 0, 0.965]}
                    scale={[1.188, 0.753, 1.188]}
                  >
                    <mesh
                      name="pasted__pCylinder5_pasted__standardSurface2_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder5_pasted__standardSurface2_0
                          .geometry
                      }
                      material={materials.pasted__standardSurface2}
                    />
                  </group>
                  <group
                    name="pasted__spotLight1"
                    position={[1.641, 7.478, 0.013]}
                    rotation={[2.421, -0.456, 2.012]}
                    scale={[1, 1, 0.066]}
                  >
                    <group name="Object_72" rotation={[Math.PI / 2, 0, 0]}>
                      <group name="Object_73" />
                    </group>
                  </group>
                </group>
                <group
                  name="group5"
                  position={[0.001, 8.904, -11.489]}
                  scale={[1.771, 1.771, 1]}
                >
                  <group
                    name="pasted__pCube1_3"
                    position={[0, 3.154, 0]}
                    scale={[2.644, 3.103, 0.024]}
                  >
                    <mesh
                      name="pasted__pCube1_phong1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube1_phong1_0.geometry}
                      material={materials.phong1}
                    />
                  </group>
                  <group
                    name="pasted__pCube2_3"
                    position={[0, 4.719, 0]}
                    scale={[2.817, 0.116, 0.103]}
                  >
                    <mesh
                      name="pasted__pCube2_pasted__phong2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube2_pasted__phong2_0.geometry}
                      material={materials.pasted__phong2}
                    />
                  </group>
                  <group
                    name="pasted__pCube3_2"
                    position={[0, 1.589, 0]}
                    scale={[2.817, 0.116, 0.103]}
                  >
                    <mesh
                      name="pasted__pCube3_pasted__phong2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube3_pasted__phong2_0.geometry}
                      material={materials.pasted__phong2}
                    />
                  </group>
                  <group
                    name="pasted__pCube4_1"
                    position={[1.351, 3.18, 0]}
                    rotation={[0, 0, -1.571]}
                    scale={[3.168, 0.116, 0.103]}
                  >
                    <mesh
                      name="pasted__pCube4_pasted__phong2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube4_pasted__phong2_0.geometry}
                      material={materials.pasted__phong2}
                    />
                  </group>
                  <group
                    name="pasted__pCube5_3"
                    position={[-1.352, 3.18, 0]}
                    rotation={[0, 0, -1.571]}
                    scale={[3.168, 0.116, 0.103]}
                  >
                    <mesh
                      name="pasted__pCube5_pasted__phong2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube5_pasted__phong2_0.geometry}
                      material={materials.pasted__phong2}
                    />
                  </group>
                </group>
                <group
                  name="group6"
                  position={[-16.731, 0.272, -2.124]}
                  rotation={[-Math.PI, -1.56, -Math.PI]}
                  scale={1.853}
                >
                  <group
                    name="Leggie"
                    position={[4.088, 1.22, 2.999]}
                    scale={[0.243, 1.23, 0.243]}
                  >
                    <mesh
                      name="Leggie_phong5_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.Leggie_phong5_0.geometry}
                      material={materials.phong5}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder2_3"
                    position={[4.085, 1.22, -3.038]}
                    scale={[0.243, 1.23, 0.243]}
                  >
                    <mesh
                      name="pasted__pCylinder2_pasted__lambert4_0_3"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder2_pasted__lambert4_0_3.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="leggie_2"
                    position={[-4.036, 1.22, 2.999]}
                    scale={[0.243, 1.23, 0.243]}
                  >
                    <mesh
                      name="leggie_2_phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.leggie_2_phong3_0.geometry}
                      material={materials.phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder4_2"
                    position={[-4.034, 1.22, -3.038]}
                    scale={[0.243, 1.23, 0.243]}
                  >
                    <mesh
                      name="pasted__pCylinder4_pasted__lambert4_0_1"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder4_pasted__lambert4_0_1.geometry
                      }
                      material={materials.pasted__lambert4}
                    />
                  </group>
                  <group
                    name="bed_frame"
                    position={[0, 1.804, 0]}
                    scale={[10.033, 0.757, 7.614]}
                  >
                    <mesh
                      name="bed_frame_phong4_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.bed_frame_phong4_0.geometry}
                      material={materials.phong4}
                    />
                  </group>
                  <group
                    name="pasted__pCube2_4"
                    position={[0.078, 2.309, 0.003]}
                    scale={[9.491, 0.545, 7.123]}
                  >
                    <mesh
                      name="pasted__pCube2_blinn1_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube2_blinn1_0.geometry}
                      material={materials.blinn1}
                    />
                  </group>
                  <group
                    name="heaadboard"
                    position={[-4.897, 2.403, 0.025]}
                    scale={[0.412, 4.783, 8.182]}
                  >
                    <mesh
                      name="heaadboard_phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.heaadboard_phong3_0.geometry}
                      material={materials.phong3}
                    />
                  </group>
                  <group
                    name="pillow"
                    position={[-3.589, 2.781, 1.848]}
                    rotation={[-Math.PI, -0.039, -Math.PI]}
                    scale={[2.013, 0.351, 3.098]}
                  >
                    <mesh
                      name="pillow_lambert3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pillow_lambert3_0.geometry}
                      material={materials.lambert3}
                    />
                  </group>
                  <group
                    name="bed_sheets"
                    position={[1.183, 2.359, 0]}
                    scale={[7.369, 0.745, 7.502]}
                  >
                    <mesh
                      name="bed_sheets_phong2_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.bed_sheets_phong2_0.geometry}
                      material={materials.phong2}
                    />
                  </group>
                  <group
                    name="pillow1"
                    position={[-3.627, 2.781, -1.772]}
                    rotation={[Math.PI, 0.076, -Math.PI]}
                    scale={[2.013, 0.351, 3.098]}
                  >
                    <mesh
                      name="pillow1_lambert3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pillow1_lambert3_0.geometry}
                      material={materials.lambert3}
                    />
                  </group>
                </group>
                <group
                  name="pPlane2"
                  position={[-6.933, 14.872, -11.609]}
                  rotation={[-3.035, 1.567, 1.464]}
                  scale={[30.571, 23.592, 37.465]}
                >
                  <mesh
                    name="pPlane2_lambert1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane2_lambert1_0.geometry}
                    material={materials.lambert1}
                  />
                </group>
                <group
                  name="pPlane3"
                  position={[-6.877, 30.001, 6.656]}
                  scale={[37.174, 1, 37.174]}
                >
                  <mesh
                    name="pPlane3_lambert1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane3_lambert1_0.geometry}
                    material={materials.lambert1}
                  />
                </group>
                <group
                  name="spotLight1"
                  position={[-7.532, 30.168, -2.279]}
                  rotation={[0.041, 0, 0]}
                >
                  <group name="Object_111" rotation={[Math.PI / 2, 0, 0]}>
                    <group name="Object_112" />
                  </group>
                </group>
                <group
                  name="spotLight2"
                  position={[-7.532, 30.168, 22.623]}
                  rotation={[0.041, 0, 0]}
                >
                  <group name="Object_114" rotation={[Math.PI / 2, 0, 0]}>
                    <group name="Object_115" />
                  </group>
                </group>
                <group
                  name="spotLight3"
                  position={[-7.532, 17.121, 10.617]}
                  rotation={[-3.136, 0, 0]}
                >
                  <group name="Object_117" rotation={[Math.PI / 2, 0, 0]}>
                    <group name="Object_118" />
                  </group>
                </group>
                <group
                  name="group7"
                  position={[-7.246, 25.218, 4.592]}
                  rotation={[0, -1.442, 0]}
                  scale={2.146}
                >
                  <group
                    name="pasted__pCube1_4"
                    position={[-0.003, 0.307, -2.973]}
                    scale={[1, 0.054, 3.913]}
                  >
                    <mesh
                      name="pasted__pCube1_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube1_pasted__phong3_0.geometry}
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCube2_5"
                    position={[2.97, 0.307, 0.013]}
                    rotation={[0, -1.569, 0]}
                    scale={[1, 0.054, 3.913]}
                  >
                    <mesh
                      name="pasted__pCube2_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube2_pasted__phong3_0.geometry}
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCube3_3"
                    position={[0.017, 0.307, 2.971]}
                    rotation={[-Math.PI, -0.003, -Math.PI]}
                    scale={[1, 0.054, 3.913]}
                  >
                    <mesh
                      name="pasted__pCube3_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube3_pasted__phong3_0.geometry}
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCube4_2"
                    position={[-2.969, 0.307, -0.003]}
                    rotation={[0, 1.567, 0]}
                    scale={[1, 0.054, 3.913]}
                  >
                    <mesh
                      name="pasted__pCube4_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pasted__pCube4_pasted__phong3_0.geometry}
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder1_3"
                    position={[-0.003, 0.307, 0.005]}
                    scale={[1.483, 0.263, 1.483]}
                  >
                    <mesh
                      name="pasted__pCylinder1_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder1_pasted__phong3_0.geometry
                      }
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pSphere1"
                    position={[-0.003, 0.311, 0.005]}
                    scale={[1.424, 1, 1.424]}
                  >
                    <mesh
                      name="pasted__pSphere1_pasted__phong4_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pSphere1_pasted__phong4_0.geometry
                      }
                      material={materials.pasted__phong4}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder2_4"
                    position={[-0.003, 1.284, 0.005]}
                    scale={[0.188, 0.66, 0.188]}
                  >
                    <mesh
                      name="pasted__pCylinder2_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder2_pasted__phong3_0.geometry
                      }
                      material={materials.pasted__phong3}
                    />
                  </group>
                  <group
                    name="pasted__pCylinder3_2"
                    position={[-0.003, 2.13, 0.005]}
                    scale={[1, 0.125, 1]}
                  >
                    <mesh
                      name="pasted__pCylinder3_pasted__phong3_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.pasted__pCylinder3_pasted__phong3_0.geometry
                      }
                      material={materials.pasted__phong3}
                    />
                  </group>
                </group>
                <group
                  name="pPlane4"
                  position={[11.62, 14.872, 6.079]}
                  rotation={[0, -0.005, -1.57]}
                  scale={[30.571, 23.592, 37.465]}
                >
                  <mesh
                    name="pPlane4_lambert1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane4_lambert1_0.geometry}
                    material={materials.lambert1}
                  />
                </group>
                <group
                  name="spotLight4"
                  position={[-7.25, 26.23, 4.397]}
                  rotation={[-0.018, 0, 0]}
                  scale={[1.841, 1.841, 0.668]}
                >
                  <group name="Object_139" rotation={[Math.PI / 2, 0, 0]}>
                    <group name="Object_140" />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

useDracoGLTF.preload("assets/models//store/default_house.glb");
