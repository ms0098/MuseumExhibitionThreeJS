import { useRef, useEffect, useCallback, useState } from 'react';
import {
  GameState, Vec2, Exhibit,
  PLAYER_SIZE, WORLD_WIDTH, WORLD_HEIGHT,
} from './types';
import { EXHIBITS } from './exhibits';
import { updatePlayerMovement } from './physics';
import { updateCamera } from './camera';
import { renderGame } from './renderer';

function checkExhibitZone(pos: Vec2): Exhibit | null {
  for (const ex of EXHIBITS) {
    const z = ex.zone;
    if (
      pos.x + PLAYER_SIZE / 2 > z.x &&
      pos.x + PLAYER_SIZE / 2 < z.x + z.width &&
      pos.y + PLAYER_SIZE / 2 > z.y &&
      pos.y + PLAYER_SIZE / 2 < z.y + z.height
    ) {
      return ex;
    }
  }
  return null;
}

export function useGameEngine(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  const stateRef = useRef<GameState>({
    player: {
      position: { x: 600, y: 400 },
      velocity: { x: 0, y: 0 },
      direction: 'down',
      isMoving: false,
      frame: 0,
    },
    camera: {
      position: { x: 600, y: 400 },
      zoom: 1.5,
      targetPosition: { x: 600, y: 400 },
      targetZoom: 1.5,
    },
    activeExhibit: null,
    keys: new Set(),
  });

  const [activeExhibit, setActiveExhibit] = useState<Exhibit | null>(null);
  const [playerPos, setPlayerPos] = useState<Vec2>({ x: 600, y: 400 });
  const mapImgRef = useRef<HTMLImageElement | null>(null);
  const charImgRef = useRef<HTMLImageElement | null>(null);
  const frameRef = useRef(0);
  const animFrameRef = useRef(0);
  const touchDirRef = useRef<Vec2>({ x: 0, y: 0 });
  const clickTargetRef = useRef<Vec2 | null>(null);

  // Load images
  useEffect(() => {
    const mapImg = new Image();
    mapImg.src = '/images/arena-map.png';
    mapImgRef.current = mapImg;
    const charImg = new Image();
    charImg.src = '/images/character.png';
    charImgRef.current = charImg;
  }, []);

  // Key handlers
  useEffect(() => {
    const onDown = (e: KeyboardEvent) => {
      stateRef.current.keys.add(e.key.toLowerCase());
      clickTargetRef.current = null; // cancel click-to-move on key press
    };
    const onUp = (e: KeyboardEvent) => {
      stateRef.current.keys.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  // Click-to-move
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const onClick = (e: MouseEvent) => {
      const s = stateRef.current;
      const { camera } = s;
      const rect = canvas.getBoundingClientRect();
      const cx = rect.width / 2 - camera.position.x * camera.zoom;
      const cy = rect.height / 2 - camera.position.y * camera.zoom;
      // Account for camera rotation
      const angle = (camera as any).angle || 0;
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      // Reverse rotation around center
      const hw = rect.width / 2, hh = rect.height / 2;
      const cos = Math.cos(-angle), sin = Math.sin(-angle);
      const rx = cos * (mx - hw) - sin * (my - hh) + hw;
      const ry = sin * (mx - hw) + cos * (my - hh) + hh;
      const worldX = (rx - cx) / camera.zoom;
      const worldY = (ry - cy) / camera.zoom;
      clickTargetRef.current = { x: worldX - PLAYER_SIZE / 2, y: worldY - PLAYER_SIZE / 2 };
    };
    canvas.addEventListener('click', onClick);
    return () => canvas.removeEventListener('click', onClick);
  }, [canvasRef]);

  const setTouchDirection = useCallback((dir: Vec2) => {
    touchDirRef.current = dir;
    if (dir.x !== 0 || dir.y !== 0) clickTargetRef.current = null;
  }, []);

  const update = useCallback(() => {
    const s = stateRef.current;
    const { keys, player } = s;

    let dx = 0, dy = 0;

    // Keyboard input
    if (keys.has('w') || keys.has('arrowup')) dy = -1;
    if (keys.has('s') || keys.has('arrowdown')) dy = 1;
    if (keys.has('a') || keys.has('arrowleft')) dx = -1;
    if (keys.has('d') || keys.has('arrowright')) dx = 1;

    // Touch input
    const td = touchDirRef.current;
    if (td.x !== 0 || td.y !== 0) {
      dx = td.x;
      dy = td.y;
    }

    // Click-to-move
    const target = clickTargetRef.current;
    if (target && dx === 0 && dy === 0) {
      const diffX = target.x - player.position.x;
      const diffY = target.y - player.position.y;
      const dist = Math.sqrt(diffX * diffX + diffY * diffY);
      if (dist > 5) {
        dx = diffX / dist;
        dy = diffY / dist;
      } else {
        clickTargetRef.current = null;
      }
    }

    updatePlayerMovement(player, dx, dy);

    // Animation frame
    frameRef.current++;
    if (frameRef.current % 8 === 0) {
      player.frame = (player.frame + 1) % 4;
    }

    // Camera with cinematic transitions
    const exhibit = checkExhibitZone(player.position);
    if (exhibit !== s.activeExhibit) {
      s.activeExhibit = exhibit;
      setActiveExhibit(exhibit);
    }
    updateCamera(s.camera, player, s.activeExhibit);

    setPlayerPos({ x: player.position.x, y: player.position.y });
  }, []);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    renderGame(ctx, stateRef.current, mapImgRef.current, charImgRef.current, frameRef.current);
  }, [canvasRef]);

  // Game loop
  useEffect(() => {
    let running = true;
    const loop = () => {
      if (!running) return;
      update();
      render();
      animFrameRef.current = requestAnimationFrame(loop);
    };
    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [update, render]);

  // Resize
  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [canvasRef]);

  return { activeExhibit, playerPos, stateRef, setTouchDirection };
}
