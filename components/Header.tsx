'use client';

import { useState, useEffect } from 'react';
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const classLinks = [
  { href: '/partnerwork', label: 'Partnerwork', desc: 'Dance as one' },
  { href: '/mens-styling', label: "Men's Styling", desc: 'Power & precision' },
  { href: '/ladies-styling', label: "Lady's Styling", desc: 'Grace & flow' },
  { href: '/musicality', label: 'Musicality', desc: 'Feel the music' },
  { href: '/grupo-esencia', label: 'Grupo Esencia', desc: 'Team performance' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* ── Floating Capsule Nav ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-700 ${
          isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        } ${isScrolled ? 'pt-2' : 'pt-4 md:pt-5'}`}
      >
        <nav
          className={`mx-auto max-w-6xl transition-all duration-500 rounded-2xl ${
            isScrolled
              ? 'bg-black/80 backdrop-blur-2xl shadow-2xl shadow-amber-900/10 border border-white/[0.08]'
              : 'bg-white/[0.04] backdrop-blur-xl border border-white/[0.06]'
          }`}
        >
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group relative shrink-0">
              <div className="absolute -inset-3 bg-amber-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative h-10 md:h-12 w-auto transition-transform duration-500 group-hover:scale-105">
                <Image src="/logo.png" alt="Marco & Sara" width={150} height={48} className="h-full w-auto object-contain" priority />
              </div>
            </Link>

            {/* Center Nav Links */}
            <div className="hidden lg:flex items-center space-x-1 mx-8">
              <NavLink href="/">Home</NavLink>

              {/* Classes Dropdown */}
              <div className="relative group">
                <button className="flex items-center space-x-1.5 px-4 py-2 text-white/50 hover:text-white transition-all duration-300 font-medium text-[13px] tracking-wide uppercase">
                  <span>Classes</span>
                  <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:mt-2 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto">
                  <div className="bg-black/90 backdrop-blur-2xl rounded-2xl border border-white/[0.08] shadow-2xl shadow-black/60 p-2">
                    {classLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/[0.05] transition-all duration-200 group/item"
                      >
                        <div>
                          <div className="text-white font-semibold text-sm group-hover/item:text-amber-400 transition-colors duration-200">{item.label}</div>
                          <div className="text-white/30 text-xs mt-0.5">{item.desc}</div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-white/10 group-hover/item:text-amber-400 group-hover/item:translate-x-1 transition-all duration-200" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <NavLink href="/catalog">Catalog</NavLink>
              <NavLink href="/about">About</NavLink>
            </div>

            {/* Right Actions */}
            <div className="hidden lg:flex items-center space-x-3 shrink-0">
              <Link
                href="/signin"
                className="px-5 py-2 text-white/50 hover:text-white transition-all duration-300 font-medium text-[13px] tracking-wide uppercase"
              >
                Sign In
              </Link>
              <Link
                href="/join"
                className="group relative px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-xs tracking-wider uppercase rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/25 hover:scale-105"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Join Now</span>
                  <Sparkles className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>

            {/* ── Animated Hamburger ── */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              <div className="relative w-5 h-3.5">
                <span className={`absolute left-0 w-full h-[1.5px] bg-current rounded-full transition-all duration-300 origin-center ${isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1.5px] bg-current rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100'}`} />
                <span className={`absolute left-0 w-full h-[1.5px] bg-current rounded-full transition-all duration-300 origin-center ${isMobileMenuOpen ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0'}`} />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Full-Screen Overlay ── */}
      <div className={`fixed inset-0 z-40 transition-all duration-500 ${isMobileMenuOpen ? 'visible' : 'invisible pointer-events-none'}`}>
        <div className={`absolute inset-0 bg-black/95 backdrop-blur-2xl transition-opacity duration-500 ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0'}`} />

        {/* Decorative orb */}
        <div className="absolute bottom-[10%] right-[5%] w-[300px] h-[300px] bg-amber-500/8 rounded-full blur-[100px] pointer-events-none" />

        <div className={`relative z-10 flex flex-col h-full pt-24 pb-8 px-8 overflow-y-auto transition-all duration-700 ${isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {/* Main pages */}
          <div className="mb-8">
            <p className="text-[10px] font-semibold text-white/20 uppercase tracking-[0.25em] mb-4">Menu</p>
            <nav className="space-y-1">
              {[
                { href: '/', label: 'Home' },
                { href: '/catalog', label: 'Catalog' },
                { href: '/about', label: 'About' },
              ].map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block py-3 text-2xl font-bold text-white/80 active:text-amber-400 transition-all duration-300 ${isMobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'}`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${150 + i * 50}ms` : '0ms' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Divider */}
          <div className="w-12 h-px bg-gradient-to-r from-amber-500/40 to-transparent mb-8" />

          {/* Classes */}
          <div className="mb-auto">
            <p className="text-[10px] font-semibold text-white/20 uppercase tracking-[0.25em] mb-4">Classes</p>
            <nav className="grid grid-cols-2 gap-2">
              {classLinks.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group block p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl active:border-amber-500/30 active:bg-white/[0.06] transition-all duration-300 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                  style={{ transitionDelay: isMobileMenuOpen ? `${300 + i * 60}ms` : '0ms' }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="text-white/70 font-semibold text-sm mb-1">{item.label}</div>
                  <div className="text-white/25 text-[11px]">{item.desc}</div>
                </Link>
              ))}
            </nav>
          </div>

          {/* Action buttons */}
          <div
            className={`space-y-3 pt-8 transition-all duration-500 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            style={{ transitionDelay: isMobileMenuOpen ? '600ms' : '0ms' }}
          >
            <Link
              href="/join"
              className="flex items-center justify-center space-x-2 w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm tracking-wide uppercase rounded-full shadow-lg shadow-amber-500/20"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span>Join Now</span>
              <Sparkles className="w-4 h-4" />
            </Link>
            <Link
              href="/signin"
              className="block w-full text-center py-4 border border-white/[0.08] text-white/50 font-semibold text-sm tracking-wide uppercase rounded-full hover:bg-white/[0.03] transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="relative px-4 py-2 text-white/50 hover:text-white transition-all duration-300 font-medium text-[13px] tracking-wide uppercase group"
    >
      {children}
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gradient-to-r from-amber-400 to-orange-500 group-hover:w-3/4 transition-all duration-300 rounded-full" />
    </Link>
  );
}
