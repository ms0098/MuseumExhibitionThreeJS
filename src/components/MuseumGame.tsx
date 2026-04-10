import { useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import Museum3DScene from '@/game3d/Museum3DScene';
import ExhibitDetailPanel from '@/game3d/ExhibitDetailPanel';
import { CameraMode, Exhibit3D } from '@/game3d/types';
import { EXHIBITS_3D } from '@/game3d/exhibits3d';

const MuseumGame = () => {
  const [activeExhibit, setActiveExhibit] = useState<Exhibit3D | null>(null);
  const [nearExhibit, setNearExhibit] = useState<Exhibit3D | null>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>('topdown');
  const [orbitEnabled, setOrbitEnabled] = useState(false);

  const handleViewDetails = useCallback((exhibit: Exhibit3D | null) => {
    if (exhibit) {
      setActiveExhibit(exhibit);
      setCameraMode('thirdperson');
    }
  }, []);

  const handleClose = useCallback(() => {
    setActiveExhibit(null);
    setCameraMode('topdown');
  }, []);

  const toggleCameraMode = useCallback(() => {
    if (activeExhibit) return; // Don't toggle when viewing exhibit
    setCameraMode((prev) => (prev === 'topdown' ? 'thirdperson' : 'topdown'));
  }, [activeExhibit]);

  // ESC to close, V to toggle camera
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeExhibit) {
        handleClose();
      }
      if (e.key === 'v' || e.key === 'V') {
        toggleCameraMode();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeExhibit, handleClose, toggleCameraMode]);

  const minimapSize = 140;
  const mapRange = 32;
  const toMinimap = (worldVal: number) => ((worldVal + 16) / mapRange) * minimapSize;

  return (
    <div className="fixed inset-0 bg-background overflow-hidden cursor-crosshair">
      <Museum3DScene
        activeExhibit={activeExhibit}
        nearExhibit={nearExhibit}
        cameraMode={cameraMode}
        orbitEnabled={orbitEnabled}
        onActiveExhibitChange={handleViewDetails}
        onNearExhibitChange={setNearExhibit}
      />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <h1 className="text-lg font-display font-bold text-gold tracking-[0.3em] uppercase drop-shadow-lg">
          Museum of Wonders
        </h1>
      </motion.div>

      {/* Camera toggle button */}
      {!activeExhibit && (
        <>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={toggleCameraMode}
            className="fixed top-4 right-4 z-20 px-4 py-2 rounded-lg bg-[hsl(30,20%,15%)] border border-[hsl(38,70%,55%)]/40 text-[hsl(38,70%,55%)] text-sm font-display hover:bg-[hsl(30,20%,20%)] transition-colors flex items-center gap-2"
          >
            <span>{cameraMode === 'topdown' ? '🎥' : '🗺️'}</span>
            <span>{cameraMode === 'topdown' ? '3rd Person' : 'Top Down'}</span>
            <kbd className="text-[10px] opacity-60 ml-1 px-1 py-0.5 rounded bg-[hsl(30,20%,25%)]">V</kbd>
          </motion.button>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            onClick={() => setOrbitEnabled((p) => !p)}
            className={`fixed top-4 left-4 z-20 px-4 py-2 rounded-lg border text-sm font-display transition-colors flex items-center gap-2 ${
              orbitEnabled
                ? 'bg-[hsl(38,70%,55%)] border-[hsl(38,70%,55%)] text-[hsl(30,20%,10%)]'
                : 'bg-[hsl(30,20%,15%)] border-[hsl(38,70%,55%)]/40 text-[hsl(38,70%,55%)] hover:bg-[hsl(30,20%,20%)]'
            }`}
          >
            <span>🖱️</span>
            <span>{orbitEnabled ? 'Orbit On' : 'Orbit Off'}</span>
          </motion.button>
        </>
      )}

      {/* Controls hint */}
      {!activeExhibit && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-1 pointer-events-none"
        >
          {['W', 'A', 'S', 'D'].map((key) => (
            <div
              key={key}
              className="w-8 h-8 rounded bg-[hsl(30,20%,15%)] border border-[hsl(38,70%,55%)]/30 flex items-center justify-center text-xs font-display text-[hsl(38,70%,55%)]/70"
            >
              {key}
            </div>
          ))}
          <span className="text-xs text-muted-foreground self-center ml-2 font-body">
            to move · Walk to exhibits · Press V for camera
          </span>
        </motion.div>
      )}

      {/* Minimap */}
      {!activeExhibit && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="fixed bottom-6 right-6 z-20 rounded-lg overflow-hidden border border-[hsl(38,70%,55%)]/30 shadow-lg pointer-events-none"
          style={{ width: minimapSize, height: minimapSize }}
        >
          <div className="w-full h-full bg-[hsl(30,20%,12%)]/90 relative">
            {EXHIBITS_3D.map((ex) => (
              <div
                key={ex.id}
                className="absolute w-2 h-2 rounded-full bg-[hsl(38,70%,55%)]/50"
                style={{
                  left: toMinimap(ex.position[0]) - 4,
                  top: toMinimap(ex.position[2]) - 4,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Camera mode indicator */}
      {activeExhibit && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-4 left-4 z-20 px-3 py-1.5 rounded-full bg-[hsl(30,20%,15%)] border border-[hsl(38,70%,55%)]/30 text-xs text-[hsl(38,70%,55%)] font-display"
        >
          3D View · Press ESC to return
        </motion.div>
      )}

      {/* Detail panel */}
      <ExhibitDetailPanel exhibit={activeExhibit} onClose={handleClose} />
    </div>
  );
};

export default MuseumGame;
