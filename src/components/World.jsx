import * as THREE from "three";
import { useEffect, useRef } from "react";
import { useDracoGLTF } from "../hooks/useDracoGLTF";

export default function World({
  onBoundsGenerated,
  onCubeClick = null,
  ...props
}) {
  const { _scene, nodes, materials } = useDracoGLTF(
    "/assets/models/world-compressed.glb"
  );

  const groupRef = useRef();

  useEffect(() => {
    if (!groupRef.current) return;
    const boundingBoxes = [];
    groupRef.current.updateWorldMatrix(true, true);
    groupRef.current.traverse((child) => {
      if (child.isMesh) {
        child.geometry.computeBoundingBox();
        const box = new THREE.Box3().setFromObject(child);

        if (child.name.includes("Cube") || child.name.includes("Plane")) {
          boundingBoxes.push(box);
        }
      }
    });

    if (onBoundsGenerated) {
      onBoundsGenerated(boundingBoxes);
    }
  }, [onBoundsGenerated]);

  return (
    <group ref={groupRef} {...props} dispose={null}>
      <group position={[22.291, 1.931, 18.456]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube016.geometry}
          material={materials.multi}
          name="Cube016"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube016_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[-19.401, 1.875, -21.417]}
        rotation={[Math.PI, 0, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube040.geometry}
          material={materials.multi}
          name="Cube040"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube040_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[-9.485, 1.931, -11.331]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube042.geometry}
          material={materials.multi}
          name="Cube042"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("store");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube042_1.geometry}
          material={materials["biannco.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube042_2.geometry}
          material={materials["arieggiacoso.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube042_3.geometry}
          material={materials["soso.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube042_4.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[8.284, 2.052, 20.241]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube045.geometry}
          material={materials.multi}
          name="Cube045"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("iceCreamRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube045_1.geometry}
          material={materials["trasp.002"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube045_2.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[9.658, 1.931, 6.905]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube001_1.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube001_2.geometry}
          material={materials["vetri non trasp"]}
        />
      </group>
      <group position={[-14.984, 2.094, 9.416]} rotation={[0, 3.132, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube026.geometry}
          material={materials.multi}
          name="Cube026"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("gameRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube026_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[39.282, 1.875, -21.098]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube066.geometry}
          material={materials.multi}
          name="Cube066"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube066_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[39.282, 1.875, -5.339]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube068.geometry}
          material={materials.multi}
          name="Cube068"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube068_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group position={[39.282, 1.875, 9.426]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube069.geometry}
          material={materials.multi}
          name="Cube069"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube069_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[14.681, 2.094, -42.433]}
        rotation={[Math.PI, 0, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube075.geometry}
          material={materials.multi}
          name="Cube075"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("schoolRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube075_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[-9.243, 1.931, -36.891]}
        rotation={[-Math.PI, 0, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube076.geometry}
          material={materials.multi}
          name="Cube076"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("homeRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube076_1.geometry}
          material={materials["vetri non trasp"]}
        />
      </group>
      <group
        position={[-10.65, 1.875, -48.451]}
        rotation={[Math.PI, 0, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube078.geometry}
          material={materials.multi}
          name="Cube078"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube078_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[-43.644, 2.052, 6.901]}
        rotation={[Math.PI, 0, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube119.geometry}
          material={materials.multi}
          name="Cube119"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("garbageRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube119_1.geometry}
          material={materials["trasp.002"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube119_2.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.città.geometry}
        material={materials.multi}
        position={[-2.322, 1.2, -0.583]}
        scale={0.851}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane.geometry}
        material={materials.multi}
        position={[1.084, 1.645, -0.583]}
        name="Plane"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane030.geometry}
        material={materials.multi}
        position={[1.464, 1.636, -0.582]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane034.geometry}
        material={materials.multi}
        position={[1.464, 1.637, 8.629]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane037.geometry}
        material={materials.multi}
        position={[-25.563, 1.824, 8.544]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane038.geometry}
        material={materials.multi}
        position={[-25.563, 1.828, -6.913]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_medie.geometry}
        material={materials.multicolor}
        position={[-19.845, 38.259, -38.884]}
        rotation={[0, 0, -0.105]}
        scale={3.02}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_grande001.geometry}
        material={materials.multicolor}
        position={[-28.529, 36.759, -11.522]}
        rotation={[0, 1.213, 0]}
        scale={5.02}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.nuvole_piccole001.geometry}
        material={materials.multi}
        position={[0.513, 36.989, -4.97]}
        rotation={[0, -1.096, 0]}
        scale={2.387}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_grande002.geometry}
        material={materials.multicolor}
        position={[12.223, 36.759, 17.896]}
        rotation={[0, 0.292, 0]}
        scale={2.724}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_grande003.geometry}
        material={materials.multicolor}
        position={[-16.978, 37.797, 12.061]}
        rotation={[0, 1.433, 0]}
        scale={3.54}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.nuvole_piccole003.geometry}
        material={materials.multi}
        position={[28.798, 36.989, -17.959]}
        rotation={[0.001, 1.56, -0.001]}
        scale={3.596}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_medie004.geometry}
        material={materials.multicolor}
        position={[-3.072, 38.259, -25.739]}
        rotation={[-Math.PI, -0.239, 3.037]}
        scale={2.636}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_grande004.geometry}
        material={materials.multicolor}
        position={[15.984, 37.797, -31.785]}
        rotation={[0, -1.032, 0]}
        scale={3.54}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Nuvole_grande005.geometry}
        material={materials.multicolor}
        position={[25.735, 36.759, 1.539]}
        rotation={[-Math.PI, 0.018, -Math.PI]}
        scale={5.02}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Icosphere020.geometry}
        material={materials.sassy}
        position={[-67.39, -3.993, 0.121]}
        rotation={[-0.413, -0.151, 3.03]}
        scale={1.932}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino008.geometry}
        material={materials.multi}
        position={[-2.322, 1.645, 67.258]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello001.geometry}
        material={materials.multi}
        position={[9.011, 1.931, -7.132]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello002.geometry}
        material={materials.multi}
        position={[22.988, 1.931, -9.557]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello003.geometry}
        material={materials.multi}
        position={[21.605, 1.931, -12.184]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello004.geometry}
        material={materials.multi}
        position={[-21.942, 1.931, 14.68]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello005.geometry}
        material={materials.multi}
        position={[-20.502, 1.931, 16.766]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello006.geometry}
        material={materials.multi}
        position={[-21.993, 1.931, 18.774]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino002.geometry}
        material={materials.multi}
        position={[-7.09, 1.931, -7.3]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino003.geometry}
        material={materials.multi}
        position={[-8.595, 1.931, 12.155]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino004.geometry}
        material={materials.multi}
        position={[-8.595, 1.931, 11.42]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino005.geometry}
        material={materials.multi}
        position={[13.504, 1.931, 10.463]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino006.geometry}
        material={materials.multi}
        position={[13.504, 1.931, 9.811]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto.geometry}
        material={materials.multi}
        position={[14.988, 1.931, 20.034]}
      />
      <group
        position={[21.48, 1.969, 10.771]}
        rotation={[Math.PI, -1.222, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder051.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder051_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group
        position={[-24.241, 1.931, -23.604]}
        rotation={[Math.PI, -0.087, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder041.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder041_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-13.938, 1.931, -23.989]}
        rotation={[Math.PI, -0.087, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder042.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder042_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-6.844, 1.931, -23.989]}
        rotation={[Math.PI, -0.087, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder043.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder043_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-12.082, 1.931, -18.055]}
        rotation={[-Math.PI, 0.775, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder044.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder044_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group
        position={[-5.638, 1.931, -15.486]}
        rotation={[-Math.PI, 1.484, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder045.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder045_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[24.774, 1.931, -17.672]}
        rotation={[-Math.PI, 1.484, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder046.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder046_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[6.701, 1.931, -17.672]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder047.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder047_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group position={[12.307, 1.931, -9.35]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder048.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder048_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group position={[12.307, 1.931, -21.889]} rotation={[0, -1.134, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder049.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder049_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group position={[24.774, 1.931, -6.623]} rotation={[0, Math.PI / 6, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder050.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder050_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[24.774, 1.931, 21.387]} rotation={[0, Math.PI / 6, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder052.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder052_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[16.327, 1.931, 21.387]} rotation={[0, -0.436, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder053.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder053_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[6.653, 1.931, 11.625]}
        rotation={[Math.PI, -0.799, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder054.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder054_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[15.692, 1.931, 4.089]}
        rotation={[Math.PI, -0.013, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder055.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder055_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-23.554, 1.931, 19.707]}
        rotation={[Math.PI, -1.497, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder056.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder056_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-18.439, 1.931, 21.988]} rotation={[0, -0.161, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder057.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder057_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-6.524, 1.931, 21.248]} rotation={[0, 0.624, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder058.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder058_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-6.086, 1.931, 9.662]}
        rotation={[-Math.PI, 1.557, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder059.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder059_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-23.07, 1.931, 5.124]}
        rotation={[Math.PI, -0.624, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder060.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder060_1.geometry}
          material={materials.fari}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino001.geometry}
        material={materials.multi}
        position={[23.672, 1.931, 4.678]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino002.geometry}
        material={materials.multi}
        position={[22.937, 1.931, 5.974]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino003.geometry}
        material={materials.multi}
        position={[24.03, 1.931, 11.988]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino004.geometry}
        material={materials.multi}
        position={[23.529, 1.931, 10.749]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino.geometry}
        material={materials.multi}
        position={[11.794, 1.931, -23.596]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino002.geometry}
        material={materials.multi}
        position={[16.181, 1.931, -21.917]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino003.geometry}
        material={materials.multi}
        position={[12.339, 1.931, -19.962]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino004.geometry}
        material={materials.multi}
        position={[6.873, 1.931, -23.51]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino005.geometry}
        material={materials.multi}
        position={[6.873, 1.931, -19.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino006.geometry}
        material={materials.multi}
        position={[9.348, 1.931, -23.525]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO.geometry}
        material={materials.multi}
        position={[9.262, 1.934, -20.753]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO001.geometry}
        material={materials.multi}
        position={[9.29, 1.934, -9.4]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO002.geometry}
        material={materials.multi}
        position={[19.772, 1.934, 10.062]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante002.geometry}
        material={materials.multi}
        position={[5.705, 1.931, -9.617]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante003.geometry}
        material={materials.multi}
        position={[25.706, 1.931, 3.137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante004.geometry}
        material={materials.multi}
        position={[-4.903, 1.931, 7.697]}
        rotation={[-Math.PI, 0.175, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante005.geometry}
        material={materials.multi}
        position={[-21.385, 1.931, 23.062]}
        rotation={[0, 0.632, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante006.geometry}
        material={materials.multi}
        position={[-11.012, 1.931, -5.165]}
        rotation={[0, -0.873, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante007.geometry}
        material={materials.multi}
        position={[-10.91, 1.931, -25.062]}
        rotation={[Math.PI, -Math.PI / 4, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante008.geometry}
        material={materials.multi}
        position={[11.541, 1.931, -25.083]}
        rotation={[-Math.PI, Math.PI / 4, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina.geometry}
        material={materials.multi}
        position={[23.539, 1.933, -15.619]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina001.geometry}
        material={materials.multi}
        position={[20.292, 1.933, -15.619]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina002.geometry}
        material={materials.multi}
        position={[10.446, 1.933, -13.126]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina003.geometry}
        material={materials.multi}
        position={[7.545, 1.933, -13.091]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina004.geometry}
        material={materials.multi}
        position={[19.708, 1.933, 11.543]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina005.geometry}
        material={materials.multi}
        position={[-9.553, 1.933, -17.534]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina006.geometry}
        material={materials.multi}
        position={[-9.536, 1.933, -22.652]}
        rotation={[-Math.PI, 0, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina007.geometry}
        material={materials.multi}
        position={[-12.292, 1.933, -20.137]}
        rotation={[0, -1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA.geometry}
        material={materials.multi}
        position={[9.275, 1.931, -21.718]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA001.geometry}
        material={materials.multi}
        position={[9.275, 1.931, -19.889]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA002.geometry}
        material={materials.multi}
        position={[9.275, 1.931, -10.375]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA003.geometry}
        material={materials.multi}
        position={[9.275, 1.931, -8.618]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso001.geometry}
        material={materials.multi}
        position={[10.116, 1.929, 22.072]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso002.geometry}
        material={materials.multi}
        position={[-20.352, 1.931, -26.213]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso003.geometry}
        material={materials.multi}
        position={[10.81, 1.931, 18.734]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso004.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso005.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso006.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso007.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso008.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso009.geometry}
        material={materials.multi}
        position={[-19.455, 1.931, -21.864]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.VASO_ALTO.geometry}
        material={materials.multi}
        position={[-8.92, 2.062, -11.295]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.VASO_ALTO_1.geometry}
        material={materials.multi}
        position={[-8.92, 2.062, -11.301]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso.geometry}
        material={materials.multi}
        position={[-20.717, 1.931, -26.213]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto001.geometry}
        material={materials.multi}
        position={[6.778, 1.931, -15.353]}
        rotation={[0, 1.309, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto002.geometry}
        material={materials.multi}
        position={[-15.667, 1.931, -19.542]}
        rotation={[Math.PI, -0.96, Math.PI]}
      />
      <group position={[-22.42, 1.854, -12.983]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube048.geometry}
          material={materials.multi}
          name="Cube048"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube048_1.geometry}
          material={materials["specchio.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube048_2.geometry}
          material={materials["nero.003"]}
        />
      </group>
      <group position={[27.265, 1.808, 7.7]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube049.geometry}
          material={materials.multi}
          name="Cube049"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube049_1.geometry}
          material={materials["specchio.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube049_2.geometry}
          material={materials["nero.003"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino001.geometry}
        material={materials.multi}
        position={[10.33, 1.931, -17.671]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino005.geometry}
        material={materials.multi}
        position={[23.117, 1.931, 7.224]}
      />
      <group position={[0.699, 1.829, 43.614]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder_1.geometry}
          material={materials["biannco.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder_2.geometry}
          material={materials.acqua}
        />
      </group>
      <group
        position={[39.487, 1.879, -13.215]}
        rotation={[-0.001, -1.561, -0.001]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube064.geometry}
          material={materials.multi}
          name="Cube064"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube064_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[39.487, 1.879, 2.285]}
        rotation={[-0.001, -1.561, -0.001]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube065.geometry}
          material={materials.multi}
          name="Cube065"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube065_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <group
        position={[39.487, 1.879, 16.89]}
        rotation={[-0.001, -1.561, -0.001]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube070.geometry}
          material={materials.multi}
          name="Cube070"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube070_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino001.geometry}
        material={materials.multi}
        position={[42.86, 1.931, 20.092]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino007.geometry}
        material={materials.multi}
        position={[42.722, 1.931, -1.022]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto003.geometry}
        material={materials.multi}
        position={[42.003, 2.147, -7.93]}
        rotation={[Math.PI, -0.935, -1.69]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto004.geometry}
        material={materials.multi}
        position={[42.909, 1.931, -16.482]}
        rotation={[0, -0.967, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto005.geometry}
        material={materials.multi}
        position={[41.845, 1.931, -24.091]}
        rotation={[0, 0.34, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto006.geometry}
        material={materials.multi}
        position={[42.069, 1.931, 12.128]}
        rotation={[0, -0.799, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello007.geometry}
        material={materials.multi}
        position={[-21.927, 0.766, 18.759]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino006.geometry}
        material={materials.multi}
        position={[25.401, 1.931, 53.124]}
        rotation={[0, 0.008, 0]}
      />
      <group
        position={[-20.608, 1.879, -48.061]}
        rotation={[-0.001, -1.561, -0.001]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube077.geometry}
          material={materials.multi}
          name="Cube077"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube077_1.geometry}
          material={materials["biannco.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube077_2.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso010.geometry}
        material={materials.multi}
        position={[-11.532, 1.931, -53.221]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso011.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso012.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso013.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso014.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso015.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso016.geometry}
        material={materials.multi}
        position={[-10.635, 1.931, -48.872]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso017.geometry}
        material={materials.multi}
        position={[-11.897, 1.931, -53.221]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.VASO_ALTO_1001.geometry}
        material={materials.multi}
        position={[-25.526, 2.062, -45.601]}
      />
      <group position={[-18.059, 1.736, -30.342]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube089.geometry}
          material={materials.multi}
          name="Cube089"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube089_1.geometry}
          material={materials["specchio.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube089_2.geometry}
          material={materials["nero.003"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino007.geometry}
        material={materials.multi}
        position={[23.754, 1.931, 48.634]}
        rotation={[0, 0.008, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino008.geometry}
        material={materials.multi}
        position={[24.622, 1.931, 40.04]}
        rotation={[0, 0.008, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino009.geometry}
        material={materials.multi}
        position={[25.33, 1.931, 32.945]}
        rotation={[0, 0.008, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.pino010.geometry}
        material={materials.multi}
        position={[24.81, 1.931, 43.479]}
        rotation={[0, 0.008, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina008.geometry}
        material={materials.multi}
        position={[26.569, 1.933, 49.58]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina009.geometry}
        material={materials.multi}
        position={[24.41, 1.933, 49.58]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina010.geometry}
        material={materials.multi}
        position={[-20.438, 1.933, 48.205]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina011.geometry}
        material={materials.multi}
        position={[-22.596, 1.933, 48.205]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina012.geometry}
        material={materials.multi}
        position={[0.714, 1.933, 48.205]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina013.geometry}
        material={materials.multi}
        position={[0.714, 1.933, 39.097]}
        rotation={[Math.PI, 0, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina014.geometry}
        material={materials.multi}
        position={[-14.229, 1.933, 49.488]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina015.geometry}
        material={materials.multi}
        position={[11.908, 1.933, 49.488]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO003.geometry}
        material={materials.multi}
        position={[23.551, 1.934, 40.329]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA004.geometry}
        material={materials.multi}
        position={[23.536, 1.931, 39.355]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA005.geometry}
        material={materials.multi}
        position={[23.536, 1.931, 41.112]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO004.geometry}
        material={materials.multi}
        position={[-25.193, 1.934, 40.41]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA006.geometry}
        material={materials.multi}
        position={[-25.209, 1.931, 39.436]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA007.geometry}
        material={materials.multi}
        position={[-25.209, 1.931, 41.192]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina016.geometry}
        material={materials.multi}
        position={[-11.427, 1.933, 38.018]}
        rotation={[Math.PI, 0, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.panchina017.geometry}
        material={materials.multi}
        position={[10.831, 1.933, 37.546]}
        rotation={[Math.PI, 0, Math.PI]}
      />
      <group
        position={[29.788, 1.931, 32.632]}
        rotation={[-Math.PI, 1.557, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder079.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder079_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[6.685, 1.931, 42.308]} rotation={[0, -0.678, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder080.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder080_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[6.8, 1.931, 44.889]}
        rotation={[Math.PI, -0.972, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder081.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder081_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-5.281, 1.931, 42.398]} rotation={[0, 0.648, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder082.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder082_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-5.211, 1.931, 44.828]}
        rotation={[-Math.PI, 0.741, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder083.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder083_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[25.399, 1.931, 50.928]}
        rotation={[-Math.PI, 0.115, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder084.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder084_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[13.534, 1.931, 49.913]}
        rotation={[Math.PI, -1.323, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder085.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder085_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[1.242, 1.931, 49.699]}
        rotation={[Math.PI, -0.381, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder086.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder086_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-12.28, 1.931, 49.538]} rotation={[0, -1.423, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder087.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder087_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-21.473, 1.931, 49.378]}
        rotation={[Math.PI, -0.12, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder088.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder088_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-25.268, 1.931, 38.475]} rotation={[0, 0.075, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder089.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder089_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-10.784, 1.931, 36.605]} rotation={[0, -0.431, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder090.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder090_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[0.974, 1.931, 37.994]} rotation={[0, -0.152, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder091.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder091_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[12.626, 1.931, 37.46]} rotation={[0, -1.36, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder092.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder092_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[21.765, 1.931, 40.346]}
        rotation={[-Math.PI, 1.396, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder093.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder093_1.geometry}
          material={materials.fari}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto007.geometry}
        material={materials.multi}
        position={[28.95, 1.931, 42.136]}
        rotation={[0, 1.309, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto008.geometry}
        material={materials.multi}
        position={[-27.368, 1.931, 45.089]}
        rotation={[0, 1.309, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto009.geometry}
        material={materials.multi}
        position={[-3.602, 1.931, 41.365]}
        rotation={[0, 1.309, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante001.geometry}
        material={materials.multi}
        position={[30.341, 1.931, 50.762]}
        rotation={[0, 0.498, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante009.geometry}
        material={materials.multi}
        position={[-28.656, 1.931, 47.664]}
        rotation={[0, -0.986, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante010.geometry}
        material={materials.multi}
        position={[-22.899, 1.931, 31.073]}
        rotation={[Math.PI, -1.46, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante011.geometry}
        material={materials.multi}
        position={[12.821, 1.931, 31.002]}
        rotation={[Math.PI, -0.021, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante012.geometry}
        material={materials.multi}
        position={[1.212, 1.931, 55.947]}
        rotation={[Math.PI, -1.018, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante013.geometry}
        material={materials.multi}
        position={[21.259, 2.056, 56.007]}
        rotation={[Math.PI, -1.304, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante014.geometry}
        material={materials.multi}
        position={[-20.42, 1.931, 55.983]}
        rotation={[-Math.PI, 0.362, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante015.geometry}
        material={materials.multi}
        position={[38.101, 1.931, 23.071]}
        rotation={[0, -0.533, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante016.geometry}
        material={materials.multi}
        position={[33.043, 1.931, -1.263]}
        rotation={[0, -0.895, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante017.geometry}
        material={materials.multi}
        position={[38.884, 1.931, -27.457]}
        rotation={[Math.PI, -1.222, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.superpino007.geometry}
        material={materials.multi}
        position={[-24.978, 1.931, -36.442]}
      />
      <group position={[2.662, 1.736, 14.332]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube122.geometry}
          material={materials.multi}
          name="Cube122"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube122_1.geometry}
          material={materials["nero.003"]}
        />
      </group>
      <group position={[-46.125, 1.879, 18.878]} rotation={[0, 0.01, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube058.geometry}
          material={materials.multi}
          name="Cube058"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube058_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso018.geometry}
        material={materials.multi}
        position={[-46.557, 1.931, 6.222]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso019.geometry}
        material={materials.multi}
        position={[-45.692, 1.931, 5.752]}
        rotation={[Math.PI, 0, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.TAVOLO005.geometry}
        material={materials.multi}
        position={[-36.214, 1.934, 8.047]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA008.geometry}
        material={materials.multi}
        position={[-36.23, 1.931, 7.072]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMI_PANCHINA009.geometry}
        material={materials.multi}
        position={[-36.23, 1.931, 8.829]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello008.geometry}
        material={materials.multi}
        position={[-42.371, 1.931, 10.16]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.alberello009.geometry}
        material={materials.multi}
        position={[-41.981, 1.931, 11.8]}
      />
      <group
        position={[-35.452, 1.931, 9.699]}
        rotation={[Math.PI, -0.213, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder039.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder039_1.geometry}
          material={materials["trasp.002"]}
        />
      </group>
      <group position={[-51.86, 1.931, 4.745]} rotation={[0, 1.129, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder105.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder105_1.geometry}
          material={materials.fari}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso020.geometry}
        material={materials.multi}
        position={[-50.037, 1.929, 20.714]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso021.geometry}
        material={materials.multi}
        position={[-43.816, 1.931, 18.734]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso022.geometry}
        material={materials.multi}
        position={[-36.296, 1.931, 22.52]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.vaso023.geometry}
        material={materials.multi}
        position={[-34.069, 1.931, 18.47]}
        rotation={[0, -1.571, 0]}
      />
      <group position={[-39.964, 1.931, 22.332]} rotation={[0, -0.236, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder038.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder038_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-51.509, 1.931, 13.252]} rotation={[0, -1.256, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder070.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder070_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-51.203, 1.931, 22.389]} rotation={[0, -0.809, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder106.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder106_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[33.258, 1.931, -26.991]} rotation={[0, -0.809, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder107.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder107_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[33.482, 1.931, 22.783]}
        rotation={[Math.PI, -1.124, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder108.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder108_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[6.273, 1.931, -33.111]} rotation={[0, -0.809, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder109.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder109_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-16.613, 1.931, -33.856]} rotation={[0, -0.012, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder110.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder110_1.geometry}
          material={materials.fari}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.lampione045.geometry}
        material={materials.multi}
        position={[-16.494, 1.931, -52.076]}
        rotation={[-Math.PI, 0.445, -Math.PI]}
      />
      <group
        position={[-23.91, 1.931, -42.998]}
        rotation={[Math.PI, -1.167, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder112.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder112_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[24.344, 1.931, -33.543]} rotation={[0, 0.147, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder113.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder113_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[35.817, 1.931, -0.967]}
        rotation={[Math.PI, -1.124, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder114.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder114_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-51.909, 1.931, -18.805]} rotation={[0, 1.227, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder115.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder115_1.geometry}
          material={materials.fari}
        />
      </group>
      <group position={[-41.977, 1.931, -25.093]} rotation={[0, -0.177, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder116.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder116_1.geometry}
          material={materials.fari}
        />
      </group>
      <group
        position={[-41.379, 1.931, -5.166]}
        rotation={[Math.PI, -0.247, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder117.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder117_1.geometry}
          material={materials.fari}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante018.geometry}
        material={materials.multi}
        position={[-51.866, 1.931, 14.095]}
        rotation={[0, 0.432, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante019.geometry}
        material={materials.multi}
        position={[-31.998, 1.931, 6.568]}
        rotation={[-Math.PI, 0.368, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante020.geometry}
        material={materials.multi}
        position={[-51.928, 1.931, -12.701]}
        rotation={[Math.PI, -1.46, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante021.geometry}
        material={materials.multi}
        position={[-31.948, 1.931, 21.638]}
        rotation={[0, 0.587, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante022.geometry}
        material={materials.multi}
        position={[-38.794, 1.931, -24.972]}
        rotation={[Math.PI, -1.46, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante023.geometry}
        material={materials.multi}
        position={[22.443, 1.931, -32.188]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante024.geometry}
        material={materials.multi}
        position={[-4.746, 1.931, -45.551]}
        rotation={[-Math.PI, 0.744, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante025.geometry}
        material={materials.multi}
        position={[-24.867, 1.931, -35.12]}
        rotation={[0, -0.14, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.idrante026.geometry}
        material={materials.multi}
        position={[-18.626, 1.931, -52.826]}
        rotation={[Math.PI, -1.09, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cestino_aperto010.geometry}
        material={materials.multi}
        position={[20.59, 2.134, 16.974]}
        rotation={[0, -0.545, 1.451]}
      />
      <group position={[-3.296, 1.628, -11.852]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube021.geometry}
          material={materials.multi}
          name="Cube021"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube021_1.geometry}
          material={materials["vetri bus"]}
        />
      </group>
      <group position={[4.392, 1.645, 18.56]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube022.geometry}
          material={materials.multi}
          name="Cube022"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("iceCreamRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube022_1.geometry}
          material={materials["specchio.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube022_2.geometry}
          material={materials.VETRO}
        />
      </group>
      <group position={[3.261, 1.612, 9.543]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube023.geometry}
          material={materials.multi}
          name="Cube023"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube023_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube023_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[27.228, 1.599, -25.201]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube024.geometry}
          material={materials.multi}
          name="Cube024"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube024_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[8.798, 1.616, 0.971]} rotation={[Math.PI, 0, Math.PI]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube043.geometry}
          material={materials.multi}
          name="Cube043"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube043_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-2.302, 1.612, -16.997]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube046.geometry}
          material={materials.multi}
          name="Cube046"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube046_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube046_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[2.501, 1.599, 0.971]} rotation={[Math.PI, 0, Math.PI]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube047.geometry}
          material={materials.multi}
          name="Cube047"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube047_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-20.68, 1.709, -16.449]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube052.geometry}
          material={materials.multi}
          name="Cube052"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube052_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube052_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-7.557, 1.612, 1.211]} rotation={[Math.PI, 0, Math.PI]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube053.geometry}
          material={materials.multi}
          name="Cube053"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube053_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube053_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-50.154, 1.886, -7.715]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube087.geometry}
          material={materials.multi}
          name="Cube087"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube087_1.geometry}
          material={materials["specchio.001"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube087_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-47.736, 1.851, -22.561]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube088.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube088_1.geometry}
          material={materials.fari}
          name="Cube088_1"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube088_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group
        position={[-45.407, 1.851, -21.738]}
        rotation={[Math.PI, -1.465, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube090.geometry}
          material={materials.multi}
          name="Cube090"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube090_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube090_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-40.066, 1.886, -17.684]} rotation={[0, -1.134, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube091.geometry}
          material={materials.multi}
          name="CuCube091be"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube091_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group
        position={[-38.779, 1.886, -8.135]}
        rotation={[-Math.PI, 1.396, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube092.geometry}
          material={materials.multi}
          name="Cube092"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube092_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group
        position={[-41.075, 1.833, -7.84]}
        rotation={[-Math.PI, 1.415, -Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube093.geometry}
          material={materials.multi}
          name="Cube093"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube093_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube093_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group
        position={[-34.243, 1.886, -22.601]}
        rotation={[Math.PI, -1.396, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube094.geometry}
          material={materials.multi}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube094_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-45.455, 1.85, -7.433]} rotation={[0, 1.552, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube095.geometry}
          material={materials.multi}
          name="Cube095"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube095_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube095_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-36.548, 1.886, -22.439]} rotation={[0, -1.484, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube096.geometry}
          material={materials.multi}
          name="Cube096"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube096_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-35.378, 1.881, -12.87]} rotation={[0, -0.019, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube097.geometry}
          material={materials.multi}
          name="Cube097"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube097_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube097_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-33.877, 1.845, -7.84]} rotation={[0, 1.552, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube098.geometry}
          material={materials.multi}
          name="Cube098"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube098_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube098_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[31.477, 1.628, 9.279]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube118.geometry}
          material={materials.multi}
          name="Cube118"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube118_1.geometry}
          material={materials["vetri bus"]}
        />
      </group>
      <group position={[-3.202, 1.615, -21.38]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube120.geometry}
          material={materials.multi}
          name="Cube120"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube120_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-1.908, 1.633, 1.004]} rotation={[Math.PI, 0, Math.PI]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube121.geometry}
          material={materials.multi}
          name="Cube121"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube121_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube121_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[27.201, 1.634, -10.141]} rotation={[0, 1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube123.geometry}
          material={materials.multi}
          name="Cube123"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube123_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[14.689, 1.586, -30.22]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube124.geometry}
          material={materials.multi}
          name="Cube124"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube124_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube124_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-15.301, 1.597, -26.795]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube125.geometry}
          material={materials.multi}
          name="Cube125"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube125_1.geometry}
          material={materials.vetro}
        />
      </group>
      <group
        position={[-14.594, 1.612, 0.733]}
        rotation={[Math.PI, 0, Math.PI]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube126.geometry}
          material={materials.multi}
          name="Cube126"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube126_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube126_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[-8.048, 1.612, -26.936]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube057.geometry}
          material={materials.multi}
          name="Cube057"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube057_1.geometry}
          material={materials.fari}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube057_2.geometry}
          material={materials.vetro}
        />
      </group>
      <group position={[30.859, 1.645, -19.158]} rotation={[0, -1.571, 0]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube129.geometry}
          material={materials.multi}
          name="Cube129"
          onClick={(e) => {
            e.stopPropagation();
            if (onCubeClick) {
              onCubeClick("iceCreamRoom");
            }
          }}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube129_1.geometry}
          material={materials["trasp.002"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube129_2.geometry}
          material={materials["specchio.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane002.geometry}
        material={materials["strisce pedo"]}
        position={[0.336, 1.697, 19.083]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane003.geometry}
        material={materials["strisce pedo"]}
        position={[-8.672, 1.697, -0.896]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane004.geometry}
        material={materials["strisce pedo"]}
        position={[21.547, 1.697, -0.896]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane005.geometry}
        material={materials["strisce pedo"]}
        position={[8.141, 1.697, 24.064]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane006.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.697, -6.496]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane007.geometry}
        material={materials["strisce pedo"]}
        position={[0.336, 1.697, -9.098]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane008.geometry}
        material={materials["strisce pedo"]}
        position={[6.893, 1.3, -4.248]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane010.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.31, 4.558]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane001.geometry}
        material={materials["strisce pedo"]}
        position={[-6.219, 1.697, -4.265]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane009.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.697, -23.818]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane011.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.697, 21.612]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane012.geometry}
        material={materials["strisce pedo"]}
        position={[-23.234, 1.697, -3.227]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane013.geometry}
        material={materials["strisce pedo"]}
        position={[24.128, 1.697, -3.227]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane014.geometry}
        material={materials["strisce pedo"]}
        position={[-7.34, 1.697, 24.064]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane015.geometry}
        material={materials["strisce pedo"]}
        position={[-22.11, 1.697, 24.064]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane016.geometry}
        material={materials["strisce pedo"]}
        position={[24.213, 1.697, 24.064]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane017.geometry}
        material={materials["strisce pedo"]}
        position={[26.534, 1.697, -23.818]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane018.geometry}
        material={materials["strisce pedo"]}
        position={[26.534, 1.697, -6.339]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane019.geometry}
        material={materials["strisce pedo"]}
        position={[26.534, 1.697, 4.368]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane020.geometry}
        material={materials["strisce pedo"]}
        position={[26.534, 1.697, 21.803]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane021.geometry}
        material={materials["strisce pedo"]}
        position={[-30.791, 1.697, -23.818]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane022.geometry}
        material={materials["strisce pedo"]}
        position={[-30.791, 1.697, -6.35]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane023.geometry}
        material={materials["strisce pedo"]}
        position={[-30.791, 1.697, 4.3]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane024.geometry}
        material={materials["strisce pedo"]}
        position={[-30.674, 1.697, 21.92]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane025.geometry}
        material={materials["strisce pedo"]}
        position={[24.128, 1.697, -30.961]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane026.geometry}
        material={materials["strisce pedo"]}
        position={[7.089, 1.697, -30.961]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane027.geometry}
        material={materials["strisce pedo"]}
        position={[-6.306, 1.697, -30.961]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane028.geometry}
        material={materials["strisce pedo"]}
        position={[-23.36, 1.697, -31.008]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMAFORO001.geometry}
        material={materials["Material.001"]}
        position={[-7.699, 1.912, 2.903]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMAFORO002.geometry}
        material={materials["Material.001"]}
        position={[5.604, 1.912, 5.873]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMAFORO003.geometry}
        material={materials["Material.001"]}
        position={[8.277, 1.912, -5.098]}
        rotation={[-Math.PI, 0, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.SEMAFORO004.geometry}
        material={materials["Material.001"]}
        position={[-4.876, 1.912, -7.968]}
        rotation={[0, -1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.DIVIETO_2001.geometry}
        material={materials["Material.001"]}
        position={[25.462, 1.915, -47.161]}
        rotation={[-Math.PI, 0, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cono_001.geometry}
        material={materials.multi}
        position={[-24.382, 1.697, 28.881]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.cono_002.geometry}
        material={materials.multi}
        position={[-5.101, 1.697, 28.881]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.DIVIETO_2002.geometry}
        material={materials["Material.001"]}
        position={[5.703, 1.915, -47.161]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.DIVIETO_DI001.geometry}
        material={materials["Material.001"]}
        position={[-24.665, 1.915, -25.116]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.GIALLO001.geometry}
        material={materials["Material.001"]}
        position={[-24.747, 1.915, 22.96]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.GIALLO002.geometry}
        material={materials["Material.001"]}
        position={[-5.012, 1.915, 22.93]}
        rotation={[-Math.PI, 0, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.FRECCIA001.geometry}
        material={materials["Material.001"]}
        position={[25.107, 1.915, -32.416]}
        rotation={[Math.PI, -0.087, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane033.geometry}
        material={materials["strisce pedo"]}
        position={[29.088, 1.697, -9.098]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane029.geometry}
        material={materials["strisce pedo"]}
        position={[28.694, 1.697, 19.083]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane031.geometry}
        material={materials["strisce pedo"]}
        position={[-9.896, 1.697, 26.373]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane032.geometry}
        material={materials["strisce pedo"]}
        position={[21.547, 1.697, -28.33]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane035.geometry}
        material={materials["strisce pedo"]}
        position={[-8.672, 1.697, -28.23]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.PARCHEGGIO002.geometry}
        material={materials["Material.001"]}
        position={[-12.418, 1.915, -11.975]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.PARCHEGGIO003.geometry}
        material={materials["Material.001"]}
        position={[-24.709, 1.915, -18.722]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.PARCHEGGIO001.geometry}
        material={materials["Material.001"]}
        position={[-31.924, 1.915, -8.831]}
        rotation={[-Math.PI, 0, -Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.PARCHEGGIO004.geometry}
        material={materials["Material.001"]}
        position={[-51.97, 1.915, -14.768]}
        rotation={[Math.PI, 0, Math.PI]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane039.geometry}
        material={materials["strisce pedo"]}
        position={[-36.287, 1.697, -0.896]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane040.geometry}
        material={materials["strisce pedo"]}
        position={[-33.181, 1.697, -3.227]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane041.geometry}
        material={materials["strisce pedo"]}
        position={[-50.99, 1.697, -3.227]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane042.geometry}
        material={materials["strisce pedo"]}
        position={[-28.55, 1.697, -9.098]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane043.geometry}
        material={materials["strisce pedo"]}
        position={[-28.55, 1.697, 19.303]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane044.geometry}
        material={materials["strisce pedo"]}
        position={[20.846, 1.697, 26.572]}
        rotation={[0, 1.571, 0]}
      />
      <group position={[-36.139, 1.838, 18.688]} scale={0.488}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube132.geometry}
          material={materials.multi}
          name="Cube132"
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube132_1.geometry}
          material={materials["trasp.001"]}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane045.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.697, -45.863]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane047.geometry}
        material={materials["strisce pedo"]}
        position={[-3.65, 1.697, -34.459]}
        rotation={[0, 1.571, 0]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane046.geometry}
        material={materials.multi}
        position={[1.084, 1.645, -0.583]}
        name="Plane046"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane048.geometry}
        material={materials.multi}
        position={[1.084, 1.645, -0.583]}
        name="Plane048"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane049.geometry}
        material={materials.multi}
        position={[1.084, 1.645, -0.583]}
        name="Plane049"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane050.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane050"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane051.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane051"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane052.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane052"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane053.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane053"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane054.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane054"
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plane055.geometry}
        material={materials.multi}
        position={[58.924, 1.645, -0.583]}
        name="Plane055"
      />
    </group>
  );
}

useDracoGLTF.preload("/assets/models/world-compressed.glb");
