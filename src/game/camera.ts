import { CameraState, PlayerState, Exhibit, PLAYER_SIZE, CAMERA_LERP, CAMERA_ZOOM_LERP } from './types';
import { lerp } from './physics';

const EXHIBIT_ZOOM = 2.8;
const DEFAULT_ZOOM = 1.5;

export function updateCamera(camera: CameraState, player: PlayerState, activeExhibit: Exhibit | null) {
  if (activeExhibit) {
    // Cinematic: zoom into exhibit with slight offset for side-view feel
    const ex = activeExhibit.displayPosition;
    camera.targetPosition.x = ex.x;
    camera.targetPosition.y = ex.y - 10;
    camera.targetZoom = EXHIBIT_ZOOM;
  } else {
    camera.targetPosition.x = player.position.x + PLAYER_SIZE / 2;
    camera.targetPosition.y = player.position.y + PLAYER_SIZE / 2;
    camera.targetZoom = DEFAULT_ZOOM;
  }

  // Smooth lerp - use slower lerp during cinematic transitions
  const lerpSpeed = activeExhibit ? CAMERA_LERP * 0.6 : CAMERA_LERP;
  const zoomSpeed = activeExhibit ? CAMERA_ZOOM_LERP * 0.5 : CAMERA_ZOOM_LERP;

  camera.position.x = lerp(camera.position.x, camera.targetPosition.x, lerpSpeed);
  camera.position.y = lerp(camera.position.y, camera.targetPosition.y, lerpSpeed);
  camera.zoom = lerp(camera.zoom, camera.targetZoom, zoomSpeed);

  // Cinematic rotation angle (slight tilt when viewing exhibit)
  if (!('angle' in camera)) {
    (camera as any).angle = 0;
  }
  const targetAngle = activeExhibit ? -0.03 : 0;
  (camera as any).angle = lerp((camera as any).angle || 0, targetAngle, 0.03);
}
