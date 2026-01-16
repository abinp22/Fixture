import { Team, SLOTS } from '@/lib/tournament-data';
import { motion } from 'framer-motion';
import { Lock, Cpu } from 'lucide-react';

interface SlotMachineProps {
  assignments: Record<string, Team>;
  currentSlotIndex: number;
}

export function SlotMachine({ assignments, currentSlotIndex }: SlotMachineProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-2 md:gap-4 w-full max-w-6xl mx-auto p-2 md:p-4">
      {SLOTS.map((slot, index) => {
        const assignedTeam = assignments[slot];
        const isNext = index === currentSlotIndex;
        
        return (
          <motion.div
            key={slot}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`
              relative h-20 md:h-40 rounded-xl overflow-hidden flex flex-col items-center justify-center text-center p-1 md:p-2
              border transition-all duration-500
              ${assignedTeam 
                ? 'bg-stadium-dark/90 border-neon-gold/50 shadow-[0_0_20px_rgba(255,215,0,0.2)]' 
                : isNext 
                  ? 'bg-stadium-dark/60 border-neon-blue animate-pulse-glow shadow-[0_0_15px_rgba(0,255,255,0.3)]' 
                  : 'bg-stadium-dark/30 border-white/5 opacity-60'
              }
            `}
          >
            {/* Slot Label */}
            <div className={`
              absolute top-1 left-1 md:top-2 md:left-2 text-[10px] md:text-xs font-cyber tracking-widest px-1.5 py-0.5 rounded z-20
              ${assignedTeam ? 'bg-neon-gold text-black' : isNext ? 'bg-neon-blue text-black' : 'bg-white/10 text-muted-foreground'}
            `}>
              {slot}
            </div>

            {/* Content */}
            {assignedTeam ? (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center z-10 w-full h-full"
              >
                {/* Flash Effect on Entry */}
                <motion.div 
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-white z-30 pointer-events-none"
                />

                <h3 className="font-broadcast text-lg md:text-2xl text-white leading-none text-glow-gold break-words w-full px-2">
                  {assignedTeam.name}
                </h3>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center gap-1 md:gap-2 z-10 opacity-50">
                {isNext ? (
                  <>
                     <div className="w-6 h-6 md:w-10 md:h-10 rounded-full border-2 border-dashed border-neon-blue animate-[spin_3s_linear_infinite] flex items-center justify-center">
                        <Cpu className="w-3 h-3 md:w-5 md:h-5 text-neon-blue" />
                     </div>
                     <span className="text-[10px] md:text-xs font-mono text-neon-blue animate-pulse hidden md:block">AWAITING DRAW</span>
                  </>
                ) : (
                  <Lock className="w-5 h-5 md:w-8 md:h-8 text-white/20" />
                )}
              </div>
            )}

            {/* Deco Lines */}
            <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            {assignedTeam && (
               <div className="absolute inset-0 bg-gradient-to-t from-neon-gold/10 to-transparent pointer-events-none" />
            )}
            {isNext && (
               <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/10 to-transparent pointer-events-none" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
