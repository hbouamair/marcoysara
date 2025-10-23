'use client';

import { useState } from 'react';
import { Users, Sparkles, Crown, Music, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const categories = [
  {
    id: 1,
    icon: Users,
    title: "Marco & Sara's Partnerwork",
    description: "Connection that commands attention.",
    detail: "Master musicality, tension, and teamwork from the most iconic duo in Bachata.",
    gradient: "from-amber-500 to-orange-600",
    iconColor: "text-amber-400",
    link: "/partnerwork",
    image: "/category-partnerwork.jpg",
  },
  {
    id: 2,
    icon: Sparkles,
    title: "Sara's Lady Styling",
    description: "Elegance, power, and grace — redefined.",
    detail: "Sara teaches technique, fluidity, and how to shine with confidence in every phrase.",
    gradient: "from-emerald-500 to-teal-600",
    iconColor: "text-emerald-400",
    link: "/ladies-styling",
    image: "/category-sara.jpg",
  },
  {
    id: 3,
    icon: Crown,
    title: "Marco's Men Styling",
    description: "Own the floor with masculine energy and precision.",
    detail: "Learn the sharp, grounded movements and control that define Marco's signature style.",
    gradient: "from-stone-400 to-amber-600",
    iconColor: "text-stone-300",
    link: "/mens-styling",
    image: "/category-marco.jpg",
  },
  {
    id: 4,
    icon: Star,
    title: "Grupo Esencia",
    description: "Train like a performer, dance like a pro.",
    detail: "Access elite-level choreos and signature combos from Marco's performance team.",
    gradient: "from-yellow-500 to-orange-600",
    iconColor: "text-yellow-400",
    link: "/grupo-esencia",
    image: "/category-grupo.jpg",
  },
  {
    id: 5,
    icon: Music,
    title: "Choreographies on Music",
    description: "Interpret the song, don't just dance to it.",
    detail: "Build routines that bring music to life with detail, dynamics, and emotion.",
    gradient: "from-indigo-500 to-purple-600",
    iconColor: "text-indigo-400",
    link: "/musicality",
    image: "/category-performance.jpg",
  },
];

export default function Categories() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="classes" className="relative py-32 overflow-hidden">
      {/* Background with animated gradients */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute top-20 left-10 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <div className="inline-block mb-6">
            <span className="px-6 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-md rounded-full border border-amber-500/30 text-amber-400 font-semibold text-sm">
              OUR PROGRAMS
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Master the <br />
            <span className="text-gradient">Art of Musicality</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Unlock the elegance, fluidity, and presence that set Marco & Sara apart
          </p>
        </div>

        {/* Modern Asymmetric Grid */}
        <div className="max-w-7xl mx-auto">
          {/* Row 1: Featured Large Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Large Featured: Partnerwork */}
            <Link
              href={categories[0].link}
              onMouseEnter={() => setHoveredId(categories[0].id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative lg:col-span-2 h-[500px] animate-scale-in"
            >
              <div className="relative h-full rounded-3xl overflow-hidden">
                {/* Image */}
                <Image
                  src={categories[0].image}
                  alt={categories[0].title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
                
                {/* Glow Effect */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${categories[0].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="relative h-full flex flex-col justify-between p-10 md:p-12">
                    <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-500/40 w-fit shadow-lg">
                      <Users className="w-4 h-4 text-amber-400" />
                      <span className="text-amber-100 text-xs font-semibold uppercase tracking-wider">Featured Program</span>
                    </div>

                    <div className="space-y-5">
                      <div className="space-y-2">
                        <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] tracking-tight">
                          {categories[0].title.split("'s")[0]}
                          <span className="text-gradient block">{categories[0].title.includes("'s") ? "'s " + categories[0].title.split("'s")[1] : ""}</span>
                        </h3>
                      </div>
                      <p className="text-2xl font-semibold text-amber-100 max-w-lg leading-tight">
                        {categories[0].description}
                      </p>
                      <p className="text-base text-white/80 max-w-xl leading-relaxed font-light">
                        {categories[0].detail}
                      </p>
                      <div className="pt-4">
                        <div className="inline-flex items-center space-x-3 px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full border border-white/30 group-hover:border-amber-400 transition-all duration-300 group-hover:translate-x-2">
                          <span className="text-white font-bold text-base">Start Learning</span>
                          <ArrowRight className="w-5 h-5 text-amber-400" />
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            </Link>
          </div>

          {/* Row 2: Two Medium Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Sara's Styling */}
            <Link
              href={categories[1].link}
              onMouseEnter={() => setHoveredId(categories[1].id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-[400px] animate-scale-in"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="relative h-full rounded-3xl overflow-hidden">
                <Image
                  src={categories[1].image}
                  alt={categories[1].title}
                  fill
                  className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className={`absolute -inset-1 bg-gradient-to-br ${categories[1].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>

                <div className="relative h-full flex flex-col justify-end p-8 space-y-4">
                  <div className="mb-2">
                    <Sparkles className="w-14 h-14 text-emerald-400 drop-shadow-lg" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-4xl font-black text-white leading-tight tracking-tight">
                      {categories[1].title.replace("'s", "'s")}
                    </h3>
                    <p className="text-lg font-semibold text-emerald-100 leading-snug">
                      {categories[1].description}
                    </p>
                    <p className="text-white/80 text-sm leading-relaxed font-light">
                      {categories[1].detail}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="inline-flex items-center space-x-2 text-white font-bold group-hover:translate-x-2 transition-transform duration-300">
                      <span className="text-base">Explore</span>
                      <ArrowRight className="w-5 h-5 text-emerald-400" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Marco's Styling */}
            <Link
              href={categories[2].link}
              onMouseEnter={() => setHoveredId(categories[2].id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-[400px] animate-scale-in"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="relative h-full rounded-3xl overflow-hidden">
                <Image
                  src={categories[2].image}
                  alt={categories[2].title}
                  fill
                  className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className={`absolute -inset-1 bg-gradient-to-br ${categories[2].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>

                <div className="relative h-full flex flex-col justify-end p-8 space-y-4">
                  <div className="mb-2">
                    <Crown className="w-14 h-14 text-amber-400 drop-shadow-lg" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-4xl font-black text-white leading-tight tracking-tight">
                      {categories[2].title.replace("'s", "'s")}
                    </h3>
                    <p className="text-lg font-semibold text-amber-100 leading-snug">
                      {categories[2].description}
                    </p>
                    <p className="text-white/80 text-sm leading-relaxed font-light">
                      {categories[2].detail}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="inline-flex items-center space-x-2 text-white font-bold group-hover:translate-x-2 transition-transform duration-300">
                      <span className="text-base">Explore</span>
                      <ArrowRight className="w-5 h-5 text-amber-400" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Row 3: Two More Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Grupo Esencia */}
            <Link
              href={categories[3].link}
              onMouseEnter={() => setHoveredId(categories[3].id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-[350px] animate-scale-in"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="relative h-full rounded-3xl overflow-hidden">
                <Image
                  src={categories[3].image}
                  alt={categories[3].title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className={`absolute -inset-1 bg-gradient-to-br ${categories[3].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>

                <div className="relative h-full flex flex-col justify-end p-8 space-y-4">
                  <div className="mb-2">
                    <Star className="w-14 h-14 text-yellow-400 drop-shadow-lg" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black text-white leading-tight tracking-tight">
                      {categories[3].title}
                    </h3>
                    <p className="text-base font-semibold text-yellow-100 leading-snug">
                      {categories[3].description}
                    </p>
                    <p className="text-white/80 text-sm leading-relaxed font-light">
                      {categories[3].detail}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="inline-flex items-center space-x-2 text-white font-bold group-hover:translate-x-2 transition-transform duration-300">
                      <span className="text-base">Explore</span>
                      <ArrowRight className="w-5 h-5 text-yellow-400" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Choreographies */}
            <Link
              href={categories[4].link}
              onMouseEnter={() => setHoveredId(categories[4].id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-[350px] animate-scale-in"
              style={{ animationDelay: '0.4s' }}
            >
              <div className="relative h-full rounded-3xl overflow-hidden">
                <Image
                  src={categories[4].image}
                  alt={categories[4].title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                
                <div className={`absolute -inset-1 bg-gradient-to-br ${categories[4].gradient} rounded-3xl blur-2xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}></div>

                <div className="relative h-full flex flex-col justify-end p-8 space-y-4">
                  <div className="mb-2">
                    <Music className="w-14 h-14 text-indigo-400 drop-shadow-lg" strokeWidth={1.5} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black text-white leading-tight tracking-tight">
                      {categories[4].title}
                    </h3>
                    <p className="text-base font-semibold text-indigo-100 leading-snug">
                      {categories[4].description}
                    </p>
                    <p className="text-white/80 text-sm leading-relaxed font-light">
                      {categories[4].detail}
                    </p>
                  </div>
                  <div className="pt-2">
                    <div className="inline-flex items-center space-x-2 text-white font-bold group-hover:translate-x-2 transition-transform duration-300">
                      <span className="text-base">Explore</span>
                      <ArrowRight className="w-5 h-5 text-indigo-400" strokeWidth={2.5} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20 animate-fade-in">
          <Link
            href="/catalog"
            className="inline-flex items-center px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 glow"
          >
            View All Classes
            <ArrowRight className="ml-3 w-6 h-6" />
          </Link>
        </div>
      </div>
    </section>
  );
}


