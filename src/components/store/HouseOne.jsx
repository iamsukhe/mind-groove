import { useRef } from "react";
import { useDracoGLTF } from "../../hooks/useDracoGLTF";

export default function HouseOne({ ...props }) {
  const group = useRef();
  const { nodes, materials } = useDracoGLTF(
    "assets/models/store/cute_isometric_room.glb"
  );
  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
          <group
            name="c6cba57d353a400bb00be05dde2d5593fbx"
            rotation={[Math.PI / 2, 0, 0]}
          >
            <group name="Object_2">
              <group name="RootNode">
                <group name="pCube1" position={[0, 0, 0.079]}>
                  <mesh
                    name="pCube1_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube1_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCube2">
                  <mesh
                    name="pCube2_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube2_rose_0.geometry}
                    material={materials.rose}
                  />
                </group>
                <group name="pCube3">
                  <mesh
                    name="pCube3_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube3_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="pCube3_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube3_lila_0.geometry}
                    material={materials.lila}
                  />
                  <mesh
                    name="pCube3_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube3_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCube17">
                  <mesh
                    name="pCube17_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube17_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="pCylinder1" position={[-1.996, 0, -3.253]}>
                  <mesh
                    name="pCylinder1_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder1_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCylinder4">
                  <mesh
                    name="pCylinder4_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder4_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder4_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder4_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="pCylinder16">
                  <mesh
                    name="pCylinder16_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder16_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCylinder16_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder16_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder16_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder16_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder16_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder16_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pCube24">
                  <mesh
                    name="pCube24_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube24_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCube24_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube24_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCube24_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube24_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group
                  name="pCube25"
                  position={[0, 0, 44.521]}
                  scale={[1, 1, 2.012]}
                >
                  <mesh
                    name="pCube25_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube25_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pSphere8">
                  <mesh
                    name="pSphere8_transparence_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_transparence_0.geometry}
                    material={materials.transparence}
                  />
                  <mesh
                    name="pSphere8_eau_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_eau_0.geometry}
                    material={materials.material}
                  />
                  <mesh
                    name="pSphere8_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pSphere8_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pSphere8_lambert1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere8_lambert1_0.geometry}
                    material={materials.lambert1}
                  />
                </group>
                <group name="pPlane1">
                  <group name="transform304" />
                  <group name="transform305" />
                </group>
                <group name="pCube42">
                  <group name="transform300" />
                </group>
                <group name="book">
                  <mesh
                    name="book_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.book_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="book_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.book_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="booke">
                  <group name="transform302" />
                </group>
                <group name="pCube50">
                  <mesh
                    name="pCube50_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube50_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube51">
                  <mesh
                    name="pCube51_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube51_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCylinder37">
                  <group name="transform301" />
                </group>
                <group name="pCylinder38">
                  <group name="transform307" />
                </group>
                <group name="pCylinder39">
                  <group name="transform303" />
                </group>
                <group
                  name="pSphere18"
                  position={[-5.119, 0.254, 30.027]}
                  rotation={[-0.333, -0.296, -0.15]}
                >
                  <mesh
                    name="pSphere18_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere18_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCube53">
                  <mesh
                    name="pCube53_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube53_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube53_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube53_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube55" position={[0, -0.069, 0]}>
                  <mesh
                    name="pCube55_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube55_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube56" position={[0, -0.127, 0]}>
                  <mesh
                    name="pCube56_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube56_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCylinder42">
                  <group name="transform306" />
                </group>
                <group name="pCube57">
                  <mesh
                    name="pCube57_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube57_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube57_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube57_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCone13">
                  <group name="polySurface200">
                    <mesh
                      name="polySurface200_blanc_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface200_blanc_0.geometry}
                      material={materials.blanc}
                    />
                  </group>
                  <group
                    name="polySurface201"
                    position={[0, -50.499, 0.044]}
                    scale={1.712}
                  >
                    <mesh
                      name="polySurface201_light_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface201_light_0.geometry}
                      material={materials.light}
                    />
                  </group>
                  <group name="polySurface202">
                    <mesh
                      name="polySurface202_blanc_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface202_blanc_0.geometry}
                      material={materials.blanc}
                    />
                  </group>
                  <group name="transform299" />
                </group>
                <group name="pCube58">
                  <mesh
                    name="pCube58_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube58_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="extrudedSurface4">
                  <mesh
                    name="extrudedSurface4_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface4_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube59">
                  <mesh
                    name="pCube59_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube59_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="polySurface152">
                  <mesh
                    name="polySurface152_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface152_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface152_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface152_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group name="Plant_7">
                  <mesh
                    name="Plant_7_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Plant_7_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="Plant_7_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Plant_7_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCube61">
                  <mesh
                    name="pCube61_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube61_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube61_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube61_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pSphere28">
                  <mesh
                    name="pSphere28_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere28_light_0.geometry}
                    material={materials.light}
                  />
                  <mesh
                    name="pSphere28_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere28_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pCube62"
                  position={[-16.366, -5.53, 14.725]}
                  scale={1.459}
                >
                  <mesh
                    name="pCube62_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube62_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCube62_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube62_rose_0.geometry}
                    material={materials.rose}
                  />
                </group>
                <group name="pCube67">
                  <mesh
                    name="pCube67_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube67_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pCube68">
                  <mesh
                    name="pCube68_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube68_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube68_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube68_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pCube69">
                  <mesh
                    name="pCube69_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube69_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube69_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube69_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pCube70">
                  <mesh
                    name="pCube70_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube70_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCube70_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube70_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="polySurface155">
                  <mesh
                    name="polySurface155_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface155_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface155_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface155_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="pCube71">
                  <mesh
                    name="pCube71_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube71_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCube71_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube71_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="polySurface179">
                  <mesh
                    name="polySurface179_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface179_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="polySurface179_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface179_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface179_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface179_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="polySurface182">
                  <mesh
                    name="polySurface182_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface182_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface182_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface182_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="polySurface183">
                  <mesh
                    name="polySurface183_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface183_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface183_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface183_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group name="polySurface184">
                  <mesh
                    name="polySurface184_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface184_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface184_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface184_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="polySurface185">
                  <mesh
                    name="polySurface185_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface185_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface185_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface185_rose_0.geometry}
                    material={materials.rose}
                  />
                </group>
                <group name="polySurface186">
                  <mesh
                    name="polySurface186_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface186_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface186_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface186_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="polySurface186_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface186_jaune_0.geometry}
                    material={materials.jaune}
                  />
                  <mesh
                    name="polySurface186_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface186_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="polySurface187">
                  <mesh
                    name="polySurface187_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface187_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface187_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface187_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="polySurface187_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface187_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="polySurface187_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface187_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pCube79">
                  <mesh
                    name="pCube79_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube79_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCube79_turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube79_turquoise_0.geometry}
                    material={materials.turquoise}
                  />
                  <mesh
                    name="pCube79_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube79_jaune_0.geometry}
                    material={materials.jaune}
                  />
                  <mesh
                    name="pCube79_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube79_rose_0.geometry}
                    material={materials.rose}
                  />
                </group>
                <group name="Mesh1">
                  <mesh
                    name="Mesh1_poisson2_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh1_poisson2_0.geometry}
                    material={materials.poisson2}
                  />
                  <mesh
                    name="Mesh1_transparence_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh1_transparence_0.geometry}
                    material={materials.transparence}
                  />
                  <mesh
                    name="Mesh1_eau_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh1_eau_0.geometry}
                    material={materials.material}
                  />
                  <mesh
                    name="Mesh1_poisson1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh1_poisson1_0.geometry}
                    material={materials.poisson1}
                  />
                </group>
                <group name="pSphere31">
                  <mesh
                    name="pSphere31_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere31_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pCylinder47">
                  <mesh
                    name="pCylinder47_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder47_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pSphere32">
                  <mesh
                    name="pSphere32_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere32_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere33">
                  <mesh
                    name="pSphere33_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere33_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere34">
                  <mesh
                    name="pSphere34_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere34_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere35">
                  <mesh
                    name="pSphere35_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere35_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere36">
                  <mesh
                    name="pSphere36_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere36_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere37">
                  <mesh
                    name="pSphere37_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere37_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere38">
                  <mesh
                    name="pSphere38_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere38_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere39">
                  <mesh
                    name="pSphere39_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere39_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere41">
                  <mesh
                    name="pSphere41_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere41_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere42">
                  <mesh
                    name="pSphere42_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere42_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere43">
                  <mesh
                    name="pSphere43_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere43_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere44">
                  <mesh
                    name="pSphere44_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere44_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere45">
                  <mesh
                    name="pSphere45_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere45_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere46">
                  <mesh
                    name="pSphere46_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere46_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere47">
                  <mesh
                    name="pSphere47_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere47_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pCube89" position={[-0.245, 0.705, 0]}>
                  <mesh
                    name="pCube89_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube89_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube90" position={[0, 0.599, 0.285]}>
                  <mesh
                    name="pCube90_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube90_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="extrudedSurface9">
                  <mesh
                    name="extrudedSurface9_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface9_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pSphere48">
                  <mesh
                    name="pSphere48_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere48_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere49">
                  <mesh
                    name="pSphere49_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere49_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere50">
                  <mesh
                    name="pSphere50_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere50_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere51">
                  <mesh
                    name="pSphere51_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere51_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere52">
                  <mesh
                    name="pSphere52_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere52_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere53">
                  <mesh
                    name="pSphere53_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere53_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere54">
                  <mesh
                    name="pSphere54_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere54_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere55">
                  <mesh
                    name="pSphere55_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere55_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere56">
                  <mesh
                    name="pSphere56_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere56_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere57">
                  <mesh
                    name="pSphere57_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere57_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere58">
                  <mesh
                    name="pSphere58_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere58_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere59">
                  <mesh
                    name="pSphere59_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere59_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere60">
                  <mesh
                    name="pSphere60_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere60_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere61">
                  <mesh
                    name="pSphere61_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere61_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere62">
                  <mesh
                    name="pSphere62_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere62_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere63">
                  <mesh
                    name="pSphere63_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere63_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere64">
                  <mesh
                    name="pSphere64_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere64_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere65">
                  <mesh
                    name="pSphere65_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere65_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere66">
                  <mesh
                    name="pSphere66_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere66_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere67">
                  <mesh
                    name="pSphere67_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere67_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere68">
                  <mesh
                    name="pSphere68_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere68_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere69">
                  <mesh
                    name="pSphere69_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere69_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere70">
                  <mesh
                    name="pSphere70_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere70_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere71">
                  <mesh
                    name="pSphere71_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere71_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere72">
                  <mesh
                    name="pSphere72_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere72_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere73">
                  <mesh
                    name="pSphere73_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere73_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere74">
                  <mesh
                    name="pSphere74_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere74_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="polySurface188">
                  <mesh
                    name="polySurface188_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface188_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="polySurface188_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface188_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface188_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface188_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pSphere75">
                  <mesh
                    name="pSphere75_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere75_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere76">
                  <mesh
                    name="pSphere76_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere76_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere77">
                  <mesh
                    name="pSphere77_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere77_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere78">
                  <mesh
                    name="pSphere78_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere78_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere79">
                  <mesh
                    name="pSphere79_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere79_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere80">
                  <mesh
                    name="pSphere80_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere80_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere81">
                  <mesh
                    name="pSphere81_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere81_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere82">
                  <mesh
                    name="pSphere82_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere82_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere83">
                  <mesh
                    name="pSphere83_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere83_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere84">
                  <mesh
                    name="pSphere84_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere84_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere85">
                  <mesh
                    name="pSphere85_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere85_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere86">
                  <mesh
                    name="pSphere86_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere86_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere87">
                  <mesh
                    name="pSphere87_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere87_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere88">
                  <mesh
                    name="pSphere88_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere88_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere89">
                  <mesh
                    name="pSphere89_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere89_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pCone18">
                  <mesh
                    name="pCone18_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCone18_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere97">
                  <mesh
                    name="pSphere97_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere97_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere98">
                  <mesh
                    name="pSphere98_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere98_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere99">
                  <mesh
                    name="pSphere99_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere99_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere100">
                  <mesh
                    name="pSphere100_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere100_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere101">
                  <mesh
                    name="pSphere101_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere101_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere102">
                  <mesh
                    name="pSphere102_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere102_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere103">
                  <mesh
                    name="pSphere103_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere103_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere104">
                  <mesh
                    name="pSphere104_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere104_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere105">
                  <mesh
                    name="pSphere105_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere105_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere106">
                  <mesh
                    name="pSphere106_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere106_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere107">
                  <mesh
                    name="pSphere107_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere107_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere108">
                  <mesh
                    name="pSphere108_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere108_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere109">
                  <mesh
                    name="pSphere109_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere109_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere110">
                  <mesh
                    name="pSphere110_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere110_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere111">
                  <mesh
                    name="pSphere111_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere111_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere112">
                  <mesh
                    name="pSphere112_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere112_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pSphere113">
                  <mesh
                    name="pSphere113_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere113_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere114">
                  <mesh
                    name="pSphere114_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere114_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere115">
                  <mesh
                    name="pSphere115_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere115_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere116">
                  <mesh
                    name="pSphere116_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere116_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere117">
                  <mesh
                    name="pSphere117_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere117_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere118">
                  <mesh
                    name="pSphere118_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere118_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere119">
                  <mesh
                    name="pSphere119_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere119_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere120">
                  <mesh
                    name="pSphere120_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere120_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere121">
                  <mesh
                    name="pSphere121_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere121_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere122">
                  <mesh
                    name="pSphere122_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere122_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere123">
                  <mesh
                    name="pSphere123_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere123_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere124">
                  <mesh
                    name="pSphere124_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere124_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pSphere125">
                  <mesh
                    name="pSphere125_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere125_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere126">
                  <mesh
                    name="pSphere126_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere126_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pSphere127">
                  <mesh
                    name="pSphere127_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere127_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group
                  name="pCube91"
                  position={[-0.169, -0.682, 1.392]}
                  rotation={[-0.016, -0.006, -0.006]}
                >
                  <mesh
                    name="pCube91_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube91_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCube91_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube91_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="polySurface189">
                  <mesh
                    name="polySurface189_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface189_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="polySurface189_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface189_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface189_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface189_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="polySurface190">
                  <mesh
                    name="polySurface190_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface190_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="polySurface190_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface190_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="Mesh2">
                  <mesh
                    name="Mesh2_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh2_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="noteMesh1">
                  <mesh
                    name="noteMesh1_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.noteMesh1_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Mesh4">
                  <mesh
                    name="Mesh4_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh4_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Mesh5">
                  <mesh
                    name="Mesh5_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh5_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Mesh6">
                  <mesh
                    name="Mesh6_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh6_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Mesh7">
                  <mesh
                    name="Mesh7_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh7_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Mesh8">
                  <mesh
                    name="Mesh8_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh8_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group name="Neck01">
                  <mesh
                    name="Neck01_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Neck01_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="Neck01_turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Neck01_turquoise_0.geometry}
                    material={materials.turquoise}
                  />
                  <mesh
                    name="Neck01_pasted__turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Neck01_pasted__turquoise_0.geometry}
                    material={materials.pasted__turquoise}
                  />
                </group>
                <group name="pCube93">
                  <mesh
                    name="pCube93_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube93_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCube101">
                  <mesh
                    name="pCube101_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube101_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube102">
                  <group name="transform329" />
                </group>
                <group name="pCube103">
                  <group name="transform328" />
                </group>
                <group name="pCylinder51">
                  <mesh
                    name="pCylinder51_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder51_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCylinder51_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder51_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder51_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder51_vert_0.geometry}
                    material={materials.vert}
                  />
                </group>
                <group name="pCube104">
                  <mesh
                    name="pCube104_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube104_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pCube105">
                  <mesh
                    name="pCube105_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube105_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCylinder52">
                  <mesh
                    name="pCylinder52_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder52_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCylinder52_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder52_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCylinder53">
                  <mesh
                    name="pCylinder53_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder53_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCylinder53_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder53_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCylinder54">
                  <mesh
                    name="pCylinder54_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder54_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder54_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder54_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pCylinder54_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder54_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group
                  name="pCylinder55"
                  position={[-21.832, 46.82, 44.788]}
                  scale={0.441}
                >
                  <mesh
                    name="pCylinder55_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder55_lila_0.geometry}
                    material={materials.lila}
                  />
                  <mesh
                    name="pCylinder55_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder55_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder55_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder55_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pCylinder55_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder55_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group name="pPlane2">
                  <mesh
                    name="pPlane2_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane2_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="pPlane3">
                  <mesh
                    name="pPlane3_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane3_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="pPlane4">
                  <mesh
                    name="pPlane4_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane4_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group
                  name="pPlane5"
                  position={[0, 97.903, 0]}
                  scale={[101.228, 0.866, 101.228]}
                >
                  <group name="transform233" />
                </group>
                <group
                  name="pPlane6"
                  position={[-0.014, 47.269, 50.721]}
                  rotation={[Math.PI / 2, 0, 0]}
                  scale={[101.228, 0.866, 101.228]}
                >
                  <group name="transform234" />
                </group>
                <group
                  name="pPlane7"
                  position={[50.559, 47.269, 0.034]}
                  rotation={[Math.PI / 2, 0, -Math.PI / 2]}
                  scale={[101.228, 0.866, 101.228]}
                >
                  <group name="transform232" />
                </group>
                <group name="pPlane8" position={[-0.899, 0.538, -0.578]}>
                  <mesh
                    name="pPlane8_plafond_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane8_plafond_0.geometry}
                    material={materials.plafond}
                  />
                </group>
                <group name="Plant_11">
                  <mesh
                    name="Plant_11_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["Plant_11_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                  <mesh
                    name="Plant_11_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Plant_11_brun_0.geometry}
                    material={materials.brun}
                  />
                </group>
                <group name="pCylinder64" position={[0, 0.234, 0]}>
                  <mesh
                    name="pCylinder64_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder64_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder64_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder64_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                </group>
                <group name="pCylinder65" position={[0, 0.323, -0.327]}>
                  <mesh
                    name="pCylinder65_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder65_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pCylinder65_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder65_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder65_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder65_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder65_vert_pale_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder65_vert_pale_0.geometry}
                    material={materials.vert_pale}
                  />
                </group>
                <group name="pCube119">
                  <mesh
                    name="pCube119_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube119_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="commode">
                  <mesh
                    name="commode_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.commode_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="commode_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.commode_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="polySurface191">
                  <mesh
                    name="polySurface191_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface191_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface191_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface191_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="polySurface191_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface191_jaune_0.geometry}
                    material={materials.jaune}
                  />
                  <mesh
                    name="polySurface191_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface191_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pSphere128">
                  <mesh
                    name="pSphere128_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere128_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pSphere128_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere128_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pSphere128_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere128_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pSphere128_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pSphere128_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group
                  name="BedMesh"
                  position={[-36.067, 48.265, -88.184]}
                  scale={25.544}
                >
                  <group name="polySurface193">
                    <mesh
                      name="polySurface193_blanc_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface193_blanc_0.geometry}
                      material={materials.blanc}
                    />
                  </group>
                  <group name="polySurface194">
                    <mesh
                      name="polySurface194_beige_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface194_beige_0.geometry}
                      material={materials.beige}
                    />
                  </group>
                  <group name="polySurface195">
                    <mesh
                      name="polySurface195_beige_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface195_beige_0.geometry}
                      material={materials.beige}
                    />
                  </group>
                  <group name="polySurface196">
                    <mesh
                      name="polySurface196_beige_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface196_beige_0.geometry}
                      material={materials.beige}
                    />
                  </group>
                  <group
                    name="polySurface197"
                    position={[0.006, -0.141, 0.094]}
                    rotation={[-0.038, 0.018, 0.071]}
                  >
                    <mesh
                      name="polySurface197_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface197_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group
                    name="polySurface198"
                    position={[-0.013, 0.007, 0.086]}
                  >
                    <mesh
                      name="polySurface198_jaune_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface198_jaune_0.geometry}
                      material={materials.jaune}
                    />
                  </group>
                  <group name="polySurface199" position={[0.038, 0.026, 0.072]}>
                    <mesh
                      name="polySurface199_bleu_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface199_bleu_0.geometry}
                      material={materials.bleu}
                    />
                  </group>
                  <group
                    name="polySurface218"
                    position={[-0.147, 0.756, 2.691]}
                    rotation={[0.595, 0.203, 1.298]}
                    scale={0.773}
                  >
                    <mesh
                      name="polySurface218_jaune_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface218_jaune_0.geometry}
                      material={materials.jaune}
                    />
                  </group>
                </group>
                <group name="pCube125">
                  <mesh
                    name="pCube125_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube125_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube126">
                  <mesh
                    name="pCube126_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube126_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube138">
                  <mesh
                    name="pCube138_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube138_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="polySurface192">
                  <mesh
                    name="polySurface192_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface192_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface192_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface192_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="polySurface192_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface192_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group name="pCube139">
                  <mesh
                    name="pCube139_turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube139_turquoise_0.geometry}
                    material={materials.turquoise}
                  />
                </group>
                <group name="pCube140">
                  <mesh
                    name="pCube140_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube140_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group name="pPlane10">
                  <mesh
                    name="pPlane10_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane10_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="pCylinder66">
                  <mesh
                    name="pCylinder66_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder66_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pSphere129">
                  <mesh
                    name="pSphere129_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere129_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere130">
                  <mesh
                    name="pSphere130_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere130_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere131">
                  <mesh
                    name="pSphere131_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere131_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere132">
                  <mesh
                    name="pSphere132_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere132_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere133">
                  <mesh
                    name="pSphere133_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere133_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere134">
                  <mesh
                    name="pSphere134_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere134_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pSphere135">
                  <mesh
                    name="pSphere135_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere135_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pCylinder67">
                  <mesh
                    name="pCylinder67_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder67_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pCube141">
                  <mesh
                    name="pCube141_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube141_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pCube142">
                  <mesh
                    name="pCube142_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube142_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="pCube143">
                  <mesh
                    name="pCube143_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube143_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="pCube152">
                  <mesh
                    name="pCube152_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube152_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group name="pCylinder70" position={[0.56, -0.343, 1.253]}>
                  <mesh
                    name="pCylinder70_turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder70_turquoise_0.geometry}
                    material={materials.turquoise}
                  />
                </group>
                <group name="pCube155" position={[-1.021, 0, 5.251]}>
                  <group name="transform365" />
                </group>
                <group name="pSphere136" position={[0, 0.218, 0]}>
                  <mesh
                    name="pSphere136_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere136_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pPlane11" position={[-0.763, -0.37, 0]}>
                  <mesh
                    name="pPlane11_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane11_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group
                  name="pCylinder71"
                  position={[-37.919, 3.426, 2.682]}
                  scale={[3.19, 3.399, 3.19]}
                >
                  <mesh
                    name="pCylinder71_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder71_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group
                  name="pSphere137"
                  position={[-35.883, 35.548, -2.68]}
                  scale={1.181}
                >
                  <mesh
                    name="pSphere137_light_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere137_light_0.geometry}
                    material={materials.light}
                  />
                </group>
                <group name="pCylinder72">
                  <group name="transform308" />
                </group>
                <group
                  name="pCylinder73"
                  position={[-4.367, -1.029, 2.388]}
                  rotation={[0, 0.18, 0]}
                  scale={1.083}
                >
                  <group name="transform309" />
                </group>
                <group name="pPlatonic1" position={[-38.93, 4.118, 2.306]}>
                  <mesh
                    name="pPlatonic1_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic1_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic2"
                  position={[-37.37, 5.214, 3.754]}
                  scale={1.071}
                >
                  <mesh
                    name="pPlatonic2_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic2_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic3"
                  position={[-39.376, 5.596, 2.977]}
                  rotation={[0.168, 0.284, 0.89]}
                  scale={1.298}
                >
                  <mesh
                    name="pPlatonic3_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic3_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group name="pPlatonic4" position={[-36.391, 6.117, 1.989]}>
                  <mesh
                    name="pPlatonic4_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic4_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic5"
                  position={[-37.757, 6.906, 1.641]}
                  rotation={[0, 0, 0.418]}
                >
                  <mesh
                    name="pPlatonic5_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic5_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic6"
                  position={[-33.203, 3.306, 5.277]}
                  rotation={[0, 0, -0.303]}
                  scale={0.847}
                >
                  <mesh
                    name="pPlatonic6_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic6_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic7"
                  position={[-32.746, 3.364, -0.207]}
                  rotation={[0, 0, 0.096]}
                  scale={1.058}
                >
                  <mesh
                    name="pPlatonic7_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic7_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic8"
                  position={[-37.065, 3.375, -1.04]}
                  rotation={[0, 0, -0.346]}
                  scale={1.25}
                >
                  <mesh
                    name="pPlatonic8_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic8_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pCube156"
                  position={[2.774, 0, 21.245]}
                  rotation={[0, -0.576, 0]}
                >
                  <group name="transform364" />
                </group>
                <group
                  name="pCylinder74"
                  position={[21.677, 22.573, 24.027]}
                  scale={[0.695, 0.634, 0.695]}
                >
                  <group name="transform311" />
                </group>
                <group
                  name="pSphere138"
                  position={[21.677, 22.77, 24.024]}
                  scale={0.904}
                >
                  <group name="transform310" />
                </group>
                <group name="pSphere139">
                  <group name="transform312" />
                </group>
                <group name="pSphere140" position={[-1.996, 0, -3.253]}>
                  <mesh
                    name="pSphere140_eau_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_eau_0.geometry}
                    material={materials.material}
                  />
                  <mesh
                    name="pSphere140_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pSphere140_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pSphere140_pasted__rose1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_pasted__rose1_0.geometry}
                    material={materials.pasted__rose1}
                  />
                  <mesh
                    name="pSphere140_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="pSphere140_brun_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_brun_0.geometry}
                    material={materials.brun}
                  />
                  <mesh
                    name="pSphere140_lambert1_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_lambert1_0.geometry}
                    material={materials.lambert1}
                  />
                  <mesh
                    name="pSphere140_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="pSphere140_pasted__rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pSphere140_pasted__rose_0.geometry}
                    material={materials.pasted__rose}
                  />
                </group>
                <group
                  name="pCylinder75"
                  position={[0.272, 26.123, 2.34]}
                  rotation={[-0.365, -0.017, 0.069]}
                  scale={[0.762, 0.039, 0.762]}
                >
                  <group name="transform317" />
                </group>
                <group
                  name="extrudedSurface10"
                  position={[-2.184, 22.245, 0.298]}
                  rotation={[-0.422, 0, -Math.PI / 2]}
                >
                  <group name="transform318" />
                </group>
                <group
                  name="extrudedSurface11"
                  position={[-3.135, 21.038, -0.568]}
                  rotation={[0, 0, -Math.PI / 2]}
                  scale={1.311}
                >
                  <group name="transform319" />
                </group>
                <group
                  name="extrudedSurface12"
                  position={[-1.068, 23.359, 3.416]}
                  rotation={[0, 0.474, -Math.PI / 2]}
                >
                  <group name="transform320" />
                </group>
                <group
                  name="pCylinder76"
                  position={[0, 25.329, 0]}
                  scale={[1.692, 1.671, 1.692]}
                >
                  <group name="transform324" />
                </group>
                <group
                  name="extrudedSurface13"
                  position={[1.074, 21.714, 4.402]}
                  rotation={[2.621, 0.467, 1.879]}
                  scale={1.311}
                >
                  <group name="transform321" />
                </group>
                <group
                  name="extrudedSurface14"
                  position={[-5.123, 26.497, -2.161]}
                  rotation={[-1.393, 0.514, -3.078]}
                >
                  <group name="transform313" />
                </group>
                <group
                  name="extrudedSurface15"
                  position={[4.935, 32.251, 0.766]}
                  rotation={[-0.796, -0.637, 0.952]}
                  scale={1.311}
                >
                  <group name="transform314" />
                </group>
                <group
                  name="extrudedSurface16"
                  position={[-1.738, 23.05, -3.142]}
                  rotation={[2.434, -1.463, 0.725]}
                >
                  <group name="transform315" />
                </group>
                <group
                  name="pCylinder77"
                  position={[-0.592, 28.404, 1.389]}
                  rotation={[-2.153, 0.098, -0.474]}
                  scale={[0.768, 0.056, 0.768]}
                >
                  <group name="transform322" />
                </group>
                <group
                  name="pCylinder78"
                  position={[-0.973, 27.657, 0.423]}
                  rotation={[-1.847, 0.325, -1.341]}
                  scale={[0.666, 0.049, 0.666]}
                >
                  <group name="transform323" />
                </group>
                <group
                  name="pCylinder79"
                  position={[-0.645, 28.642, -1.269]}
                  rotation={[2.956, 1.029, -0.745]}
                  scale={[0.671, 0.057, 0.671]}
                >
                  <group name="transform327" />
                </group>
                <group
                  name="pCylinder80"
                  position={[0.127, 27.714, -1.969]}
                  rotation={[1.805, 0.782, -0.045]}
                  scale={[0.783, 0.067, 0.783]}
                >
                  <group name="transform325" />
                </group>
                <group
                  name="pCylinder81"
                  position={[0.306, 28.643, 0.124]}
                  rotation={[1.681, 1.061, 1.152]}
                  scale={[0.783, 0.067, 0.783]}
                >
                  <group name="transform326" />
                </group>
                <group
                  name="pCylinder82"
                  position={[1.593, 28.163, 0.348]}
                  rotation={[2.116, 0.72, 1.37]}
                  scale={[0.783, 0.067, 0.783]}
                >
                  <group name="transform316" />
                </group>
                <group
                  name="pCylinder83"
                  position={[-48.033, 33.074, -27.834]}
                  scale={1.419}
                >
                  <mesh
                    name="pCylinder83_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder83_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pCylinder83_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder83_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder83_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder83_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="pCylinder83_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder83_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCylinder84"
                  position={[-18.034, 46.82, 33.466]}
                  rotation={[0, 0.611, 0]}
                  scale={0.441}
                >
                  <mesh
                    name="pCylinder84_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder84_jaune_0.geometry}
                    material={materials.jaune}
                  />
                  <mesh
                    name="pCylinder84_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder84_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder84_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder84_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pCylinder84_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder84_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group
                  name="pCylinder85"
                  position={[-35.388, 52.567, 52.769]}
                  rotation={[0, -0.759, 0]}
                  scale={0.352}
                >
                  <mesh
                    name="pCylinder85_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder85_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="pCylinder85_brun_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder85_brun_fonc��_0"].geometry}
                    material={materials.brun_fonc}
                  />
                  <mesh
                    name="pCylinder85_vert_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder85_vert_0.geometry}
                    material={materials.vert}
                  />
                  <mesh
                    name="pCylinder85_vert_fonc��_0"
                    castShadow
                    receiveShadow
                    geometry={nodes["pCylinder85_vert_fonc��_0"].geometry}
                    material={materials.vert_fonc}
                  />
                </group>
                <group
                  name="pCube157"
                  position={[40.447, 60.746, -44.59]}
                  scale={[0.129, 4.5, 0.059]}
                >
                  <mesh
                    name="pCube157_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube157_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group
                  name="pCube158"
                  position={[40.761, 60.558, -44.59]}
                  rotation={[0, 0, -0.64]}
                  scale={[0.089, 3.88, 0.059]}
                >
                  <mesh
                    name="pCube158_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube158_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pCube159">
                  <mesh
                    name="pCube159_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube159_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group
                  name="pCylinder86"
                  position={[37.633, 55.949, -34.048]}
                  scale={[0.07, 0.07, 0.235]}
                >
                  <mesh
                    name="pCylinder86_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder86_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group name="pCube160">
                  <mesh
                    name="pCube160_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube160_noir_0.geometry}
                    material={materials.noir}
                  />
                  <mesh
                    name="pCube160_musique_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube160_musique_0.geometry}
                    material={materials.musique}
                  />
                </group>
                <group
                  name="Mesh9"
                  position={[-8.008, -4.81, -52.759]}
                  scale={20.022}
                >
                  <group name="transform331" />
                </group>
                <group
                  name="pCube161"
                  position={[-9.382, 8.604, -18.668]}
                  rotation={[0, 0.872, 0.182]}
                  scale={[1.033, 12.35, 0.785]}
                >
                  <group name="polySurface203">
                    <group name="transform337" />
                  </group>
                  <group name="polySurface204">
                    <group name="transform333" />
                  </group>
                  <group name="polySurface205">
                    <group name="transform335" />
                  </group>
                  <group name="transform330" />
                  <group name="polySurface206" position={[0, 0, -9.814]}>
                    <group name="transform334" />
                  </group>
                </group>
                <group
                  name="pCube162"
                  position={[-14.626, 8.567, -23.704]}
                  rotation={[-0.005, 0.827, 0.185]}
                  scale={[1.033, 12.35, 0.785]}
                >
                  <group name="transform336" />
                </group>
                <group
                  name="Mesh10"
                  position={[-52.019, -3.277, -25.1]}
                  rotation={[1.858, 1.554, -1.841]}
                  scale={20.022}
                >
                  <group name="transform332" />
                </group>
                <group name="Mesh11">
                  <group name="transform338" />
                </group>
                <group name="Mesh12">
                  <mesh
                    name="Mesh12_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.Mesh12_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCube163"
                  position={[-12.142, 24.298, -20.665]}
                  rotation={[-0.248, -0.729, -0.167]}
                  scale={[11.823, 2.959, 0.646]}
                >
                  <mesh
                    name="pCube163_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube163_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCube164"
                  position={[11.755, 24.08, -30.467]}
                  scale={[35.74, 6.568, 4.514]}
                >
                  <mesh
                    name="pCube164_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube164_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCube165"
                  position={[11.755, 15.4, -27.961]}
                  scale={[35.74, 6.568, 4.514]}
                >
                  <mesh
                    name="pCube165_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube165_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCube166"
                  position={[11.755, 7.038, -30.819]}
                  scale={[35.74, 6.568, 4.514]}
                >
                  <mesh
                    name="pCube166_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube166_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="pCube167"
                  position={[-29.388, 24.098, -16.072]}
                  rotation={[0, 0.082, 0]}
                  scale={[4.515, 2.518, 15.324]}
                >
                  <mesh
                    name="pCube167_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube167_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group
                  name="pCube168"
                  position={[-29.05, 22.944, -29.743]}
                  rotation={[0, -0.148, 0]}
                  scale={[5.5, 0.141, 5.498]}
                >
                  <mesh
                    name="pCube168_turquoise_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube168_turquoise_0.geometry}
                    material={materials.turquoise}
                  />
                </group>
                <group
                  name="extrudedSurface17"
                  position={[7.658, 6.754, -14.672]}
                  rotation={[-0.023, -0.001, 1.597]}
                  scale={[1, 2.95, 1.412]}
                >
                  <mesh
                    name="extrudedSurface17_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface17_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group
                  name="extrudedSurface18"
                  position={[-6.244, 4.95, -45.499]}
                  rotation={[-3.106, -0.036, -1.592]}
                  scale={[1.187, 2.705, 1.412]}
                >
                  <mesh
                    name="extrudedSurface18_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface18_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group
                  name="extrudedSurface19"
                  position={[-4.493, -10.166, -51.378]}
                  rotation={[-3.106, -0.04, -1.592]}
                  scale={[2.65, 4.24, 1.867]}
                >
                  <mesh
                    name="extrudedSurface19_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface19_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group
                  name="extrudedSurface20"
                  position={[-16.695, 6.135, -24.001]}
                  rotation={[3.014, -1.383, -1.683]}
                  scale={[1.141, 2.571, 1.217]}
                >
                  <mesh
                    name="extrudedSurface20_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface20_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group
                  name="extrudedSurface22"
                  position={[6.957, 3.275, -44.279]}
                  rotation={[-3.105, 0.03, -1.592]}
                  scale={[1.371, 3.124, 1.28]}
                >
                  <mesh
                    name="extrudedSurface22_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface22_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group
                  name="extrudedSurface23"
                  position={[22.244, -5.436, -50.361]}
                  rotation={[-3.093, 0.317, -1.604]}
                  scale={[2.257, 2.655, 1.556]}
                >
                  <mesh
                    name="extrudedSurface23_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface23_rose_0.geometry}
                    material={materials.rose}
                  />
                </group>
                <group
                  name="pCylinder87"
                  position={[-0.084, 10.685, -8.326]}
                  scale={[1.295, 4.424, 1.123]}
                >
                  <group name="transform346" />
                </group>
                <group
                  name="pCylinder88"
                  position={[0.392, 17.98, -8.408]}
                  rotation={[0, 0, -1.233]}
                  scale={[2.126, 3.145, 2.126]}
                >
                  <group name="transform345" />
                </group>
                <group
                  name="anim"
                  position={[0, 6.118, -8.327]}
                  scale={[8.198, 2.765, 7.676]}
                >
                  <group name="transform343" />
                </group>
                <group name="pCube171" position={[4.396, 7.483, -10.166]}>
                  <group name="transform342" />
                </group>
                <group name="pCube172" position={[4.396, 7.483, -8.852]}>
                  <group name="transform341" />
                </group>
                <group
                  name="pCube173"
                  position={[4.45, 7.483, -7.035]}
                  scale={[0.518, 1, 0.518]}
                >
                  <group name="transform340" />
                </group>
                <group
                  name="pCube174"
                  position={[4.447, 7.483, -6.218]}
                  scale={[0.518, 1, 0.518]}
                >
                  <group name="transform339" />
                </group>
                <group
                  name="pCylinder90"
                  position={[3.678, 19.201, -8.408]}
                  rotation={[0, 0, 1.886]}
                  scale={[0.814, 1.061, 0.814]}
                >
                  <group name="transform344" />
                </group>
                <group
                  name="pCylinder91"
                  position={[71.711, -14.79, -2.742]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={2.325}
                >
                  <group name="transform347" />
                </group>
                <group
                  name="Part_009_L3"
                  position={[91.344, 27.246, 8.141]}
                  rotation={[0, 0, -Math.PI / 10]}
                >
                  <group
                    name="transform348"
                    position={[-91.344, -27.246, -8.141]}
                  />
                </group>
                <group
                  name="Part_009_L4"
                  position={[-27.089, 51.908, 57.738]}
                  rotation={[-Math.PI, 1.01, -Math.PI]}
                  scale={0.24}
                >
                  <group name="polySurface207">
                    <group name="transform351" />
                  </group>
                  <group name="polySurface208">
                    <group name="transform352" />
                  </group>
                  <group name="polySurface209">
                    <group name="transform350" />
                  </group>
                  <group name="polySurface210">
                    <group name="transform353" />
                  </group>
                  <group name="polySurface211">
                    <group name="transform360" />
                  </group>
                  <group name="polySurface212">
                    <group name="transform359" />
                  </group>
                  <group name="polySurface213">
                    <group name="transform354" />
                  </group>
                  <group name="polySurface214">
                    <group name="transform357" />
                  </group>
                  <group name="polySurface215">
                    <group name="transform358" />
                  </group>
                  <group name="polySurface216">
                    <group name="transform356" />
                  </group>
                  <group name="polySurface217">
                    <group name="transform355" />
                  </group>
                  <group name="transform349" />
                </group>
                <group
                  name="polySurface208_1"
                  position={[19.86, 13.369, -11.121]}
                  rotation={[0.137, 0.01, 0.264]}
                  scale={1.106}
                >
                  <group name="transform361" />
                </group>
                <group name="polySurface215_1" position={[0.438, 0, 0.083]}>
                  <group name="transform363" />
                </group>
                <group
                  name="polySurface211_1"
                  position={[11.03, 2.956, -8.843]}
                  rotation={[0.075, 0.017, 0.114]}
                  scale={1.099}
                >
                  <group name="transform362" />
                </group>
                <group
                  name="pCube175"
                  position={[-35.971, 53.021, 16.829]}
                  scale={[21.324, 6.568, 11.579]}
                >
                  <mesh
                    name="pCube175_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube175_beige_0.geometry}
                    material={materials.beige}
                  />
                </group>
                <group
                  name="polySurface219"
                  position={[-2.067, 21.512, 32.171]}
                  rotation={[-Math.PI, 1.482, -Math.PI]}
                >
                  <mesh
                    name="polySurface219_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface219_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface219_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface219_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="polySurface219_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface219_jaune_0.geometry}
                    material={materials.jaune}
                  />
                  <mesh
                    name="polySurface219_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface219_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group
                  name="polySurface220"
                  position={[-6.772, 18.886, 21.155]}
                  rotation={[-Math.PI, 1.204, -Math.PI]}
                  scale={[0.899, 1.152, 0.899]}
                >
                  <mesh
                    name="polySurface220_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface220_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface220_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface220_bleu_0.geometry}
                    material={materials.bleu}
                  />
                  <mesh
                    name="polySurface220_lila_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface220_lila_0.geometry}
                    material={materials.lila}
                  />
                </group>
                <group
                  name="polySurface221"
                  position={[9.23, -12.611, -9.623]}
                  scale={1.248}
                >
                  <group name="polySurface258">
                    <mesh
                      name="polySurface258_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface258_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group name="polySurface259">
                    <mesh
                      name="polySurface259_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface259_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group name="polySurface260">
                    <mesh
                      name="polySurface260_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface260_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group name="polySurface261">
                    <mesh
                      name="polySurface261_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface261_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group name="polySurface262">
                    <mesh
                      name="polySurface262_turquoise_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface262_turquoise_0.geometry}
                      material={materials.turquoise}
                    />
                  </group>
                  <group name="polySurface263">
                    <mesh
                      name="polySurface263_turquoise_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface263_turquoise_0.geometry}
                      material={materials.turquoise}
                    />
                    <mesh
                      name="polySurface263_pasted__turquoise_0"
                      castShadow
                      receiveShadow
                      geometry={
                        nodes.polySurface263_pasted__turquoise_0.geometry
                      }
                      material={materials.pasted__turquoise}
                    />
                    <mesh
                      name="polySurface263_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface263_rose_0.geometry}
                      material={materials.rose}
                    />
                  </group>
                  <group name="polySurface264">
                    <mesh
                      name="polySurface264_turquoise_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface264_turquoise_0.geometry}
                      material={materials.turquoise}
                    />
                  </group>
                  <group name="polySurface265">
                    <mesh
                      name="polySurface265_rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface265_rose_0.geometry}
                      material={materials.rose}
                    />
                    <mesh
                      name="polySurface265_pasted__rose_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.polySurface265_pasted__rose_0.geometry}
                      material={materials.pasted__rose}
                    />
                  </group>
                  <group name="transform377" />
                </group>
                <group
                  name="pCube176"
                  position={[-2.41, -48.978, -33.985]}
                  rotation={[0, 0.457, 0]}
                >
                  <mesh
                    name="pCube176_bleu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCube176_bleu_0.geometry}
                    material={materials.bleu}
                  />
                </group>
                <group
                  name="pPlatonic9"
                  position={[-35.839, 23.855, 5.619]}
                  rotation={[0, 0, -0.346]}
                  scale={1.25}
                >
                  <mesh
                    name="pPlatonic9_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic9_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlatonic10"
                  position={[-32.442, 23.524, 3.04]}
                  rotation={[0, 0, -0.346]}
                  scale={0.831}
                >
                  <mesh
                    name="pPlatonic10_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlatonic10_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="pPlane12"
                  position={[-8.155, 7.061, 8.961]}
                  rotation={[-0.262, -0.104, -0.166]}
                >
                  <mesh
                    name="pPlane12_jaune_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pPlane12_jaune_0.geometry}
                    material={materials.jaune}
                  />
                </group>
                <group name="pCube177" position={[30.027, 22.131, 25.13]}>
                  <group name="transform386" />
                </group>
                <group
                  name="pCylinder92"
                  position={[30.041, 22.763, 25.152]}
                  scale={[0.214, 0.14, 0.214]}
                >
                  <group name="transform388" />
                </group>
                <group
                  name="pCube178"
                  position={[28.858, 23.517, 27.447]}
                  scale={[5.2, 0.144, 1]}
                >
                  <group name="transform383" />
                </group>
                <group
                  name="polySurface222"
                  position={[15.631, -12.611, 20.067]}
                  scale={1.248}
                >
                  <group name="polySurface230">
                    <group name="transform367" />
                  </group>
                  <group name="polySurface231">
                    <group name="transform368" />
                  </group>
                  <group name="transform366" />
                </group>
                <group
                  name="polySurface231_1"
                  position={[-23.381, -3.331, -19.841]}
                >
                  <mesh
                    name="polySurface231_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface231_blanc_0.geometry}
                    material={materials.blanc}
                  />
                  <mesh
                    name="polySurface231_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface231_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="polySurface231_rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface231_rose_0.geometry}
                    material={materials.rose}
                  />
                  <mesh
                    name="polySurface231_pasted__rose_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface231_pasted__rose_0.geometry}
                    material={materials.pasted__rose}
                  />
                </group>
                <group name="locator1" />
                <group
                  name="locAlign_pCube182"
                  position={[-36.203, 60.591, 38.226]}
                  rotation={[1.404, 0.304, 1.094]}
                  scale={0.545}
                >
                  <group name="pCube182" rotation={[0, Math.PI / 10, 0]}>
                    <mesh
                      name="pCube182_blanc_0"
                      castShadow
                      receiveShadow
                      geometry={nodes.pCube182_blanc_0.geometry}
                      material={materials.blanc}
                    />
                  </group>
                </group>
                <group
                  name="Mesh13"
                  position={[59.893, 1.11, 18.918]}
                  rotation={[-1.251, -0.655, -0.752]}
                  scale={0.248}
                >
                  <group name="transform381" />
                </group>
                <group name="extrudedSurface24" position={[40.016, 0, 0]}>
                  <group name="transform382" />
                </group>
                <group
                  name="extrudedSurface25"
                  position={[-45.703, 28.006, -54.968]}
                  rotation={[0, -0.301, 0]}
                >
                  <mesh
                    name="extrudedSurface25_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.extrudedSurface25_noir_0.geometry}
                    material={materials.noir}
                  />
                </group>
                <group
                  name="polySurface269"
                  position={[-1.655, 36.155, -39.841]}
                >
                  <mesh
                    name="polySurface269_feu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface269_feu_0.geometry}
                    material={materials.material_24}
                  />
                </group>
                <group
                  name="polySurface270"
                  position={[-41.298, 80.52, 27.583]}
                >
                  <mesh
                    name="polySurface270_feu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface270_feu_0.geometry}
                    material={materials.material_24}
                  />
                </group>
                <group
                  name="pCylinder93"
                  position={[30.165, 23.523, 27.452]}
                  rotation={[0, 0, Math.PI / 2]}
                  scale={[0.116, 2.113, 0.087]}
                >
                  <group name="transform384" />
                </group>
                <group
                  name="pCylinder94"
                  position={[14.899, 65.448, 41.732]}
                  rotation={[1.584, 1.264, 2.925]}
                >
                  <group name="transform385" />
                </group>
                <group name="pCube183">
                  <group name="transform387" />
                </group>
                <group name="pCylinder95" position={[-1.703, -0.04, -0.965]}>
                  <mesh
                    name="pCylinder95_noir_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder95_noir_0.geometry}
                    material={materials.noir}
                  />
                  <mesh
                    name="pCylinder95_beige_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder95_beige_0.geometry}
                    material={materials.beige}
                  />
                  <mesh
                    name="pCylinder95_blanc_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.pCylinder95_blanc_0.geometry}
                    material={materials.blanc}
                  />
                </group>
                <group
                  name="polySurface271"
                  position={[-0.155, 36.164, -38.255]}
                >
                  <mesh
                    name="polySurface271_feu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface271_feu_0.geometry}
                    material={materials.material_24}
                  />
                </group>
                <group
                  name="polySurface272"
                  position={[-0.659, 35.216, -41.605]}
                >
                  <mesh
                    name="polySurface272_feu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface272_feu_0.geometry}
                    material={materials.material_24}
                  />
                </group>
                <group
                  name="polySurface273"
                  position={[-40.672, 82.036, 25.645]}
                >
                  <mesh
                    name="polySurface273_feu_0"
                    castShadow
                    receiveShadow
                    geometry={nodes.polySurface273_feu_0.geometry}
                    material={materials.material_24}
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

useDracoGLTF.preload("assets/models/store/cute_isometric_room.glb");
