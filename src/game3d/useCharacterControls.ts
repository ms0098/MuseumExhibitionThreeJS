import { useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';
import { Direction } from './types';
import { WALL_COLLIDERS, getExhibitCollider, resolveCollisions, AABB } from './collisions';
import { EXHIBITS_3D } from './exhibits3d';

const SPEED = 5;

// Build full collider list once
const ALL_COLLIDERS: AABB[] = [
  ...WALL_COLLIDERS,
  ...EXHIBITS_3D.map((e) => getExhibitCollider(e.position)),
];

export function useCharacterControls() {
  const positionRef = useRef(new THREE.Vector3(0, 0, 10));
  const keysRef = useRef(new Set<string>());
  const directionRef = useRef<Direction>('down');
  const isMovingRef = useRef(false);
  const frameRef = useRef(0);

  useEffect(() => {
    const onDown = (e: KeyboardEvent) => keysRef.current.add(e.key.toLowerCase());
    const onUp = (e: KeyboardEvent) => keysRef.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  const update = useCallback((delta: number) => {
    const keys = keysRef.current;
    let dx = 0, dz = 0;

    if (keys.has('w') || keys.has('arrowup')) dz = -1;
    if (keys.has('s') || keys.has('arrowdown')) dz = 1;
    if (keys.has('a') || keys.has('arrowleft')) dx = -1;
    if (keys.has('d') || keys.has('arrowright')) dx = 1;

    if (dx !== 0 && dz !== 0) {
      const inv = 1 / Math.SQRT2;
      dx *= inv;
      dz *= inv;
    }

    isMovingRef.current = dx !== 0 || dz !== 0;

    if (isMovingRef.current) {
      if (Math.abs(dx) > Math.abs(dz)) {
        directionRef.current = dx > 0 ? 'right' : 'left';
      } else {
        directionRef.current = dz > 0 ? 'down' : 'up';
      }
    }

    const pos = positionRef.current;
    pos.x += dx * SPEED * delta;
    pos.z += dz * SPEED * delta;

    // Resolve collisions against all walls and exhibits
    resolveCollisions(pos, ALL_COLLIDERS);

    if (isMovingRef.current) {
      frameRef.current += delta * 8;
    }
  }, []);

  return { positionRef, directionRef, isMovingRef, frameRef, update };
}
