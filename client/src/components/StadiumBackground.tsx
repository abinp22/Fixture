import { motion } from 'framer-motion';
import stadiumBg from '@assets/generated_images/cinematic_night_stadium_background.png';

export function StadiumBackground({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-stadium-dark text-foreground selection:bg-neon-blue selection:text-black">
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${stadiumBg})` }}
      />
      
      {/* Gradient Overlay for Vignette & Depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stadium-dark/80 via-transparent to-stadium-dark/90 pointer-events-none" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-transparent via-stadium-dark/40 to-stadium-dark/80 pointer-events-none" />

      {/* Grid Pattern Overlay (Cyber feel) */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>
      
      {/* Content */}
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
