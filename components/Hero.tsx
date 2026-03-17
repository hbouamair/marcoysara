'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const parallax = scrollY * 0.3;
  const fade = Math.max(0, 1 - scrollY / 600);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* ── Background Layers ── */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
          style={{
            backgroundImage: "url('/hero-background.jpg')",
            transform: `translateY(${parallax}px) scale(1.15)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/85 via-black/75 to-black" />
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-900/15 via-transparent to-purple-900/10" />
      </div>

      {/* ── Multi-layer Floating Orbs ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-[15%] left-[8%] w-[350px] h-[350px] bg-amber-500/15 rounded-full blur-[100px] animate-float"
          style={{ transform: `translateY(${scrollY * -0.1}px)` }}
        />
        <div
          className="absolute bottom-[20%] right-[8%] w-[450px] h-[450px] bg-orange-500/10 rounded-full blur-[120px] animate-float"
          style={{ animationDelay: '3s', transform: `translateY(${scrollY * -0.15}px)` }}
        />
        <div
          className="absolute top-[45%] right-[25%] w-[250px] h-[250px] bg-pink-500/8 rounded-full blur-[80px] animate-float"
          style={{ animationDelay: '5s', transform: `translateY(${scrollY * -0.05}px)` }}
        />
      </div>

      {/* Grain */}
      <div className="absolute inset-0 noise pointer-events-none" />

      {/* ── Content ── */}
      <div className="relative z-10 w-full" style={{ opacity: fade }}>
        <div className="container mx-auto px-6 pt-36 sm:pt-40 pb-6">
          {/* Badge */}
          <div
            className={`flex justify-center mb-10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                The Art of Musicality
              </span>
            </div>
          </div>

          {/* ── Editorial Typography ── */}
          <h1 className="text-center leading-[0.88] tracking-tighter mb-4">
            {[
              { word: 'WHERE', style: 'text-[clamp(0.85rem,2vw,1.4rem)] font-semibold tracking-[0.35em] text-white/35 uppercase mb-3', delay: 300 },
              { word: 'MOVEMENT', style: 'text-[clamp(3.2rem,9.5vw,8.5rem)] font-black text-gradient', delay: 450 },
              { word: 'MEETS', style: 'text-[clamp(0.85rem,2vw,1.4rem)] font-semibold tracking-[0.35em] text-white/35 uppercase my-3', delay: 600 },
              { word: 'MUSIC', style: 'text-[clamp(3.2rem,9.5vw,8.5rem)] font-black text-gradient-fire', delay: 750 },
            ].map(({ word, style, delay }) => (
              <span
                key={word}
                className={`block transition-all duration-700 ${style} ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${delay}ms` }}
              >
                {word}
              </span>
            ))}
          </h1>
        </div>

        <div className="container mx-auto px-6 pt-8 pb-24">
          {/* Subtitle */}
          <div
            className={`text-center mb-10 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '950ms' }}
          >
            <p className="text-sm sm:text-base md:text-lg text-white/40 max-w-2xl mx-auto leading-relaxed font-light">
              The method Marco & Sara use to train dancers who want{' '}
              <span className="text-amber-400/70 font-medium">presence</span>,{' '}
              <span className="text-orange-400/70 font-medium">control</span>, and{' '}
              <span className="text-yellow-400/70 font-medium">musicality</span> that turns heads.
            </p>
          </div>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1100ms' }}
          >
            <Link
              href="/join"
              className="group relative w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm tracking-wide uppercase rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25 hover:scale-105 text-center"
            >
              <span className="relative z-10 flex items-center justify-center space-x-2.5">
                <span>Start Your Transformation</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link
              href="/catalog"
              className="group w-full sm:w-auto px-8 py-4 text-white/50 hover:text-white font-semibold text-sm tracking-wide uppercase rounded-full border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.03] transition-all duration-300 text-center"
            >
              <span className="flex items-center justify-center space-x-2.5">
                <Play className="w-3.5 h-3.5" />
                <span>Explore Classes</span>
              </span>
            </Link>
          </div>

          {/* ── Glass Pill Stats ── */}
          <div
            className={`flex flex-wrap items-center justify-center gap-3 sm:gap-5 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '1300ms' }}
          >
            {[
              { value: '500+', label: 'Video Lessons' },
              { value: '50K+', label: 'Students' },
              { value: '15+', label: 'Years' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group flex items-center space-x-3 px-5 sm:px-6 py-2.5 sm:py-3 bg-white/[0.03] backdrop-blur-sm rounded-full border border-white/[0.05] hover:border-amber-500/15 hover:bg-white/[0.05] transition-all duration-500"
              >
                <span className="text-lg sm:text-xl font-black text-gradient">{stat.value}</span>
                <span className="text-[10px] sm:text-xs text-white/25 uppercase tracking-widest font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Scroll Indicator ── */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 transition-all duration-1000 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1600ms' }}
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-[9px] uppercase tracking-[0.3em] text-white/15 font-medium">Scroll</span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 w-full bg-gradient-to-b from-amber-400/60 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
