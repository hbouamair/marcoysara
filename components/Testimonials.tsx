'use client';

import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

const testimonials = [
  { id: 1, name: "Sofia Rodriguez", role: "Professional Dancer", initial: "S", rating: 5, text: "Marco & Sara's method completely transformed my dancing. I finally understand musicality in a way no other instructor has taught me. The attention to detail is incredible!" },
  { id: 2, name: "Carlos Mendez", role: "Dance Instructor", initial: "C", rating: 5, text: "As an instructor myself, I've learned so much from their approach to teaching partnerwork. The platform is intuitive, and the content is world-class. Highly recommend!" },
  { id: 3, name: "Maria Santos", role: "Intermediate Dancer", initial: "M", rating: 5, text: "I was stuck in a plateau for months. After just 3 weeks with Marco & Sara's platform, I broke through and my confidence on the dance floor has skyrocketed!" },
  { id: 4, name: "David Kim", role: "Beginner Dancer", initial: "D", rating: 5, text: "Starting as a complete beginner, I was nervous. But the progression is so well-structured, and Sara's styling classes gave me confidence I never thought I'd have." },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const resetTimer = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => setActiveIndex(p => (p + 1) % testimonials.length), 5000);
  }, []);

  useEffect(() => { resetTimer(); return () => { if (intervalRef.current) clearInterval(intervalRef.current); }; }, [resetTimer]);

  const goTo = (i: number) => { setActiveIndex(i); resetTimer(); };

  return (
    <section ref={ref} className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.01] to-black" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[30%] left-[5%] w-[300px] h-[300px] bg-amber-500/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-[30%] right-[5%] w-[300px] h-[300px] bg-orange-500/6 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
            <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
            <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Testimonials</span>
          </div>
          <h2 className="text-center leading-[0.9] tracking-tighter">
            <span className="block text-[clamp(0.8rem,1.5vw,1.1rem)] font-semibold tracking-[0.35em] text-white/30 uppercase mb-3">What</span>
            <span className="block text-[clamp(2.5rem,6vw,5rem)] font-black text-gradient">DANCERS SAY</span>
          </h2>
        </div>

        {/* ── Testimonial Carousel ── */}
        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-[280px]">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`transition-all duration-700 ${
                  i === activeIndex
                    ? 'opacity-100 relative translate-y-0'
                    : 'opacity-0 absolute inset-0 pointer-events-none translate-y-4'
                }`}
              >
                <div className="bg-white/[0.03] backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/[0.06]">
                  {/* Quote mark */}
                  <div className="text-amber-500/15 text-7xl font-serif leading-none mb-4 select-none">&ldquo;</div>

                  <p className="text-base md:text-lg text-white/60 leading-relaxed mb-10 font-light -mt-6">
                    {t.text}
                  </p>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20 flex items-center justify-center">
                      <span className="text-amber-400/80 text-sm font-bold">{t.initial}</span>
                    </div>
                    <div>
                      <h4 className="text-white/80 font-bold text-sm">{t.name}</h4>
                      <p className="text-white/30 text-xs uppercase tracking-wider">{t.role}</p>
                    </div>
                    <div className="ml-auto flex items-center space-x-0.5">
                      {[...Array(t.rating)].map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 text-amber-400/60" fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ── Controls ── */}
          <div className="flex items-center justify-center space-x-5 mt-10">
            <button
              onClick={() => goTo((activeIndex - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-white/[0.08] hover:border-amber-500/20 flex items-center justify-center text-white/30 hover:text-white/60 transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center space-x-2.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className={`transition-all duration-500 rounded-full ${
                    i === activeIndex
                      ? 'w-8 h-2 bg-gradient-to-r from-amber-400 to-orange-500'
                      : 'w-2 h-2 bg-white/15 hover:bg-white/30'
                  }`}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => goTo((activeIndex + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full border border-white/[0.08] hover:border-amber-500/20 flex items-center justify-center text-white/30 hover:text-white/60 transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
