export interface Vec2 {
  x: number;
  y: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Exhibit {
  id: string;
  name: string;
  description: string;
  zone: Rect;
  displayPosition: Vec2;
  icon: string;
  category: string;
  year: string;
  artist: string;
}

export interface PlayerState {
  position: Vec2;
  velocity: Vec2;
  direction: 'up' | 'down' | 'left' | 'right';
  isMoving: boolean;
  frame: number;
}

export interface CameraState {
  position: Vec2;
  zoom: number;
  targetPosition: Vec2;
  targetZoom: number;
}

export interface GameState {
  player: PlayerState;
  camera: CameraState;
  activeExhibit: Exhibit | null;
  keys: Set<string>;
}

export const WORLD_WIDTH = 1200;
export const WORLD_HEIGHT = 1200;
export const PLAYER_SPEED = 3;
export const PLAYER_SIZE = 32;
export const CAMERA_LERP = 0.08;
export const CAMERA_ZOOM_LERP = 0.05;
