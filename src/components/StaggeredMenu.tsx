import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MenuProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  openFleet: () => void;
}

const MENU_ITEMS = ['Home', 'Our Fleet', 'Membership', 'Regattas & Events', 'Academy', 'Contact'];

export default function StaggeredMenu({ isOpen, setIsOpen, openFleet }: MenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const preLayerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const toggleTextRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    if (isOpen) {
      // Toggle button animations
      gsap.to(toggleTextRef.current, { yPercent: -50, duration: 0.6, ease: 'power3.inOut' });
      gsap.to(iconRef.current, { rotation: 225, duration: 0.6, ease: 'power3.inOut' });

      // Menu Panel In
      tl.to(preLayerRef.current, { x: '0%', duration: 0.6, ease: 'power3.inOut' })
        .to(panelRef.current, { x: '0%', duration: 0.6, ease: 'power3.inOut' }, '-=0.4')
        .fromTo(
          itemsRef.current,
          { yPercent: 140, rotation: 10 },
          { yPercent: 0, rotation: 0, duration: 1, ease: 'power4.out', stagger: 0.08 },
          '-=0.2'
        );
    } else {
      gsap.to(toggleTextRef.current, { yPercent: 0, duration: 0.6, ease: 'power3.inOut' });
      gsap.to(iconRef.current, { rotation: 0, duration: 0.6, ease: 'power3.inOut' });

      tl.to(itemsRef.current, { yPercent: 140, rotation: 10, duration: 0.6, ease: 'power3.in', stagger: 0.04 })
        .to(panelRef.current, { x: '100%', duration: 0.6, ease: 'power3.inOut' }, '-=0.4')
        .to(preLayerRef.current, { x: '100%', duration: 0.6, ease: 'power3.inOut' }, '-=0.5');
    }
  }, [isOpen]);

  // Close on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (isOpen && !target.closest('#menu-panel') && !target.closest('#menu-toggle')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [isOpen, setIsOpen]);

  return (
    <>
      {/* Menu Toggle Button */}
      <button
        id="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 right-8 z-[130] flex items-center gap-4 bg-white/5 backdrop-blur-[120px] px-6 py-4 rounded-full overflow-hidden border border-white/10 hover:bg-white/10 transition-colors"
      >
        <div className="relative h-[20px] w-[60px] overflow-hidden font-serif tracking-[0.1em] text-[14px]">
          <div ref={toggleTextRef} className="absolute flex flex-col w-full text-center">
            <span className="h-[20px] leading-[20px]">MENU</span>
            <span className="h-[20px] leading-[20px]">CLOSE</span>
          </div>
        </div>
        <span ref={iconRef} className="text-xl leading-none inline-block origin-center mt-[-2px]">+</span>
      </button>

      {/* Pre-Layer */}
      <div
        ref={preLayerRef}
        className="fixed top-0 right-0 w-full lg:w-[clamp(260px,38vw,420px)] h-full bg-[#93c5fd] z-[40] translate-x-full"
      />

      {/* Main Panel */}
      <div
        id="menu-panel"
        ref={panelRef}
        className="fixed top-0 right-0 w-full lg:w-[clamp(260px,38vw,420px)] h-full bg-white text-black z-[41] translate-x-full shadow-2xl flex flex-col justify-between pt-32 pb-12 px-12"
      >
        <nav className="menu-list flex flex-col gap-4">
          {MENU_ITEMS.map((item, index) => (
            <div key={item} className="overflow-hidden">
              <div
                ref={(el) => {
                  itemsRef.current[index] = el;
                }}
                onClick={() => {
                  if (item === 'Our Fleet') openFleet();
                  else setIsOpen(false);
                }}
                className="menu-item cursor-pointer text-[3.5rem] font-serif leading-none hover:text-[#93c5fd] transition-colors origin-left"
              >
                {item}
              </div>
            </div>
          ))}
        </nav>

        <div className="mt-auto">
          <p className="text-[#93c5fd] font-serif text-sm tracking-widest mb-4">SOCIALS</p>
          <div className="flex gap-6 font-sans text-xs tracking-widest uppercase">
            {['Instagram', 'Facebook', 'Twitter'].map((social) => (
              <a key={social} href="#" className="hover:opacity-50 transition-opacity">{social}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}