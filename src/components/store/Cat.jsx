import { useRef, useEffect, useState, forwardRef } from "react";
import { useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDracoGLTF } from "../../hooks/useDracoGLTF";

const Cat = forwardRef(
  ({ targetRef, bodyColor = "#552F75", ...props }, ref) => {
    const group = useRef();
    const { nodes, materials, animations } = useDracoGLTF(
      "assets/models/store/cat.glb"
    );
    const { actions } = useAnimations(animations, group);

    const [isMoving, setIsMoving] = useState(false);
    const speed = 0.1;
    const damping = 0.1;
    const positionThreshold = 0.1;
    const followDistance = 1.2; // Distance from target
    const height = 1.3; // Height position

    // Initialize position, rotation and animations
    useEffect(() => {
      if (!group.current || !targetRef?.current) return;

      // Set initial scale (reduced size)
      group.current.scale.set(0.1, 0.1, 0.1);

      // Play idle animation
      actions?.IdleNorm?.reset().fadeIn(0.1).play();

      return () => {
        Object.values(actions).forEach((action) => action?.fadeOut(0.1));
      };
    }, [actions, targetRef]);

    useFrame(() => {
      if (!group.current || !targetRef?.current) return;

      // Target position and direction
      const targetWorldPos = new THREE.Vector3();
      const targetDirection = new THREE.Vector3(0, 0, -1);
      targetRef.current.getWorldPosition(targetWorldPos);
      targetRef.current.getWorldDirection(targetDirection);

      // Calculate left position relative to target
      const leftDirection = new THREE.Vector3()
        .crossVectors(new THREE.Vector3(0, 1, 0), targetDirection)
        .normalize();

      // Desired position (left side and slightly higher)
      const desiredPosition = new THREE.Vector3()
        .copy(targetWorldPos)
        .add(leftDirection.multiplyScalar(followDistance));
      desiredPosition.y = height;

      // Current position
      const currentPosition = group.current.position;

      // Calculate movement direction
      const moveDirection = new THREE.Vector3().subVectors(
        desiredPosition,
        currentPosition
      );
      const distance = moveDirection.length();

      if (distance > positionThreshold) {
        // Smooth movement
        const moveStep = moveDirection
          .normalize()
          .multiplyScalar(Math.min(speed, distance * damping));

        // Update position
        group.current.position.add(moveStep);

        // Rotate to face movement direction (plus 180 degrees)
        if (moveStep.length() > 0.001) {
          group.current.lookAt(
            new THREE.Vector3().copy(group.current.position).add(moveStep)
          );
          group.current.rotation.y += Math.PI;
        }

        // Start walking animation if not already moving
        if (!isMoving) {
          setIsMoving(true);
          actions?.IdleNorm?.fadeOut(0.2);
          actions?.WalkCycle?.reset().fadeIn(0.2).play();
        }
      } else if (isMoving) {
        // Stop moving and play idle animation
        setIsMoving(false);
        actions?.WalkCycle?.fadeOut(0.2);
        actions?.IdleNorm?.reset().fadeIn(0.2).play();
      }
    });

    // Forward the ref
    useEffect(() => {
      if (ref) {
        if (typeof ref === "function") {
          ref(group.current);
        } else {
          ref.current = group.current;
        }
      }
    }, [ref]);

    return (
      <group ref={group} {...props} dispose={null}>
        <group name="Sketchfab_Scene" rotation={[0, Math.PI, 0]}>
          <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
            <group name="Root">
              <group
                name="metarig004"
                position={[0, 0.798, -0.079]}
                scale={2.5} // Reduced internal scale
              >
                <primitive object={nodes.metarig004_rootJoint} />
                <skinnedMesh
                  name="EyeRims_0"
                  geometry={nodes.EyeRims_0.geometry}
                  material={materials.Pupil}
                  skeleton={nodes.EyeRims_0.skeleton}
                />
                <skinnedMesh
                  name="Eyes_0"
                  geometry={nodes.Eyes_0.geometry}
                  material={materials.EyeColor}
                  skeleton={nodes.Eyes_0.skeleton}
                />
                <skinnedMesh
                  name="Eyes_1"
                  geometry={nodes.Eyes_1.geometry}
                  material={materials.Pupil}
                  skeleton={nodes.Eyes_1.skeleton}
                />
                <skinnedMesh
                  name="Eyes_2"
                  geometry={nodes.Eyes_2.geometry}
                  material={materials.EyeHighlight}
                  skeleton={nodes.Eyes_2.skeleton}
                />
                <skinnedMesh
                  name="Cat_0"
                  geometry={nodes.Cat_0.geometry}
                  material={materials.NormalFur}
                  skeleton={nodes.Cat_0.skeleton}
                />
                <skinnedMesh
                  name="Cat_1"
                  geometry={nodes.Cat_1.geometry}
                  material={materials.Ears}
                  skeleton={nodes.Cat_1.skeleton}
                />
                <skinnedMesh
                  name="Cat_2"
                  geometry={nodes.Cat_2.geometry}
                  material={materials.Collar}
                  skeleton={nodes.Cat_2.skeleton}
                />
                <skinnedMesh
                  name="Cat_3"
                  geometry={nodes.Cat_3.geometry}
                  material={
                    bodyColor
                      ? new THREE.MeshStandardMaterial({
                          color: bodyColor,
                        })
                      : materials.NormalBlackFur
                  }
                  skeleton={nodes.Cat_3.skeleton}
                />
              </group>
            </group>
          </group>
        </group>
      </group>
    );
  }
);

export default Cat;

useDracoGLTF.preload("assets/models/store/cat.glb");
