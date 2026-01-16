import { FIXTURE_TEMPLATE, Team } from '@/lib/tournament-data';
import { motion } from 'framer-motion';

interface FixtureDisplayProps {
  assignments: Record<string, Team>;
}

export function FixtureDisplay({ assignments }: FixtureDisplayProps) {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 min-h-[50vh]">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-4xl md:text-6xl font-broadcast text-neon-gold text-glow-gold uppercase">
          Official Fixtures
        </h2>
        <div className="h-1 w-32 bg-neon-gold mx-auto mt-4 rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FIXTURE_TEMPLATE.map((fixture, index) => {
          const homeTeam = assignments[fixture.home];
          const awayTeam = assignments[fixture.away];

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-neon-blue/50 transition-all duration-300"
            >
              {/* Home */}
              <div className="flex-1 text-right">
                <span className="font-sport text-lg md:text-xl text-white block group-hover:text-neon-blue transition-colors">
                  {homeTeam?.name || '???'}
                </span>
                <span className="text-xs font-mono text-muted-foreground">SLOT {fixture.home}</span>
              </div>

              {/* VS */}
              <div className="px-4 flex flex-col items-center">
                <span className="font-broadcast text-2xl text-neon-gold italic">VS</span>
              </div>

              {/* Away */}
              <div className="flex-1 text-left">
                <span className="font-sport text-lg md:text-xl text-white block group-hover:text-neon-blue transition-colors">
                  {awayTeam?.name || '???'}
                </span>
                <span className="text-xs font-mono text-muted-foreground">SLOT {fixture.away}</span>
              </div>
              
              {/* BG Highlight */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={() => window.location.reload()} 
          className="px-8 py-3 bg-neon-blue/10 border border-neon-blue text-neon-blue font-tech uppercase tracking-widest hover:bg-neon-blue hover:text-black transition-all duration-300 rounded"
        >
          Reset Draw
        </button>
      </div>
    </div>
  );
}
