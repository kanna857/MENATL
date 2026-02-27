
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RobotModelProps {
  isSimulating?: boolean;
}

const RobotModel = ({ isSimulating = false }: RobotModelProps) => {
  const group = useRef<THREE.Group>(null);
  const leftArmGroup = useRef<THREE.Group>(null);
  const rightArmGroup = useRef<THREE.Group>(null);
  const leftLegGroup = useRef<THREE.Group>(null);
  const rightLegGroup = useRef<THREE.Group>(null);
  const headGroup = useRef<THREE.Group>(null);
  const torsoGroup = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (group.current) {
      // Gentle rotation when not simulating
      if (!isSimulating) {
        group.current.rotation.y += delta * 0.1;
      }
    }

    const t = state.clock.getElapsedTime();

    if (isSimulating) {
      // Intense simulation animations
      if (headGroup.current) {
        headGroup.current.rotation.y = Math.sin(t * 4) * 0.2;
        headGroup.current.position.y = 2.1 + Math.sin(t * 6) * 0.05;
      }

      if (torsoGroup.current) {
        torsoGroup.current.rotation.z = Math.sin(t * 3) * 0.1;
        torsoGroup.current.scale.setScalar(1 + Math.sin(t * 8) * 0.02);
      }

      // Active arm movements during simulation
      if (leftArmGroup.current) {
        leftArmGroup.current.rotation.x = Math.sin(t * 5) * 0.6;
        leftArmGroup.current.rotation.z = Math.sin(t * 3) * 0.3;
      }
      if (rightArmGroup.current) {
        rightArmGroup.current.rotation.x = Math.sin(t * 5 + Math.PI) * 0.6;
        rightArmGroup.current.rotation.z = Math.sin(t * 3 + Math.PI) * 0.3;
      }

      // Leg movements during simulation
      if (leftLegGroup.current) {
        leftLegGroup.current.rotation.x = Math.sin(t * 4) * 0.2;
      }
      if (rightLegGroup.current) {
        rightLegGroup.current.rotation.x = Math.sin(t * 4 + Math.PI) * 0.2;
      }

      // Whole body pulsing effect
      if (group.current) {
        group.current.scale.setScalar(1.6 + Math.sin(t * 10) * 0.05);
      }
    } else {
      // Subtle idle animations
      if (leftArmGroup.current) {
        leftArmGroup.current.rotation.x = Math.sin(t * 1.5) * 0.1;
      }
      if (rightArmGroup.current) {
        rightArmGroup.current.rotation.x = Math.sin(t * 1.5 + Math.PI) * 0.1;
      }

      if (headGroup.current) {
        headGroup.current.rotation.y = Math.sin(t * 0.8) * 0.05;
      }
    }
  });

  // Enhanced materials with more realistic properties
  const headMaterial = new THREE.MeshPhysicalMaterial({
    color: '#e8e8e8',
    metalness: 0.3,
    roughness: 0.1,
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    reflectivity: 0.9
  });

  const torsoMaterial = new THREE.MeshPhysicalMaterial({
    color: '#c0c0c0',
    metalness: 0.7,
    roughness: 0.2,
    clearcoat: 0.5,
    reflectivity: 0.8
  });

  const limbMaterial = new THREE.MeshPhysicalMaterial({
    color: '#a8a8a8',
    metalness: 0.8,
    roughness: 0.3,
    reflectivity: 0.7
  });

  const jointMaterial = new THREE.MeshPhysicalMaterial({
    color: '#404040',
    metalness: 0.9,
    roughness: 0.1,
    reflectivity: 0.9
  });

  return (
    <group ref={group} dispose={null} scale={1.6} position={[0, -1.6, 0]}>
      {/* Head with more detail */}
      <group ref={headGroup} position={[0, 2.1, 0]}>
        <mesh>
          <boxGeometry args={[0.65, 0.65, 0.65]} />
          <primitive object={headMaterial} />
        </mesh>
        {/* Eyes */}
        <mesh position={[-0.15, 0.1, 0.33]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00ff88" />
        </mesh>
        <mesh position={[0.15, 0.1, 0.33]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#00ff88" />
        </mesh>
        {/* Antenna */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3]} />
          <primitive object={jointMaterial} />
        </mesh>
        <mesh position={[0, 0.55, 0]}>
          <sphereGeometry args={[0.05]} />
          <meshBasicMaterial color="#ff4400" />
        </mesh>
      </group>
      
      {/* Enhanced Torso */}
      <group ref={torsoGroup} position={[0, 1.2, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 1.4, 0.6]} />
          <primitive object={torsoMaterial} />
        </mesh>
        {/* Chest panel */}
        <mesh position={[0, 0.2, 0.31]}>
          <boxGeometry args={[0.6, 0.8, 0.02]} />
          <primitive object={jointMaterial} />
        </mesh>
        {/* Core light */}
        <mesh position={[0, 0, 0.32]}>
          <circleGeometry args={[0.1, 16]} />
          <meshBasicMaterial color="#0088ff" />
        </mesh>
      </group>

      {/* Enhanced Left Arm */}
      <group ref={leftArmGroup} position={[-0.65, 1.8, 0]}>
        {/* Shoulder joint */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.15]} />
          <primitive object={jointMaterial} />
        </mesh>
        {/* Upper arm */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        {/* Elbow joint */}
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.12]} />
          <primitive object={jointMaterial} />
        </mesh>
        {/* Forearm */}
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -1.25, 0]}>
          <boxGeometry args={[0.2, 0.15, 0.08]} />
          <primitive object={jointMaterial} />
        </mesh>
      </group>

      {/* Enhanced Right Arm */}
      <group ref={rightArmGroup} position={[0.65, 1.8, 0]}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.15]} />
          <primitive object={jointMaterial} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <sphereGeometry args={[0.12]} />
          <primitive object={jointMaterial} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.1, 0.12, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        <mesh position={[0, -1.25, 0]}>
          <boxGeometry args={[0.2, 0.15, 0.08]} />
          <primitive object={jointMaterial} />
        </mesh>
      </group>
      
      {/* Enhanced Left Leg */}
      <group ref={leftLegGroup} position={[-0.3, 0.5, 0]}>
        {/* Hip joint */}
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.12]} />
          <primitive object={jointMaterial} />
        </mesh>
        {/* Thigh */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.18, 0.8]} />
          <primitive object={limbMaterial} />
        </mesh>
        {/* Knee joint */}
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.1]} />
          <primitive object={jointMaterial} />
        </mesh>
        {/* Shin */}
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        {/* Foot */}
        <mesh position={[0, -1.1, 0.1]}>
          <boxGeometry args={[0.25, 0.1, 0.4]} />
          <primitive object={jointMaterial} />
        </mesh>
      </group>

      {/* Enhanced Right Leg */}
      <group ref={rightLegGroup} position={[0.3, 0.5, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <sphereGeometry args={[0.12]} />
          <primitive object={jointMaterial} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.18, 0.8]} />
          <primitive object={limbMaterial} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.1]} />
          <primitive object={jointMaterial} />
        </mesh>
        <mesh position={[0, -0.7, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.6]} />
          <primitive object={limbMaterial} />
        </mesh>
        <mesh position={[0, -1.1, 0.1]}>
          <boxGeometry args={[0.25, 0.1, 0.4]} />
          <primitive object={jointMaterial} />
        </mesh>
      </group>

      {/* Simulation effect particles */}
      {isSimulating && (
        <group>
          {[...Array(12)].map((_, i) => (
            <mesh key={i} position={[
              Math.sin(i * Math.PI / 6) * 2,
              Math.cos(i * Math.PI / 6) * 1.5,
              Math.sin(i * Math.PI / 3) * 1
            ]}>
              <sphereGeometry args={[0.05]} />
              <meshBasicMaterial 
                color={`hsl(${180 + i * 30}, 100%, 60%)`}
                transparent
                opacity={0.8}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

interface BodyModelProps {
  isSimulating?: boolean;
}

const BodyModel = ({ isSimulating = false }: BodyModelProps) => {
  return <RobotModel isSimulating={isSimulating} />;
};

export default BodyModel;
