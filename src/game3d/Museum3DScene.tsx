import { useState, useCallback, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import MuseumFloor from './MuseumFloor';
import Character3D from './Character3D';
import ExhibitPedestal from './ExhibitPedestal';
import CameraController from './CameraController';
import { useCharacterControls } from './useCharacterControls';
import { EXHIBITS_3D } from './exhibits3d';
import { CameraMode, Exhibit3D } from './types';

const NEAR_DISTANCE = 4;

function SceneContent({
  onExhibitChange,
  onNearExhibitChange,
  nearExhibit,
  activeExhibit,
  cameraMode,
  orbitEnabled,
}: {
  onExhibitChange: (e: Exhibit3D | null) => void;
  onNearExhibitChange: (e: Exhibit3D | null) => void;
  nearExhibit: Exhibit3D | null;
  activeExhibit: Exhibit3D | null;
  cameraMode: CameraMode;
  orbitEnabled: boolean;
}) {
  const { positionRef, directionRef, isMovingRef, frameRef, update } = useCharacterControls();
  const nearExhibitRef = useRef<Exhibit3D | null>(null);

  const wrappedUpdate = useCallback(
    (delta: number) => {
      // Allow movement in both topdown AND thirdperson (unless focused on exhibit)
      if (cameraMode === 'thirdperson' && activeExhibit) return;
      update(delta);

      const pos = positionRef.current;
      let nearest: Exhibit3D | null = null;
      let minDist = NEAR_DISTANCE;

      for (const ex of EXHIBITS_3D) {
        const dx = pos.x - ex.position[0];
        const dz = pos.z - ex.position[2];
        const dist = Math.sqrt(dx * dx + dz * dz);
        if (dist < minDist) {
          minDist = dist;
          nearest = ex;
        }
      }

      if (nearest !== nearExhibitRef.current) {
        nearExhibitRef.current = nearest;
        onNearExhibitChange(nearest);
      }
    },
    [update, positionRef, cameraMode, activeExhibit, onNearExhibitChange]
  );

  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={2.0}
        color="#FFE4B5"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <hemisphereLight args={['#FFF5E0', '#8B7355', 0.8]} />
      <pointLight position={[0, 4, 0]} intensity={1.5} color="#DAA520" distance={30} />
      {/* Spot lights on exhibits */}
      {EXHIBITS_3D.map((ex) => (
        <pointLight
          key={`light-${ex.id}`}
          position={[ex.position[0], 4, ex.position[2]]}
          intensity={0.8}
          color="#FFF5E0"
          distance={8}
        />
      ))}

      <MuseumFloor />

      <Suspense fallback={null}>
        <Character3D
          positionRef={positionRef}
          directionRef={directionRef}
          isMovingRef={isMovingRef}
          frameRef={frameRef}
          update={wrappedUpdate}
        />
      </Suspense>

      {EXHIBITS_3D.map((ex) => (
        <ExhibitPedestal
          key={ex.id}
          exhibit={ex}
          isNear={nearExhibit?.id === ex.id}
          isActive={activeExhibit?.id === ex.id}
          onViewDetails={() => onExhibitChange(ex)}
        />
      ))}

      <CameraController
        playerPosition={positionRef}
        mode={cameraMode}
        activeExhibit={activeExhibit}
        orbitEnabled={orbitEnabled}
      />
    </>
  );
}

interface Museum3DSceneProps {
  activeExhibit: Exhibit3D | null;
  nearExhibit: Exhibit3D | null;
  cameraMode: CameraMode;
  orbitEnabled: boolean;
  onActiveExhibitChange: (e: Exhibit3D | null) => void;
  onNearExhibitChange: (e: Exhibit3D | null) => void;
}

export default function Museum3DScene({
  activeExhibit,
  nearExhibit,
  cameraMode,
  orbitEnabled,
  onActiveExhibitChange,
  onNearExhibitChange,
}: Museum3DSceneProps) {
  return (
    <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
      <Canvas
        shadows
        camera={{ position: [5, 20, 20], fov: 50, near: 0.1, far: 200 }}
      >
        <color attach="background" args={['#2a1f14']} />
        <SceneContent
          onExhibitChange={onActiveExhibitChange}
          onNearExhibitChange={onNearExhibitChange}
          nearExhibit={nearExhibit}
          activeExhibit={activeExhibit}
          cameraMode={cameraMode}
          orbitEnabled={orbitEnabled}
        />
      </Canvas>
    </div>
  );
}
