'use client';

import { useEffect, useRef, useState } from 'react';
import { Play, Clock, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const featuredClasses = [
  {
    id: 1,
    title: "Niveles Choreography",
    instructor: "Sara Panero x Grupo Esencia",
    type: "Bootcamp",
    duration: "45 min",
    level: "Intermediate",
    thumbnail: "/featured-class-2.jpg",
    rating: 4.9,
  },
  {
    id: 2,
    title: "Partner Connection",
    instructor: "Marco & Sara",
    type: "Workshop",
    duration: "50 min",
    level: "Advanced",
    thumbnail: "/featured-class-1.jpg",
    rating: 5.0,
  },
  {
    id: 3,
    title: "No Me Toca",
    instructor: "Marco Espejo x Auto MG&N",
    type: "Choreography",
    duration: "50 min",
    level: "Advanced",
    thumbnail: "/featured-class-3.jpg",
    rating: 5.0,
  },
];

export default function FeaturedClasses() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
            <Play className="w-3 h-3 text-amber-400" fill="currentColor" />
            <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Trending Now</span>
          </div>
          <h2 className="text-center leading-[0.9] tracking-tighter">
            <span className="block text-[clamp(0.8rem,1.5vw,1.1rem)] font-semibold tracking-[0.35em] text-white/30 uppercase mb-3">Featured</span>
            <span className="block text-[clamp(2.5rem,6vw,5rem)] font-black text-gradient-fire">CLASSES</span>
          </h2>
          <p className="text-sm sm:text-base text-white/35 max-w-xl mx-auto mt-6 font-light">
            Watch, learn, and master with our top-rated video classes
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {featuredClasses.map((c, i) => (
            <div
              key={c.id}
              className={`group relative transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              <div className="relative bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/[0.06] hover:border-amber-500/20 transition-all duration-500 hover:-translate-y-2">
                {/* Thumbnail */}
                <div className="relative h-64 overflow-hidden">
                  <Image src={c.thumbnail} alt={c.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
                      <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
                    </div>
                  </div>

                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold text-white/70 uppercase tracking-wider border border-white/[0.08]">
                    {c.type}
                  </div>

                  <div className="absolute bottom-4 right-4 flex items-center space-x-1.5 px-3 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/[0.08]">
                    <Clock className="w-3 h-3 text-amber-400/70" />
                    <span className="text-[10px] font-bold text-white/70">{c.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors duration-300 leading-tight">
                    {c.title}
                  </h3>
                  <p className="text-white/30 font-medium text-xs uppercase tracking-wider">{c.instructor}</p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="px-3 py-1 bg-white/[0.05] text-white/40 rounded-full text-[10px] font-bold uppercase tracking-wider border border-white/[0.06]">
                      {c.level}
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <Star className="w-3.5 h-3.5 text-amber-400" fill="currentColor" />
                      <span className="text-white/50 font-bold text-sm">{c.rating}</span>
                    </div>
                  </div>

                  <Link
                    href={`/class/${c.id}`}
                    className="block w-full py-3 bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white text-center font-semibold text-sm rounded-xl transition-all duration-300 border border-white/[0.06] hover:border-white/[0.12]"
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── CTA ── */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            href="/catalog"
            className="group inline-flex items-center space-x-2.5 px-7 py-3.5 rounded-full border border-white/[0.08] hover:border-amber-500/20 text-white/50 hover:text-white font-semibold text-sm tracking-wide uppercase transition-all duration-300 hover:bg-white/[0.03]"
          >
            <span>Browse All Classes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}
