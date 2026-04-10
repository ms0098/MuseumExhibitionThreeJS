import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { Exhibit3D } from './types';

interface ExhibitPedestalProps {
  exhibit: Exhibit3D;
  isNear: boolean;
  isActive: boolean;
  onViewDetails: () => void;
}

export default function ExhibitPedestal({ exhibit, isNear, isActive, onViewDetails }: ExhibitPedestalProps) {
  const glowRef = useRef<THREE.Mesh>(null);
  const objectRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (glowRef.current) {
      glowRef.current.rotation.y += delta * 0.5;
    }
    if (objectRef.current) {
      if (isActive) {
        objectRef.current.rotation.y += delta * 0.8;
      }
    }
  });

  const [x, , z] = exhibit.position;

  return (
    <group position={[x, 0, z]}>
      {/* Pedestal base */}
      <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.8, 0.8, 1.8]} />
        <meshStandardMaterial color="#8B7355" roughness={0.5} metalness={0.1} />
      </mesh>
      {/* Pedestal top */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <boxGeometry args={[2, 0.1, 2]} />
        <meshStandardMaterial color="#A0926B" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Exhibit object */}
      <group ref={objectRef} position={[0, 1.8, 0]}>
        <mesh castShadow>
          <dodecahedronGeometry args={[0.7, 0]} />
          <meshStandardMaterial
            color={exhibit.color}
            roughness={0.3}
            metalness={0.4}
            emissive={exhibit.color}
            emissiveIntensity={isNear ? 0.3 : 0.1}
          />
        </mesh>
      </group>

      {/* Glow ring when near */}
      {isNear && (
        <mesh ref={glowRef} position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.8, 32]} />
          <meshBasicMaterial color="#DAA520" transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Name label floating above */}
      <Html position={[0, 3.2, 0]} center style={{ pointerEvents: 'none' }}>
        <div className="text-center whitespace-nowrap">
          <span className="text-sm font-bold text-[hsl(38,70%,55%)] drop-shadow-lg" style={{ fontFamily: 'Cinzel, serif' }}>
            {exhibit.icon} {exhibit.name}
          </span>
        </div>
      </Html>

      {/* Action button when near */}
      {isNear && !isActive && (
        <Html position={[0, 2.8, 0]} center>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails();
            }}
            className="px-4 py-2 bg-gradient-to-r from-[hsl(35,60%,35%)] to-[hsl(38,70%,55%)] text-white rounded-lg text-sm font-bold shadow-lg hover:scale-110 transition-transform whitespace-nowrap border border-[hsl(40,80%,70%)]/30"
            style={{ animation: 'pulse 2s infinite' }}
          >
            🔍 View Details
          </button>
        </Html>
      )}
    </group>
  );
}
