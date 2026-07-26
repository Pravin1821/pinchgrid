import React from 'react';
import { motion } from 'framer-motion';

interface CursorProps {
  x: number;
  y: number;
  pinchDetected: boolean;
}

export const Cursor: React.FC<CursorProps> = ({ x, y, pinchDetected }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-[100] overflow-hidden">
      <motion.div
        className="absolute w-8 h-8 rounded-full border-2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
        style={{
          left: `${x * 100}%`,
          top: `${y * 100}%`,
        }}
animate={{
          scale: pinchDetected ? 0.75 : 1,
          borderColor: pinchDetected ? 'var(--success)' : 'var(--accent)',
          boxShadow: pinchDetected
            ? '0 0 20px var(--success), inset 0 0 10px var(--success), 0 0 40px rgba(var(--success-rgb), 0.4)'
            : '0 0 20px var(--accent), inset 0 0 10px var(--accent), 0 0 40px rgba(var(--accent-rgb), 0.4)',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
      >
        {/* Core tracking dot */}
        <motion.div
          className="w-2.5 h-2.5 rounded-full"
animate={{
            backgroundColor: pinchDetected ? 'var(--success)' : 'var(--accent)',
            scale: pinchDetected ? 1.35 : 1,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
        />
        
        {/* Radar-like expansion wave ripple when pinch is held */}
        {pinchDetected && (
          <motion.div
            className="absolute inset-0 rounded-full border border-[var(--success)]"
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.6, repeat: Infinity, ease: 'easeOut' }}
          />
        )}
      </motion.div>
    </div>
  );
};
