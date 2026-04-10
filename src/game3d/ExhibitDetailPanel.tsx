import { motion, AnimatePresence } from 'framer-motion';
import { Exhibit3D } from './types';

interface ExhibitDetailPanelProps {
  exhibit: Exhibit3D | null;
  onClose: () => void;
}

export default function ExhibitDetailPanel({ exhibit, onClose }: ExhibitDetailPanelProps) {
  return (
    <AnimatePresence>
      {exhibit && (
        <motion.div
          key={exhibit.id}
          initial={{ opacity: 0, x: 100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.9 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-0 top-0 bottom-0 z-30 w-[400px] flex flex-col"
        >
          {/* Background with blur */}
          <div className="absolute inset-0 bg-gradient-to-l from-[hsl(30,20%,8%)] via-[hsl(30,15%,10%)/0.97] to-[hsl(30,15%,12%)/0.9] backdrop-blur-md" />

          {/* Content */}
          <div className="relative z-10 flex flex-col h-full p-8">
            {/* Close button */}
            <button
              onClick={onClose}
              className="self-end mb-6 w-10 h-10 rounded-full border border-[hsl(38,70%,55%)]/30 flex items-center justify-center text-[hsl(40,30%,90%)] hover:bg-[hsl(38,70%,55%)]/10 transition-colors"
            >
              ✕
            </button>

            {/* Gold accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="h-0.5 w-full bg-gradient-to-r from-[hsl(35,60%,35%)] via-[hsl(38,70%,55%)] to-[hsl(35,60%,35%)] mb-8 origin-left"
            />

            {/* Category & Year */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-4xl">{exhibit.icon}</span>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[hsl(38,70%,55%)] font-[Cinzel]">
                  {exhibit.category}
                </p>
                <p className="text-xs text-[hsl(30,15%,55%)]">{exhibit.year}</p>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-[Cinzel] font-bold text-[hsl(40,30%,90%)] leading-tight mb-3"
            >
              {exhibit.name}
            </motion.h2>

            {/* Artist */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-sm text-[hsl(38,70%,55%)] italic font-[Lora] mb-6"
            >
              by {exhibit.artist}
            </motion.p>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-[hsl(38,70%,55%)]/30 to-transparent mb-6" />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-[hsl(30,15%,55%)] font-[Lora] leading-relaxed flex-1"
            >
              {exhibit.description}
            </motion.p>

            {/* Exhibit color swatch */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 flex items-center gap-3"
            >
              <div
                className="w-8 h-8 rounded-full border-2 border-[hsl(38,70%,55%)]/30"
                style={{ backgroundColor: exhibit.color }}
              />
              <span className="text-xs text-[hsl(30,15%,55%)]">Dominant palette</span>
            </motion.div>

            {/* Back hint */}
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-xs text-[hsl(38,70%,55%)]/50 text-center pt-6 font-[Cinzel]"
            >
              Press ESC or click ✕ to return
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
