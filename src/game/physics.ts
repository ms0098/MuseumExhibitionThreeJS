import { Vec2, PlayerState, PLAYER_SPEED, PLAYER_SIZE, WORLD_WIDTH, WORLD_HEIGHT } from './types';
import { WALLS } from './exhibits';

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function rectCollision(
  px: number, py: number, ps: number,
  rx: number, ry: number, rw: number, rh: number,
) {
  return px < rx + rw && px + ps > rx && py < ry + rh && py + ps > ry;
}

export function updatePlayerMovement(player: PlayerState, dx: number, dy: number) {
  // Normalize diagonal
  if (dx !== 0 && dy !== 0) {
    const inv = 1 / Math.SQRT2;
    dx *= inv;
    dy *= inv;
  }

  player.isMoving = dx !== 0 || dy !== 0;
  if (player.isMoving) {
    if (Math.abs(dx) > Math.abs(dy)) {
      player.direction = dx > 0 ? 'right' : 'left';
    } else {
      player.direction = dy > 0 ? 'down' : 'up';
    }
  }

  player.velocity.x = lerp(player.velocity.x, dx * PLAYER_SPEED, 0.2);
  player.velocity.y = lerp(player.velocity.y, dy * PLAYER_SPEED, 0.2);

  const newX = player.position.x + player.velocity.x;
  const newY = player.position.y + player.velocity.y;

  let canMoveX = true;
  let canMoveY = true;
  const ps = PLAYER_SIZE * 0.6;
  const offset = (PLAYER_SIZE - ps) / 2;

  for (const w of WALLS) {
    if (rectCollision(newX + offset, player.position.y + offset, ps, w.x, w.y, w.w, w.h)) canMoveX = false;
    if (rectCollision(player.position.x + offset, newY + offset, ps, w.x, w.y, w.w, w.h)) canMoveY = false;
  }

  if (canMoveX) player.position.x = Math.max(0, Math.min(WORLD_WIDTH - PLAYER_SIZE, newX));
  if (canMoveY) player.position.y = Math.max(0, Math.min(WORLD_HEIGHT - PLAYER_SIZE, newY));
}
