import { motion } from 'framer-motion';

interface FleetOverlayProps {
  onClose: () => void;
}

const fleetData = [
  {
    title: "OCEAN ECLIPSE",
    specs: "LENGTH 28 M, CRUISING SPEED 22 KNOTS, GUESTS UP TO 12, CABINS 4 EN-SUITE",
    src: "https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff" 
  },
  {
    title: "BLACK SOVEREIGN",
    specs: "LENGTH 24 M, TOP SPEED 45 KNOTS, HULL CARBON FIBER & KEVLAR, ENGINES TWIN V12 2000 HP",
    src: "https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff"
  },
  {
    title: "AZURE HORIZON",
    specs: "LENGTH 32 M, RANGE 1,500 NAUTICAL MILES, GUESTS 14 + 5 CREW, DECK SPACIOUS SUN DECK WITH JACUZZI",
    src: "https://pikaso.cdnpk.net/private/production/3822101633/802e6e4b-2153-4936-95ba-399380192202-0.mp4?token=exp=1775520000~hmac=4f96eccd6cbb48c06e27b5136096f4ab7708b3780ce5e55a845a605c79afc4ff"
  }
];

export default function FleetOverlay({ onClose }: FleetOverlayProps) {
  return (
    <>
      <button
        onClick={onClose}
        className="fixed top-8 right-8 z-[120] mix-blend-difference text-white font-sans text-sm tracking-widest uppercase hover:opacity-70 transition-opacity cursor-pointer"
      >
        CLOSE [X]
      </button>

      <div className="fixed inset-0 z-[110] flex flex-col md:flex-row w-full h-full bg-slate-950 overflow-y-auto md:overflow-hidden">
        {fleetData.map((fleet, index) => (
          <motion.div
            key={fleet.title}
            className="relative flex-1 h-[85vh] md:h-full border-b md:border-b-0 md:border-r border-white/20 group overflow-hidden cursor-crosshair"
            initial={{ x: '100vw' }}
            animate={{ x: 0 }}
            exit={{ x: '100vw' }}
            transition={{
              duration: 1.56,
              ease: [0.19, 1, 0.22, 1],
              delay: index * 0.1,
            }}
          >
            {/* Using the provided background video as placeholder for all 3 fleet items */}
            <video
              className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)]"
              muted
              loop
              playsInline
              src={fleet.src}
              onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
              onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
            />
            
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-700 pointer-events-none" />

            <div className="absolute bottom-12 left-8 right-8 pointer-events-none">
              <div className="overflow-hidden mb-4">
                <motion.h2 
                   className="font-serif text-[40px] md:text-[56px] leading-none text-white translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
                >
                  {fleet.title}
                </motion.h2>
              </div>
              <div className="overflow-hidden">
                <motion.p 
                   className="font-sans text-[10px] md:text-xs tracking-widest text-[#93c5fd] translate-y-full group-hover:translate-y-0 transition-transform duration-700 delay-75 ease-[cubic-bezier(0.19,1,0.22,1)] leading-relaxed"
                >
                  {fleet.specs}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}