"use client";

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';

interface NavItem {
  id: string;
  number: string;
  title: string;
  href: string;
}

const navItems: NavItem[] = [
  { id: 'home', number: '01', title: 'Home', href: '/' },
  { id: 'about', number: '02', title: 'About', href: '/about' },
  { id: 'services', number: '03', title: 'Services', href: '/services' },
  { id: 'projects', number: '04', title: 'Projects', href: '/projects' },
  { id: 'clients', number: '05', title: 'Clients', href: '/clients' },
  { id: 'contact', number: '06', title: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'unset';
    };
  }, [isOpen]);

  const drawerContent = (
    <>
      {/* Fullscreen Overlay Backdrop */}
      <div
        className={`fixed inset-0 z-[99998] transition-opacity duration-500 ease-in-out ${
          isOpen
            ? 'opacity-100 pointer-events-auto bg-black/60 backdrop-blur-md'
            : 'opacity-0 pointer-events-none bg-black/0 backdrop-blur-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Curved Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Navigation drawer"
        className={`fixed top-0 right-0 bottom-0 z-[99999] h-[100dvh] max-h-[100dvh] w-full sm:w-[85vw] md:w-[68vw] lg:w-[50vw] xl:w-[45vw] bg-[#fbf9f6] text-zinc-900 shadow-[-30px_0_70px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out flex flex-col justify-between overflow-hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full pointer-events-none'
        }`}
        style={{
          borderTopLeftRadius: 'clamp(0px, 15vw, 140px)',
          borderBottomLeftRadius: 'clamp(0px, 15vw, 140px)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Architectural Grid Lines Background - golden tinted grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(184, 149, 101, 0.16) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(184, 149, 101, 0.16) 1px, transparent 1px)
            `,
            backgroundSize: '46px 46px',
          }}
        />

        {/* Subtle Ambient Warm Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#b89565]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Panel Header */}
        <div className="relative z-10 shrink-0 flex items-center justify-between px-5 sm:pl-28 md:pl-32 sm:pr-14 pt-3 sm:pt-8 pb-1 sm:pb-3">
          {/* Actual Logo Image */}
          <div className="flex items-center gap-3">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <img
                src="/assets/logo/arrow-logo.png"
                alt="Arrow Structural Consultants Logo"
                className="h-6 sm:h-11 w-auto object-contain cursor-pointer"
              />
            </Link>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border border-zinc-200/90 hover:border-[#b89565] bg-white hover:bg-[#b89565] hover:text-white text-zinc-600 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase transition-all duration-300 shadow-2xs cursor-pointer group touch-manipulation"
          >
            <span>CLOSE</span>
            <X className="w-3 sm:w-3.5 h-3 sm:h-3.5 transition-transform duration-300 group-hover:rotate-90" />
          </button>
        </div>

        {/* Navigation Items List */}
        <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-center px-5 sm:pl-28 md:pl-32 sm:pr-14 py-1 sm:py-2 overflow-y-auto">
          <div className="flex flex-col divide-y divide-[#b89565]/20">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const isHovered = hoveredId === item.id;
              const isHighlighted = isHovered || (isActive && !hoveredId);

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group py-1.5 sm:py-3.5 flex items-center justify-between transition-all duration-300 cursor-pointer touch-manipulation"
                >
                  <div className="flex items-baseline gap-2.5 sm:gap-6">
                    {/* Item Number */}
                    <span
                      className={`text-[10px] sm:text-sm font-mono tracking-wider transition-colors duration-300 ${
                        isHighlighted ? 'text-[#b89565] font-semibold' : 'text-zinc-400'
                      }`}
                    >
                      {item.number}
                    </span>

                    {/* Title */}
                    <div>
                      <h2
                        className={`text-base sm:text-3xl md:text-[30px] font-bold tracking-tight transition-all duration-300 leading-tight ${
                          isHighlighted ? 'text-[#b89565]' : 'text-zinc-900 group-hover:text-zinc-700'
                        }`}
                        style={{ fontFamily: "'Montserrat', sans-serif" }}
                      >
                        {item.title}
                      </h2>
                    </div>
                  </div>

                  {/* Right Status Badge / Arrow Button */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    {isActive && (
                      <span className="text-[9px] sm:text-[10px] font-bold tracking-widest px-1.5 sm:px-2 py-0.5 rounded border border-[#b89565]/40 text-[#b89565] uppercase bg-[#b89565]/5">
                        ACTIVE
                      </span>
                    )}

                    <div
                      className={`w-5 h-5 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isHighlighted
                          ? 'border border-[#b89565] text-[#b89565] bg-[#b89565]/10'
                          : 'border border-zinc-200/90 text-zinc-400 bg-white/70 group-hover:border-[#b89565]/40 group-hover:text-zinc-600'
                      }`}
                    >
                      <ArrowUpRight className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Panel Footer / Inquiry Card */}
        <div className="relative z-10 shrink-0 px-5 sm:pl-28 md:pl-32 sm:pr-14 pb-5 sm:pb-8 pt-1">
          <div className="bg-white/95 border border-zinc-200/80 rounded-xl sm:rounded-2xl p-2.5 sm:p-5 flex items-center justify-between gap-2 sm:gap-3 shadow-xs">
            <div className="min-w-0 pr-1">
              <p className="text-[9px] sm:text-[10px] font-semibold text-[#b89565] uppercase tracking-widest truncate">
                CONSULTANCY INQUIRY
              </p>
              <h4 className="text-[11px] sm:text-sm font-bold text-zinc-900 mt-0.5 whitespace-nowrap">
                Let&apos;s Build A Better Tomorrow
              </h4>
            </div>

            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="shrink-0 inline-flex items-center justify-center px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#b89565] hover:bg-[#a37e50] text-white text-[10px] sm:text-[11px] font-bold tracking-wider uppercase transition-colors duration-300 shadow-xs whitespace-nowrap cursor-pointer touch-manipulation"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </aside>
    </>
  );

  return (
    <>
      {/* Top Navbar Header */}
      <nav className="absolute top-0 w-full z-[100] flex items-center justify-between px-4 sm:px-12 md:px-20 py-2 sm:py-4 text-sm font-medium tracking-wider text-white pointer-events-auto">
        {/* Left: Favicon Mark Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/" className="group flex items-center gap-2 sm:gap-3">
            <img
              src="/assets/logo/favicon.png"
              alt="Arrow Logo Icon"
              className="h-6 sm:h-9 md:h-10 w-auto object-contain cursor-pointer transition-transform duration-300 group-hover:scale-105"
            />
            <span className="hidden sm:inline-block font-semibold tracking-wider text-base text-zinc-100 uppercase">
              Arrow <span className="text-[#b89565] font-light">Consultants</span>
            </span>
          </Link>
        </div>

        {/* Right side: 3-line Hamburger Menu Toggle Button */}
        <div className="flex items-center gap-4 relative z-[101]">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpen((prev) => !prev);
            }}
            aria-label="Open navigation menu"
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-white/20 bg-black/40 hover:bg-[#b89565] active:bg-[#b89565] hover:border-[#b89565] hover:text-black text-white flex items-center justify-center transition-all duration-300 backdrop-blur-md cursor-pointer group shadow-sm active:scale-95 touch-manipulation select-none"
          >
            <div className="flex flex-col gap-0.5 sm:gap-1 w-3 sm:w-4 items-center pointer-events-none">
              <span className="w-full h-0.5 bg-current transition-all duration-300" />
              <span className="w-full h-0.5 bg-current transition-all duration-300" />
              <span className="w-full h-0.5 bg-current transition-all duration-300" />
            </div>
          </button>
        </div>
      </nav>

      {/* Render drawer directly into document.body to break out of all parent stacking contexts & GSAP transforms */}
      {mounted && typeof document !== 'undefined' ? createPortal(drawerContent, document.body) : null}
    </>
  );
};

export default Navbar;
