import { Team } from '@/lib/tournament-data';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield } from 'lucide-react';

interface TeamListProps {
  teams: Team[];
  assignedTeams: Team[];
}

export function TeamList({ teams, assignedTeams }: TeamListProps) {
  // Filter out assigned teams to show only remaining ones? 
  // Or show all but dim the assigned ones? 
  // "These teams must be visible on one side of the screen" -> Let's show all and dim assigned.
  
  return (
    <div className="hidden lg:flex flex-col gap-4 p-6 glass-panel rounded-xl w-64 h-fit border-l-2 border-neon-blue/30 sticky top-4">
      <h2 className="text-2xl font-broadcast text-neon-blue uppercase tracking-widest text-glow mb-4 border-b border-white/10 pb-2">
        Eligible Teams
      </h2>
      <div className="flex flex-col gap-2">
        <AnimatePresence>
          {teams.map((team) => {
            const isAssigned = assignedTeams.find(t => t.id === team.id);
            return (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: isAssigned ? 0.3 : 1, 
                  x: 0,
                  scale: isAssigned ? 0.95 : 1
                }}
                className={`
                  flex items-center gap-3 p-3 rounded-lg border 
                  ${isAssigned 
                    ? 'border-transparent bg-black/20 text-muted-foreground' 
                    : 'border-white/10 bg-white/5 hover:bg-white/10 hover:border-neon-blue/50'
                  }
                  transition-colors duration-300
                `}
              >
                <div className={`
                  p-2 rounded-full 
                  ${isAssigned ? 'bg-gray-800' : 'bg-neon-blue/20 text-neon-blue'}
                `}>
                  <Shield size={16} />
                </div>
                <span className="font-tech text-sm tracking-wide font-bold truncate">
                  {team.name}
                </span>
                {isAssigned && (
                  <motion.div 
                    initial={{ scale: 0 }} 
                    animate={{ scale: 1 }}
                    className="ml-auto w-2 h-2 rounded-full bg-neon-blue"
                  />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      
      <div className="mt-4 pt-4 border-t border-white/10 text-xs text-muted-foreground font-mono">
        {assignedTeams.length} / {teams.length} ASSIGNED
      </div>
    </div>
  );
}
