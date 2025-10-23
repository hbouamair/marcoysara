'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/98 backdrop-blur-xl shadow-2xl border-b border-amber-500/20'
          : 'bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm'
      }`}
    >
      <nav className="container mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center group relative">
            <div className="absolute -inset-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative h-14 md:h-16 w-auto transition-all duration-500 group-hover:scale-110">
              <Image
                src="/logo.png"
                alt="Marco & Sara"
                width={180}
                height={64}
                className="h-full w-auto object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            <Link
              href="/"
              className="relative px-4 py-2 text-white hover:text-amber-400 transition-all duration-300 font-semibold text-sm group"
            >
              <span className="relative z-10">Home</span>
              <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-600 group-hover:w-3/4 transition-all duration-300"></div>
            </Link>
            
            <div className="relative group">
              <button className="flex items-center space-x-1.5 px-4 py-2 text-white hover:text-amber-400 transition-all duration-300 font-semibold text-sm">
                <span>Classes</span>
                <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              </button>
              <div className="absolute top-full left-0 mt-3 w-72 bg-gradient-to-br from-gray-900 to-black backdrop-blur-2xl rounded-2xl shadow-2xl border border-amber-500/20 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-hover:mt-2 transition-all duration-300 overflow-hidden">
                <div className="p-2 space-y-1">
                  <Link
                    href="/partnerwork"
                    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20 hover:text-amber-400 transition-all duration-300 rounded-xl group/item"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                    <span className="font-semibold text-sm">Partnerwork</span>
                  </Link>
                  <Link
                    href="/mens-styling"
                    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20 hover:text-amber-400 transition-all duration-300 rounded-xl group/item"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                      <span className="font-semibold text-sm">Men&apos;s Styling</span>
                  </Link>
                  <Link
                    href="/ladies-styling"
                    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20 hover:text-amber-400 transition-all duration-300 rounded-xl group/item"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                      <span className="font-semibold text-sm">Lady&apos;s Styling</span>
                  </Link>
                  <Link
                    href="/musicality"
                    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20 hover:text-amber-400 transition-all duration-300 rounded-xl group/item"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                    <span className="font-semibold text-sm">Musicality</span>
                  </Link>
                  <Link
                    href="/grupo-esencia"
                    className="flex items-center space-x-3 px-4 py-3 text-white hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20 hover:text-amber-400 transition-all duration-300 rounded-xl group/item"
                  >
                    <div className="w-2 h-2 bg-amber-500 rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                    <span className="font-semibold text-sm">Grupo Esencia</span>
                  </Link>
                </div>
              </div>
            </div>
            
            <Link
              href="/catalog"
              className="relative px-4 py-2 text-white hover:text-amber-400 transition-all duration-300 font-semibold text-sm group"
            >
              <span className="relative z-10">Catalog</span>
              <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-600 group-hover:w-3/4 transition-all duration-300"></div>
            </Link>
            
            <Link
              href="/about"
              className="relative px-4 py-2 text-white hover:text-amber-400 transition-all duration-300 font-semibold text-sm group"
            >
              <span className="relative z-10">About</span>
              <div className="absolute inset-0 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-orange-600 group-hover:w-3/4 transition-all duration-300"></div>
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/signin"
              className="px-5 py-2.5 text-white hover:text-amber-400 transition-all duration-300 font-semibold text-sm border border-white/20 rounded-full hover:border-amber-500/50 hover:bg-white/5"
            >
              Sign In
            </Link>
            <Link
              href="/join"
              className="group relative px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-sm rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30 overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <span>Join Now</span>
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden relative w-12 h-12 rounded-xl bg-white/5 hover:bg-white/10 border border-white/20 hover:border-amber-500/50 flex items-center justify-center text-white hover:text-amber-400 transition-all duration-300"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-8 pb-6 animate-slide-down">
            <div className="bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl rounded-2xl border border-amber-500/20 p-6 space-y-2 shadow-2xl">
              <Link
                href="/"
                className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300 font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              <div className="pt-2 pb-2">
                <p className="px-4 text-gray-500 text-xs uppercase tracking-wider font-bold mb-2">Classes</p>
                <Link
                  href="/partnerwork"
                  className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Partnerwork
                </Link>
                <Link
                  href="/mens-styling"
                  className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                    Men&apos;s Styling
                </Link>
                <Link
                  href="/ladies-styling"
                  className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Lady&apos;s Styling
                </Link>
                <Link
                  href="/musicality"
                  className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Musicality
                </Link>
                <Link
                  href="/grupo-esencia"
                  className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Grupo Esencia
                </Link>
              </div>
              
              <Link
                href="/catalog"
                className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300 font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catalog
              </Link>
              <Link
                href="/about"
                className="block px-4 py-3 text-white hover:text-amber-400 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10 rounded-xl transition-all duration-300 font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              
              <div className="pt-4 space-y-3 border-t border-white/10 mt-4">
                <Link
                  href="/signin"
                  className="block w-full text-center py-3.5 border-2 border-amber-500/50 text-amber-400 rounded-xl hover:bg-amber-500/10 transition-all duration-300 font-bold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  href="/join"
                  className="flex items-center justify-center space-x-2 w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl hover:from-amber-600 hover:to-orange-700 transition-all duration-300 font-bold shadow-lg shadow-amber-500/30"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Join Now</span>
                  <Sparkles className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}


