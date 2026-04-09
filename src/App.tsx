import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import RippleEffect from './components/RippleEffect';
import StaggeredMenu from './components/StaggeredMenu';
import FleetOverlay from './components/FleetOverlay';

const textVariants: Variants = {
  hidden: { opacity: 0, y: 40, transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } },
  visible: { opacity: 1, y: 0, transition: { duration: 0.96, ease: [0.22, 1, 0.36, 1] } },
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFleetOpen, setIsFleetOpen] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans bg-slate-900">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            filter: isFleetOpen ? 'blur(100px)' : 'blur(0px)',
            transition: isFleetOpen
              ? 'filter 1.56s cubic-bezier(0.19, 1, 0.22, 1)'
              : 'filter 1.3s cubic-bezier(0.19, 1, 0.22, 1)',
          }}
          autoPlay
          loop
          muted
          playsInline
          src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
        />
        <div className="absolute inset-0 bg-black/20 mix-blend-multiply" />
      </div>

      {/* Main Content Layer */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between">
        <AnimatePresence>
          {!isFleetOpen && (
            <motion.div
              className="absolute top-[96px] left-[20px] md:left-[96px] flex flex-col items-start"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { transition: { staggerChildren: 0.06, staggerDirection: -1 } },
                visible: { transition: { staggerChildren: 0.12 } },
              }}
            >
              <div className="font-serif text-[64px] md:text-[140px] font-normal leading-none drop-shadow-2xl tracking-normal text-white">
                <div className="overflow-hidden"><motion.div variants={textVariants}>Master The</motion.div></div>
                <div className="overflow-hidden"><motion.div variants={textVariants} className="italic">Elements.</motion.div></div>
                <div className="overflow-hidden"><motion.div variants={textVariants}>Embrace The</motion.div></div>
                <div className="overflow-hidden"><motion.div variants={textVariants} className="italic">Ocean</motion.div></div>
              </div>

              <motion.p
                variants={textVariants}
                className="mt-8 ml-0 md:ml-[35%] translate-x-0 md:translate-x-[100px] text-[10px] md:text-xs font-normal w-[260px] text-left md:text-justify leading-relaxed drop-shadow-md tracking-widest text-white"
              >
                JOIN AN EXCLUSIVE COMMUNITY OF SAILORS. WHETHER YOU CRAVE THE THRILL OF THE OPEN SEA OR THE SERENITY OF A SUNSET CRUISE, YOUR NEXT GREAT ADVENTURE STARTS HERE.
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Ripple Trail Layer */}
      <div className="absolute inset-0 z-30 pointer-events-none">
        <RippleEffect />
      </div>

      {/* Join The Club Button */}
      <AnimatePresence>
        {!isFleetOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={textVariants}
            className={`absolute bottom-8 right-8 z-50 pointer-events-none transition-transform duration-800 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isMenuOpen ? 'translate-x-[calc(-1*clamp(260px,38vw,420px))] hidden md:block' : 'translate-x-0'
            }`}
          >
            <button
              className={`pointer-events-auto px-6 py-3 text-[13px] md:px-12 md:py-5 md:text-[18px] font-serif font-normal tracking-[0.15em] backdrop-blur-md transition-colors duration-300 ${
                isMenuOpen
                  ? 'bg-[#93c5fd] text-black hover:bg-white'
                  : 'bg-white text-black hover:bg-[#93c5fd]'
              }`}
            >
              JOIN THE &nbsp; CLUB
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Staggered Menu Component */}
      <StaggeredMenu
        isOpen={isMenuOpen}
        setIsOpen={setIsMenuOpen}
        openFleet={() => {
          setIsMenuOpen(false);
          setIsFleetOpen(true);
        }}
      />

      {/* Fleet Overlay Component */}
      <AnimatePresence>
        {isFleetOpen && <FleetOverlay onClose={() => setIsFleetOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}