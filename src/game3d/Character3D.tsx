import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Direction } from './types';

interface Character3DProps {
  positionRef: React.MutableRefObject<THREE.Vector3>;
  directionRef: React.MutableRefObject<Direction>;
  isMovingRef: React.MutableRefObject<boolean>;
  frameRef: React.MutableRefObject<number>;
  update: (delta: number) => void;
}

const DIR_ANGLES: Record<Direction, number> = {
  down: 0,
  left: Math.PI / 2,
  up: Math.PI,
  right: -Math.PI / 2,
};

export default function Character3D({
  positionRef,
  directionRef,
  isMovingRef,
  frameRef,
  update,
}: Character3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();

  useFrame((_, delta) => {
    update(delta);

    const group = groupRef.current;
    if (!group) return;

    group.position.copy(positionRef.current);
    group.position.y = 0;

    // Rotate character to face movement direction
    const targetAngle = DIR_ANGLES[directionRef.current];
    const currentAngle = group.rotation.y;
    let diff = targetAngle - currentAngle;
    // Normalize angle difference
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    group.rotation.y += diff * 0.15;

    // Walking animation - swing legs and arms
    const walkSpeed = 8;
    const walkAmplitude = 0.5;
    const time = frameRef.current;

    if (isMovingRef.current) {
      const swing = Math.sin(time * walkSpeed) * walkAmplitude;
      if (leftLegRef.current) leftLegRef.current.rotation.x = swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -swing * 0.7;
      if (rightArmRef.current) rightArmRef.current.rotation.x = swing * 0.7;
    } else {
      if (leftLegRef.current) leftLegRef.current.rotation.x *= 0.9;
      if (rightLegRef.current) rightLegRef.current.rotation.x *= 0.9;
      if (leftArmRef.current) leftArmRef.current.rotation.x *= 0.9;
      if (rightArmRef.current) rightArmRef.current.rotation.x *= 0.9;
    }
  });

  // Blue suit character matching the reference
  const suitColor = '#3B5998';
  const skinColor = '#E8C4A0';
  const hairColor = '#5C3317';
  const shoeColor = '#1a1a1a';

  return (
    <group ref={groupRef}>
      {/* Shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <circleGeometry args={[0.4, 16]} />
        <meshBasicMaterial color="black" transparent opacity={0.3} />
      </mesh>

      {/* Legs */}
      <group position={[-0.12, 0.45, 0]}>
        <mesh ref={leftLegRef} position={[0, 0, 0]}>
          {/* Leg pivot at hip */}
          <group position={[0, -0.2, 0]}>
            <mesh>
              <capsuleGeometry args={[0.08, 0.3, 4, 8]} />
              <meshStandardMaterial color={suitColor} roughness={0.7} />
            </mesh>
            {/* Shoe */}
            <mesh position={[0, -0.22, 0.04]}>
              <boxGeometry args={[0.1, 0.06, 0.16]} />
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </mesh>
          </group>
        </mesh>
      </group>
      <group position={[0.12, 0.45, 0]}>
        <mesh ref={rightLegRef} position={[0, 0, 0]}>
          <group position={[0, -0.2, 0]}>
            <mesh>
              <capsuleGeometry args={[0.08, 0.3, 4, 8]} />
              <meshStandardMaterial color={suitColor} roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.22, 0.04]}>
              <boxGeometry args={[0.1, 0.06, 0.16]} />
              <meshStandardMaterial color={shoeColor} roughness={0.5} />
            </mesh>
          </group>
        </mesh>
      </group>

      {/* Torso / Suit jacket */}
      <mesh position={[0, 0.9, 0]}>
        <capsuleGeometry args={[0.2, 0.35, 4, 8]} />
        <meshStandardMaterial color={suitColor} roughness={0.6} />
      </mesh>

      {/* Suit collar / tie area */}
      <mesh position={[0, 1.05, 0.15]}>
        <boxGeometry args={[0.08, 0.15, 0.05]} />
        <meshStandardMaterial color="#8B0000" roughness={0.5} />
      </mesh>

      {/* Arms */}
      <group position={[-0.28, 1.0, 0]}>
        <mesh ref={leftArmRef}>
          <group position={[0, -0.2, 0]}>
            <mesh>
              <capsuleGeometry args={[0.06, 0.3, 4, 8]} />
              <meshStandardMaterial color={suitColor} roughness={0.7} />
            </mesh>
            {/* Hand */}
            <mesh position={[0, -0.22, 0]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color={skinColor} roughness={0.8} />
            </mesh>
          </group>
        </mesh>
      </group>
      <group position={[0.28, 1.0, 0]}>
        <mesh ref={rightArmRef}>
          <group position={[0, -0.2, 0]}>
            <mesh>
              <capsuleGeometry args={[0.06, 0.3, 4, 8]} />
              <meshStandardMaterial color={suitColor} roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.22, 0]}>
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshStandardMaterial color={skinColor} roughness={0.8} />
            </mesh>
          </group>
        </mesh>
      </group>

      {/* Head */}
      <mesh position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={skinColor} roughness={0.8} />
      </mesh>

      {/* Hair */}
      <mesh position={[0, 1.45, -0.02]}>
        <sphereGeometry args={[0.14, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={hairColor} roughness={0.9} />
      </mesh>

      {/* Glasses */}
      <mesh position={[0, 1.37, 0.14]}>
        <boxGeometry args={[0.22, 0.04, 0.02]} />
        <meshStandardMaterial color="#333" roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}
