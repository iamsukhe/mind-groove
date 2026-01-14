import { useRef, useEffect, useState, forwardRef } from "react";
import { useAnimations } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useDracoGLTF } from "../../hooks/useDracoGLTF";

const Dog = forwardRef(({ targetRef, ...props }, ref) => {
  const group = useRef();
  const { nodes, materials, animations } = useDracoGLTF(
    "assets/models/store/dog.glb"
  );
  const { actions } = useAnimations(animations, group);

  const [isMoving, setIsMoving] = useState(false);
  const speed = 0.15;
  const damping = 0.1;
  const positionThreshold = 0.1;

  // Initialize position, rotation and animations
  useEffect(() => {
    if (!group.current || !targetRef?.current) return;

    // Calculate initial position (1.2 units to the right of the boy)
    const boyPosition = new THREE.Vector3();
    targetRef.current.getWorldPosition(boyPosition);

    const boyDirection = new THREE.Vector3(0, 0, -1);
    targetRef.current.getWorldDirection(boyDirection);

    const rightDirection = new THREE.Vector3()
      .crossVectors(boyDirection, new THREE.Vector3(0, 1, 0))
      .normalize();

    const initialPosition = boyPosition
      .clone()
      .add(rightDirection.multiplyScalar(1.2));
    initialPosition.y = 1.65;

    // Set initial position
    group.current.position.copy(initialPosition);

    // Play idle animation
    if (actions?.idle) {
      actions.idle.reset().fadeIn(0.5).play();
    }

    return () => {
      // Only fade out actions that exist
      Object.values(actions).forEach((action) => {
        if (action) action.fadeOut(0.5);
      });
    };
  }, [actions, targetRef]);

  useFrame(() => {
    if (!group.current || !targetRef?.current) return;

    // Boy position and direction
    const targetWorldPos = new THREE.Vector3();
    const targetDirection = new THREE.Vector3(0, 0, -1);
    targetRef.current.getWorldPosition(targetWorldPos);
    targetRef.current.getWorldDirection(targetDirection);

    // Right side vector
    const rightDirection = new THREE.Vector3()
      .crossVectors(targetDirection, new THREE.Vector3(0, 1, 0))
      .normalize();

    // Desired dog position: right side of boy
    const desiredPosition = targetWorldPos
      .clone()
      .add(rightDirection.multiplyScalar(1.2));
    desiredPosition.y = 1.65;

    // Dog's current position
    const dogPos = group.current.position;

    // Direction vector from dog to desired position
    const moveDirection = new THREE.Vector3().subVectors(
      desiredPosition,
      dogPos
    );
    const distance = moveDirection.length();

    if (distance > positionThreshold) {
      // Apply damping for smoother movement
      const moveStep = moveDirection
        .normalize()
        .multiplyScalar(Math.min(speed, distance * damping));

      dogPos.add(moveStep);
      group.current.position.set(dogPos.x, dogPos.y, dogPos.z);

      // Rotate dog to face movement direction
      if (moveStep.length() > 0.001) {
        const lookAtPos = dogPos.clone().add(moveStep);
        group.current.lookAt(lookAtPos);
        // Add 180 degrees to face opposite direction
        group.current.rotation.y += Math.PI;
      }

      if (!isMoving) {
        setIsMoving(true);
        actions?.idle?.fadeOut(0.2);
        actions?.walk?.reset().fadeIn(0.2).play();
      }
    } else {
      if (isMoving) {
        setIsMoving(false);
        actions?.walk?.fadeOut(0.2);
        actions?.idle?.reset().fadeIn(0.2).play();
      }
    }
  });

  // Attach forwarded ref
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
      <group>
        <group name="Sketchfab_Scene">
          <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]}>
            <group name="root">
              <group name="GLTF_SceneRootNode" rotation={[Math.PI / 2, 0, 0]}>
                <group name="rig-root_47">
                  <group name="GLTF_created_0">
                    <primitive object={nodes.GLTF_created_0_rootJoint} />
                    <skinnedMesh
                      name="Object_7"
                      geometry={nodes.Object_7.geometry}
                      material={materials.dogmat}
                      skeleton={nodes.Object_7.skeleton}
                    />
                    <group name="dog_46" />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
});

export default Dog;

useDracoGLTF.preload("assets/models/store/dog.glb");
