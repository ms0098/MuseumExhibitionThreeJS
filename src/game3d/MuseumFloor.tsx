import * as THREE from 'three';

// Interior wall segment component
function WallSegment({ position, size }: { position: [number, number, number]; size: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color="#6B5B4F" roughness={0.85} />
    </mesh>
  );
}

export default function MuseumFloor() {
  return (
    <group>
      {/* Main floor - solid warm color */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[32, 32]} />
        <meshStandardMaterial color="#A89078" roughness={0.9} />
      </mesh>

      {/* Subtle floor border lines using thin boxes */}
      {[-12, -4, 4, 12].map((v) => (
        <group key={`fline-${v}`}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[v, 0.005, 0]}>
            <planeGeometry args={[0.05, 32]} />
            <meshBasicMaterial color="#8B7D6B" />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, v]}>
            <planeGeometry args={[32, 0.05]} />
            <meshBasicMaterial color="#8B7D6B" />
          </mesh>
        </group>
      ))}

      {/* ===== Outer Walls ===== */}
      {/* North */}
      <mesh position={[0, 2.5, -16]} receiveShadow castShadow>
        <boxGeometry args={[32, 5, 1]} />
        <meshStandardMaterial color="#5C4A3A" roughness={0.9} />
      </mesh>
      {/* South */}
      <mesh position={[0, 2.5, 16]} receiveShadow castShadow>
        <boxGeometry args={[32, 5, 1]} />
        <meshStandardMaterial color="#5C4A3A" roughness={0.9} />
      </mesh>
      {/* East */}
      <mesh position={[16, 2.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[1, 5, 32]} />
        <meshStandardMaterial color="#5C4A3A" roughness={0.9} />
      </mesh>
      {/* West */}
      <mesh position={[-16, 2.5, 0]} receiveShadow castShadow>
        <boxGeometry args={[1, 5, 32]} />
        <meshStandardMaterial color="#5C4A3A" roughness={0.9} />
      </mesh>

      {/* ===== Interior Walls (corridors) ===== */}
      {/* Horizontal walls with gaps for doorways */}
      {/* Top corridor wall - left segment */}
      <WallSegment position={[-9.25, 1.5, -5]} size={[12.5, 3, 0.5]} />
      {/* Top corridor wall - right segment */}
      <WallSegment position={[9.25, 1.5, -5]} size={[12.5, 3, 0.5]} />
      {/* Bottom corridor wall - left segment */}
      <WallSegment position={[-9.25, 1.5, 5]} size={[12.5, 3, 0.5]} />
      {/* Bottom corridor wall - right segment */}
      <WallSegment position={[9.25, 1.5, 5]} size={[12.5, 3, 0.5]} />

      {/* Vertical dividers - left wing */}
      <WallSegment position={[-4, 1.5, -11.75]} size={[0.5, 3, 7.5]} />
      <WallSegment position={[-4, 1.5, 0]} size={[0.5, 3, 4]} />
      <WallSegment position={[-4, 1.5, 11.75]} size={[0.5, 3, 7.5]} />

      {/* Vertical dividers - right wing */}
      <WallSegment position={[4, 1.5, -11.75]} size={[0.5, 3, 7.5]} />
      <WallSegment position={[4, 1.5, 0]} size={[0.5, 3, 4]} />
      <WallSegment position={[4, 1.5, 11.75]} size={[0.5, 3, 7.5]} />

      {/* ===== Doorway arches (decorative top pieces) ===== */}
      {[
        [0, 3.2, -5] as [number, number, number],
        [0, 3.2, 5] as [number, number, number],
        [-4, 3.2, -5] as [number, number, number],
        [-4, 3.2, 5] as [number, number, number],
        [4, 3.2, -5] as [number, number, number],
        [4, 3.2, 5] as [number, number, number],
      ].map((pos, i) => (
        <mesh key={`arch-${i}`} position={pos}>
          <boxGeometry args={[6.2, 0.4, 0.6]} />
          <meshStandardMaterial color="#7B6B5A" roughness={0.7} />
        </mesh>
      ))}

      {/* ===== Columns at corridor intersections ===== */}
      {[
        [-3.5, -5], [3.5, -5], [-3.5, 5], [3.5, 5],
        [-3.5, -8], [3.5, -8], [-3.5, 8], [3.5, 8],
        [-3.5, 2], [3.5, 2], [-3.5, -2], [3.5, -2],
      ].map(([x, z], i) => (
        <group key={`col-${i}`} position={[x, 0, z]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.25, 0.3, 3, 12]} />
            <meshStandardMaterial color="#D4C5A9" roughness={0.6} />
          </mesh>
          <mesh position={[0, 3.1, 0]}>
            <cylinderGeometry args={[0.4, 0.25, 0.2, 12]} />
            <meshStandardMaterial color="#D4C5A9" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.1, 0]}>
            <cylinderGeometry args={[0.3, 0.35, 0.2, 12]} />
            <meshStandardMaterial color="#D4C5A9" roughness={0.6} />
          </mesh>
        </group>
      ))}

      {/* No ceiling - removed for top-down visibility */}
    </group>
  );
}
