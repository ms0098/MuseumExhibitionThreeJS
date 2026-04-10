import * as THREE from 'three';

export interface AABB {
  minX: number; maxX: number;
  minZ: number; maxZ: number;
}

// Museum walls (outer boundary + interior walls creating corridors)
export const WALL_COLLIDERS: AABB[] = [
  // Outer walls (thick so player can't escape)
  { minX: -16.5, maxX: 16.5, minZ: -16.5, maxZ: -15.5 }, // North
  { minX: -16.5, maxX: 16.5, minZ: 15.5, maxZ: 16.5 },   // South
  { minX: -16.5, maxX: -15.5, minZ: -16.5, maxZ: 16.5 },  // West
  { minX: 15.5, maxX: 16.5, minZ: -16.5, maxZ: 16.5 },    // East

  // Interior walls creating rooms/corridors
  // Horizontal wall from west to center-left (with gap)
  { minX: -15.5, maxX: -3, minZ: -5.25, maxZ: -4.75 },
  // Horizontal wall from center-right to east (with gap)
  { minX: 3, maxX: 15.5, minZ: -5.25, maxZ: -4.75 },
  // Horizontal wall bottom section
  { minX: -15.5, maxX: -3, minZ: 4.75, maxZ: 5.25 },
  { minX: 3, maxX: 15.5, minZ: 4.75, maxZ: 5.25 },

  // Vertical divider left wing
  { minX: -4.25, maxX: -3.75, minZ: -15.5, maxZ: -8 },
  { minX: -4.25, maxX: -3.75, minZ: -2, maxZ: 2 },
  { minX: -4.25, maxX: -3.75, minZ: 8, maxZ: 15.5 },

  // Vertical divider right wing
  { minX: 3.75, maxX: 4.25, minZ: -15.5, maxZ: -8 },
  { minX: 3.75, maxX: 4.25, minZ: -2, maxZ: 2 },
  { minX: 3.75, maxX: 4.25, minZ: 8, maxZ: 15.5 },
];

// Generate exhibit colliders from exhibit positions
export function getExhibitCollider(pos: [number, number, number]): AABB {
  const halfSize = 1.2; // pedestal is 1.8 wide, add margin
  return {
    minX: pos[0] - halfSize,
    maxX: pos[0] + halfSize,
    minZ: pos[2] - halfSize,
    maxZ: pos[2] + halfSize,
  };
}

const PLAYER_RADIUS = 0.35;

export function resolveCollisions(
  pos: THREE.Vector3,
  colliders: AABB[]
): void {
  for (const box of colliders) {
    // Check if player circle overlaps AABB
    const closestX = Math.max(box.minX, Math.min(pos.x, box.maxX));
    const closestZ = Math.max(box.minZ, Math.min(pos.z, box.maxZ));

    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq < PLAYER_RADIUS * PLAYER_RADIUS) {
      const dist = Math.sqrt(distSq);
      if (dist === 0) {
        // Inside the box, push out on the shortest axis
        const pushLeft = pos.x - box.minX;
        const pushRight = box.maxX - pos.x;
        const pushUp = pos.z - box.minZ;
        const pushDown = box.maxZ - pos.z;
        const minPush = Math.min(pushLeft, pushRight, pushUp, pushDown);
        if (minPush === pushLeft) pos.x = box.minX - PLAYER_RADIUS;
        else if (minPush === pushRight) pos.x = box.maxX + PLAYER_RADIUS;
        else if (minPush === pushUp) pos.z = box.minZ - PLAYER_RADIUS;
        else pos.z = box.maxZ + PLAYER_RADIUS;
      } else {
        const overlap = PLAYER_RADIUS - dist;
        pos.x += (dx / dist) * overlap;
        pos.z += (dz / dist) * overlap;
      }
    }
  }
}
