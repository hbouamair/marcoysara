'use client';

import { useEffect, useRef, useState } from 'react';
import { Users, Sparkles, Crown, Music, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
  { id: 1, icon: Users, title: "Marco & Sara's Partnerwork", subtitle: "Connection that commands attention.", detail: "Master musicality, tension, and teamwork from the most iconic duo in Bachata.", link: "/partnerwork", image: "/category-partnerwork.jpg" },
  { id: 2, icon: Sparkles, title: "Sara's Lady Styling", subtitle: "Elegance, power, and grace — redefined.", detail: "Sara teaches technique, fluidity, and how to shine with confidence in every phrase.", link: "/ladies-styling", image: "/category-sara.jpg" },
  { id: 3, icon: Crown, title: "Marco's Men Styling", subtitle: "Own the floor with masculine energy.", detail: "Learn the sharp, grounded movements and control that define Marco's signature style.", link: "/mens-styling", image: "/category-marco.jpg" },
  { id: 4, icon: Star, title: "Grupo Esencia", subtitle: "Train like a performer, dance like a pro.", detail: "Access elite-level choreos and signature combos from Marco's performance team.", link: "/grupo-esencia", image: "/category-grupo.jpg" },
  { id: 5, icon: Music, title: "Choreographies on Music", subtitle: "Interpret the song, don't just dance to it.", detail: "Build routines that bring music to life with detail, dynamics, and emotion.", link: "/musicality", image: "/category-performance.jpg" },
];

export default function Categories() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="classes" ref={ref} className="relative py-32 md:py-40 overflow-hidden">
      {/* BG */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-orange-500/8 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />
            <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Our Programs</span>
          </div>
          <h2 className="text-center leading-[0.9] tracking-tighter">
            <span className="block text-[clamp(0.8rem,1.5vw,1.1rem)] font-semibold tracking-[0.35em] text-white/30 uppercase mb-3">Master the</span>
            <span className="block text-[clamp(2.5rem,6vw,5rem)] font-black text-gradient">ART OF MUSICALITY</span>
          </h2>
          <p className="text-sm sm:text-base text-white/35 max-w-xl mx-auto mt-6 font-light">
            Unlock the elegance, fluidity, and presence that set Marco & Sara apart
          </p>
        </div>

        {/* ── Cards Grid ── */}
        <div className="max-w-6xl mx-auto">
          {/* Featured large card */}
          <CategoryCard cat={categories[0]} visible={visible} delay={0} large />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <CategoryCard cat={categories[1]} visible={visible} delay={100} />
            <CategoryCard cat={categories[2]} visible={visible} delay={200} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
            <CategoryCard cat={categories[3]} visible={visible} delay={300} />
            <CategoryCard cat={categories[4]} visible={visible} delay={400} />
          </div>
        </div>

        {/* ── CTA ── */}
        <div className={`text-center mt-16 transition-all duration-1000 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link
            href="/catalog"
            className="group inline-flex items-center space-x-2.5 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-sm tracking-wide uppercase rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-amber-500/25 hover:scale-105"
          >
            <span>View All Classes</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ cat, visible, delay, large }: { cat: typeof categories[0]; visible: boolean; delay: number; large?: boolean }) {
  const Icon = cat.icon;
  return (
    <Link
      href={cat.link}
      className={`group relative block overflow-hidden rounded-2xl transition-all duration-700 ${
        large ? 'h-[400px] md:h-[480px]' : 'h-[320px] md:h-[380px]'
      } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Image src={cat.image} alt={cat.title} fill className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10" />
      <div className="absolute inset-0 border border-white/[0.06] rounded-2xl group-hover:border-amber-500/15 transition-colors duration-500" />

      <div className="relative h-full flex flex-col justify-end p-7 md:p-9">
        <div className="w-10 h-10 bg-white/[0.08] backdrop-blur-md rounded-full flex items-center justify-center border border-white/[0.1] mb-4">
          <Icon className="w-5 h-5 text-amber-400/80" strokeWidth={1.5} />
        </div>
        <h3 className={`font-black text-white leading-tight tracking-tight mb-2 ${large ? 'text-2xl md:text-4xl' : 'text-xl md:text-2xl'}`}>
          {cat.title}
        </h3>
        <p className={`font-medium text-white/50 leading-snug mb-1 ${large ? 'text-base' : 'text-sm'}`}>{cat.subtitle}</p>
        <p className="text-white/30 text-xs sm:text-sm leading-relaxed font-light max-w-lg">{cat.detail}</p>
        <div className="mt-5 inline-flex items-center space-x-2 text-white/40 group-hover:text-amber-400 transition-all duration-300 group-hover:translate-x-1">
          <span className="text-xs font-semibold uppercase tracking-wider">Explore</span>
          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
        </div>
      </div>
    </Link>
  );
}
