import { motion, AnimatePresence } from 'framer-motion';
import { Exhibit } from '@/game/types';

interface ExhibitPanelProps {
  exhibit: Exhibit | null;
}

const ExhibitPanel = ({ exhibit }: ExhibitPanelProps) => {
  return (
    <AnimatePresence>
      {exhibit && (
        <motion.div
          key={exhibit.id}
          initial={{ opacity: 0, x: 60, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 60, scale: 0.95 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-6 top-1/2 -translate-y-1/2 z-30 w-80 bg-museum-panel border border-gold rounded-lg shadow-warm overflow-hidden"
        >
          {/* Header accent */}
          <div className="h-1 w-full bg-gradient-to-r from-gold-dark via-gold to-gold-dark" />

          <div className="p-6 space-y-4">
            {/* Icon & Category */}
            <div className="flex items-center gap-3">
              <span className="text-3xl">{exhibit.icon}</span>
              <div>
                <p className="text-xs uppercase tracking-widest text-gold font-display">
                  {exhibit.category}
                </p>
                <p className="text-xs text-muted-foreground">{exhibit.year}</p>
              </div>
            </div>

            {/* Title */}
            <h2 className="text-xl font-display font-bold text-foreground leading-tight">
              {exhibit.name}
            </h2>

            {/* Artist */}
            <p className="text-sm text-gold italic font-body">
              by {exhibit.artist}
            </p>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

            {/* Description */}
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              {exhibit.description}
            </p>

            {/* Interaction hint */}
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-xs text-gold/60 text-center pt-2 font-display"
            >
              Walk away to close
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExhibitPanel;
