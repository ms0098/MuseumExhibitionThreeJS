import { motion } from 'framer-motion';
import { Vec2, WORLD_WIDTH, WORLD_HEIGHT, PLAYER_SIZE } from '@/game/types';
import { EXHIBITS } from '@/game/exhibits';

interface GameHUDProps {
  playerPos: Vec2;
}

const GameHUD = ({ playerPos }: GameHUDProps) => {
  const minimapSize = 140;
  const scale = minimapSize / WORLD_WIDTH;

  return (
    <>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-20"
      >
        <h1 className="text-lg font-display font-bold text-gold tracking-[0.3em] uppercase drop-shadow-lg">
          Museum of Wonders
        </h1>
      </motion.div>

      {/* Controls hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1"
      >
        {['W', 'A', 'S', 'D'].map((key) => (
          <div
            key={key}
            className="w-8 h-8 rounded bg-museum-panel border border-gold/30 flex items-center justify-center text-xs font-display text-gold/70"
          >
            {key}
          </div>
        ))}
        <span className="text-xs text-muted-foreground self-center ml-2 font-body">
          to move
        </span>
      </motion.div>

      {/* Minimap */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="fixed bottom-6 right-6 z-20 rounded-lg overflow-hidden border border-gold/30 shadow-warm"
        style={{ width: minimapSize, height: minimapSize }}
      >
        <div className="w-full h-full bg-museum-panel/90 relative">
          {/* Exhibit dots */}
          {EXHIBITS.map((ex) => (
            <div
              key={ex.id}
              className="absolute w-2 h-2 rounded-full bg-gold/50"
              style={{
                left: (ex.displayPosition.x * scale) - 4,
                top: (ex.displayPosition.y * scale) - 4,
              }}
            />
          ))}
          {/* Player dot */}
          <div
            className="absolute w-2.5 h-2.5 rounded-full bg-accent shadow-gold"
            style={{
              left: ((playerPos.x + PLAYER_SIZE / 2) * scale) - 5,
              top: ((playerPos.y + PLAYER_SIZE / 2) * scale) - 5,
              transition: 'left 0.1s, top 0.1s',
            }}
          />
          {/* Border frame */}
          <div
            className="absolute inset-0 border border-gold/20 rounded-lg"
            style={{
              background: `linear-gradient(135deg, 
                rgba(218,165,32,0.05) 0%, 
                transparent 50%, 
                rgba(218,165,32,0.05) 100%)`,
            }}
          />
        </div>
      </motion.div>
    </>
  );
};

export default GameHUD;
