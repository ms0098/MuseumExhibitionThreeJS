export interface Exhibit3D {
  id: string;
  name: string;
  description: string;
  position: [number, number, number];
  icon: string;
  category: string;
  year: string;
  artist: string;
  color: string;
}

export type CameraMode = 'topdown' | 'thirdperson';

export type Direction = 'up' | 'down' | 'left' | 'right';
