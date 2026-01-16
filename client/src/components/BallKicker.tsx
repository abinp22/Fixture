import { motion, useAnimation, PanInfo } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import ballImg from '@assets/generated_images/realistic_soccer_ball.png';
import confetti from 'canvas-confetti';

interface BallKickerProps {
  onKick: () => void;
  disabled: boolean;
}

export function BallKicker({ onKick, disabled }: BallKickerProps) {
  const controls = useAnimation();
  const [isKicking, setIsKicking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset ball position
  const resetBall = async () => {
    setIsKicking(false);
    await controls.start({
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.5, type: 'spring' }
    });
  };

  const handleDragEnd = async (_: any, info: PanInfo) => {
    if (disabled || isKicking) return;

    // Detect if kick is strong enough or upward
    const isStrongKick = info.velocity.y < -100 || info.offset.y < -100;

    if (isStrongKick) {
      triggerKick();
    } else {
      // Return to center if not a kick
      controls.start({ x: 0, y: 0 });
    }
  };

  const handleClick = () => {
    if (disabled || isKicking) return;
    triggerKick();
  };

  const triggerKick = async () => {
    setIsKicking(true);
    onKick(); // Notify parent immediately so slot animation starts

    // Sound effect could go here
    
    // Confetti burst at impact point (screen centerish)
    // We delay slightly to match the visual impact
    setTimeout(() => {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#00ffff', '#ffffff', '#ffd700'],
            zIndex: 9999
        });
    }, 400);

    // Animate ball flying into the screen (up and smaller)
    await controls.start({
      y: -600, // Fly up
      scale: 0.2, // Get smaller (perspective)
      opacity: 0, // Fade out
      rotate: 720, // Spin
      transition: { duration: 0.8, ease: "easeOut" }
    });

    // Reset after delay
    setTimeout(resetBall, 1500);
  };

  return (
    <div ref={containerRef} className="relative w-full h-64 flex items-end justify-center pb-10 perspective-1000 overflow-hidden">
      
      {/* Interaction Hint */}
      {!isKicking && !disabled && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }}
          className="absolute bottom-32 text-neon-blue font-mono text-sm tracking-widest uppercase animate-pulse pointer-events-none"
        >
          &uarr; DRAG OR CLICK TO KICK &uarr;
        </motion.div>
      )}

      {disabled && (
        <div className="absolute bottom-32 text-muted-foreground font-mono text-xs tracking-widest uppercase pointer-events-none">
          DRAW COMPLETE
        </div>
      )}

      {/* The Ball */}
      <motion.div
        drag={!disabled && !isKicking}
        dragConstraints={containerRef}
        dragElastic={0.2}
        dragSnapToOrigin={true} // If not kicked, snap back
        onDragEnd={handleDragEnd}
        onClick={handleClick}
        animate={controls}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`
          w-32 h-32 md:w-40 md:h-40 rounded-full cursor-grab active:cursor-grabbing shadow-2xl z-50
          ${disabled ? 'opacity-50 grayscale cursor-not-allowed' : ''}
        `}
        style={{ touchAction: 'none' }}
      >
        <img 
            src={ballImg} 
            alt="Kick to Draw" 
            className="w-full h-full object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] pointer-events-none" 
        />
      </motion.div>

      {/* Shadow under ball */}
      {!isKicking && (
        <motion.div 
            className="absolute bottom-8 w-24 h-4 bg-black/60 blur-lg rounded-[100%]"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
        />
      )}
    </div>
  );
}
