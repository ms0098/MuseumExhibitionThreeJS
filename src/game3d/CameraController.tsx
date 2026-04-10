import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CameraMode } from './types';
import { Exhibit3D } from './types';

interface CameraControllerProps {
  playerPosition: React.MutableRefObject<THREE.Vector3>;
  mode: CameraMode;
  activeExhibit: Exhibit3D | null;
  orbitEnabled: boolean;
}

export default function CameraController({ playerPosition, mode, activeExhibit, orbitEnabled }: CameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3());
  const targetLookAt = useRef(new THREE.Vector3());
  const currentLookAt = useRef(new THREE.Vector3());
  const controlsRef = useRef<any>(null);

  useEffect(() => {
    currentLookAt.current.copy(playerPosition.current);
  }, []);

  useFrame((_, delta) => {
    // When orbit controls are active, let them handle the camera
    if (orbitEnabled && !activeExhibit) {
      // Update orbit target to follow player
      if (controlsRef.current) {
        const pp = playerPosition.current;
        controlsRef.current.target.lerp(new THREE.Vector3(pp.x, 0, pp.z), delta * 2);
        controlsRef.current.update();
      }
      return;
    }

    const lerpFactor = Math.min(1, delta * 3);
    const pp = playerPosition.current;

    if (mode === 'thirdperson') {
      if (activeExhibit) {
        const [ex, , ez] = activeExhibit.position;
        targetPos.current.set(ex - 4, 3.5, ez + 5);
        targetLookAt.current.set(ex, 1.5, ez);
      } else {
        targetPos.current.set(pp.x - 2, 4, pp.z + 6);
        targetLookAt.current.set(pp.x, 1, pp.z);
      }
    } else {
      targetPos.current.set(pp.x + 8, 18, pp.z + 12);
      targetLookAt.current.set(pp.x, 0, pp.z);
    }

    camera.position.lerp(targetPos.current, lerpFactor);
    currentLookAt.current.lerp(targetLookAt.current, lerpFactor);
    camera.lookAt(currentLookAt.current);
  });

  return orbitEnabled && !activeExhibit ? (
    <OrbitControls
      ref={controlsRef}
      enablePan={true}
      enableZoom={true}
      enableRotate={true}
      minDistance={5}
      maxDistance={40}
      maxPolarAngle={Math.PI / 2.2}
      minPolarAngle={0.2}
      zoomSpeed={0.8}
      panSpeed={0.5}
    />
  ) : null;
}
