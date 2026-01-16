import { useState, useCallback } from 'react';
import { StadiumBackground } from '@/components/StadiumBackground';
import { TeamList } from '@/components/TeamList';
import { SlotMachine } from '@/components/SlotMachine';
import { BallKicker } from '@/components/BallKicker';
import { FixtureDisplay } from '@/components/FixtureDisplay';
import { TEAMS, SLOTS, Team } from '@/lib/tournament-data';
import { motion, AnimatePresence } from 'framer-motion';

export default function DrawCeremony() {
  const [assignments, setAssignments] = useState<Record<string, Team>>({});
  const [availableTeams, setAvailableTeams] = useState<Team[]>([...TEAMS]);
  const [currentSlotIndex, setCurrentSlotIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleKick = useCallback(() => {
    if (availableTeams.length === 0 || currentSlotIndex >= SLOTS.length) return;

    // 1. Pick a random team
    const randomIndex = Math.floor(Math.random() * availableTeams.length);
    const selectedTeam = availableTeams[randomIndex];
    const targetSlot = SLOTS[currentSlotIndex];

    // 2. Add delay to simulate ball travel/cinematic suspense
    setTimeout(() => {
      // 3. Update State
      setAssignments(prev => ({
        ...prev,
        [targetSlot]: selectedTeam
      }));

      setAvailableTeams(prev => prev.filter(t => t.id !== selectedTeam.id));
      
      const nextIndex = currentSlotIndex + 1;
      setCurrentSlotIndex(nextIndex);

      if (nextIndex >= SLOTS.length) {
        setTimeout(() => setIsCompleted(true), 2000); // Delay before showing fixtures
      }
    }, 600); // 600ms match ball kick animation duration roughly

  }, [availableTeams, currentSlotIndex]);

  return (
    <StadiumBackground>
      <div className="flex flex-col h-screen overflow-hidden">
        
        {/* Header */}
        <header className="p-4 md:p-6 flex items-center justify-between z-20">
          <div>
            <h1 className="text-3xl md:text-5xl font-sport italic text-white text-glow tracking-tighter">
              KPL SEASON 4 <span className="text-neon-gold">2026</span>
            </h1>
            <p className="text-neon-blue font-mono text-sm tracking-[0.2em] uppercase">Cinematic Fixture Generator</p>
          </div>
          <div className="hidden md:block">
            <div className="px-4 py-2 border border-neon-blue/30 rounded bg-black/40 backdrop-blur-md">
              <span className="text-xs font-mono text-gray-400 mr-2">STATUS:</span>
              <span className="text-neon-gold font-bold animate-pulse">
                {isCompleted ? 'DRAW COMPLETED' : 'LIVE DRAW IN PROGRESS'}
              </span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 relative flex flex-col z-10 overflow-y-auto md:overflow-hidden">
          
          <AnimatePresence mode="wait">
            {!isCompleted ? (
              <motion.div 
                key="draw-phase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -50 }}
                className="flex flex-1 flex-col md:flex-row gap-6 p-4 md:p-6 items-center justify-center h-full"
              >
                {/* Left: Team List (Desktop) */}
                <div className="hidden lg:block h-full">
                  <TeamList teams={TEAMS} assignedTeams={Object.values(assignments)} />
                </div>

                {/* Center: Slots & Action */}
                <div className="flex-1 w-full max-w-6xl flex flex-col justify-between h-full">
                  
                  {/* Slots Grid */}
                  <div className="flex-1 flex items-center justify-center py-4">
                    <SlotMachine 
                      assignments={assignments} 
                      currentSlotIndex={currentSlotIndex} 
                    />
                  </div>

                  {/* Kicker Area */}
                  <div className="mt-auto">
                     <BallKicker onKick={handleKick} disabled={isCompleted} />
                  </div>
                </div>

                {/* Right: Empty spacer for symmetry or future use */}
                <div className="hidden lg:block w-64">
                   {/* Could add latest match history or feed here */}
                </div>

              </motion.div>
            ) : (
              <motion.div
                key="fixture-phase"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 overflow-y-auto"
              >
                <FixtureDisplay assignments={assignments} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </StadiumBackground>
  );
}
