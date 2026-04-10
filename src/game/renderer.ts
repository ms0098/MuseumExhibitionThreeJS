import { GameState, PLAYER_SIZE, WORLD_WIDTH, WORLD_HEIGHT } from './types';
import { EXHIBITS } from './exhibits';

export function renderGame(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  mapImg: HTMLImageElement | null,
  charImg: HTMLImageElement | null,
  frameCount: number,
) {
  const { camera, player } = state;
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;

  ctx.clearRect(0, 0, w, h);
  ctx.save();

  // Camera transform with cinematic rotation
  const cx = w / 2 - camera.position.x * camera.zoom;
  const cy = h / 2 - camera.position.y * camera.zoom;
  
  ctx.translate(w / 2, h / 2);
  ctx.rotate((camera as any).angle || 0);
  ctx.translate(-w / 2, -h / 2);
  ctx.translate(cx, cy);
  ctx.scale(camera.zoom, camera.zoom);

  // Map background
  if (mapImg?.complete) {
    ctx.drawImage(mapImg, 0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  } else {
    ctx.fillStyle = '#d4a76a';
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
  }

  // Exhibit zones
  for (const ex of EXHIBITS) {
    const z = ex.zone;
    const isActive = state.activeExhibit?.id === ex.id;
    const pulse = isActive
      ? 0.3 + Math.sin(Date.now() / 400) * 0.15
      : 0.15 + Math.sin(Date.now() / 800 + EXHIBITS.indexOf(ex)) * 0.1;

    ctx.fillStyle = isActive
      ? `rgba(218, 165, 32, ${pulse})`
      : `rgba(218, 165, 32, ${pulse})`;
    ctx.strokeStyle = isActive
      ? `rgba(218, 165, 32, 0.8)`
      : `rgba(218, 165, 32, 0.4)`;
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.beginPath();
    ctx.roundRect(z.x, z.y, z.width, z.height, 8);
    ctx.fill();
    ctx.stroke();

    // Exhibit icon
    ctx.font = isActive ? '36px serif' : '28px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ex.icon, ex.displayPosition.x, ex.displayPosition.y - 20);

    // Pedestal
    ctx.fillStyle = '#8B7355';
    ctx.fillRect(z.x + z.width / 2 - 25, z.y + z.height / 2 - 25, 50, 50);
    ctx.strokeStyle = isActive ? '#FFD700' : '#DAA520';
    ctx.lineWidth = isActive ? 3 : 2;
    ctx.strokeRect(z.x + z.width / 2 - 25, z.y + z.height / 2 - 25, 50, 50);

    // Glow ring for active exhibit
    if (isActive) {
      const glowPulse = 0.2 + Math.sin(Date.now() / 300) * 0.15;
      ctx.strokeStyle = `rgba(255, 215, 0, ${glowPulse})`;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(ex.displayPosition.x, ex.displayPosition.y, 45, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Player
  const px = player.position.x;
  const py = player.position.y;

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(px + PLAYER_SIZE / 2, py + PLAYER_SIZE - 2, 12, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (charImg?.complete) {
    ctx.drawImage(charImg, px - 4, py - 16, 40, 56);
  } else {
    // Fallback character
    ctx.fillStyle = '#E8D5B7';
    ctx.beginPath();
    ctx.arc(px + PLAYER_SIZE / 2, py + 10, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(px + 8, py + 18, 16, 18);

    if (player.isMoving) {
      const legOffset = Math.sin(frameCount * 0.3) * 4;
      ctx.fillRect(px + 10, py + 36, 5, 8 + legOffset);
      ctx.fillRect(px + 17, py + 36, 5, 8 - legOffset);
    } else {
      ctx.fillRect(px + 10, py + 36, 5, 8);
      ctx.fillRect(px + 17, py + 36, 5, 8);
    }
  }

  // Direction indicator
  if (player.isMoving) {
    const arrowX = px + PLAYER_SIZE / 2;
    const arrowY = py + PLAYER_SIZE / 2;
    ctx.fillStyle = 'rgba(218, 165, 32, 0.6)';
    ctx.beginPath();
    const angle = { up: -Math.PI / 2, down: Math.PI / 2, left: Math.PI, right: 0 }[player.direction];
    ctx.arc(arrowX + Math.cos(angle) * 20, arrowY + Math.sin(angle) * 20, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Vignette
  const gradient = ctx.createRadialGradient(w / 2, h / 2, w * 0.3, w / 2, h / 2, w * 0.7);
  gradient.addColorStop(0, 'rgba(0,0,0,0)');
  gradient.addColorStop(1, 'rgba(0,0,0,0.4)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);
}
