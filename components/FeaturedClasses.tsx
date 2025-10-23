'use client';

import { Play, Clock, Star } from 'lucide-react';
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
  return (
    <section className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{ backgroundImage: "url('/grid.svg')", backgroundSize: '50px 50px' }}></div>
      </div>

      {/* Accent Lines */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Compact Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center space-x-2 px-6 py-2.5 bg-gradient-to-r from-red-500/20 to-pink-500/20 backdrop-blur-xl rounded-lg border border-red-500/30 mb-6">
            <Play className="w-4 h-4 text-red-400" fill="currentColor" />
            <span className="text-red-300 font-bold text-xs uppercase tracking-widest">Trending Now</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Featured <span className="text-gradient-fire">Classes</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Watch, learn, and master with our top-rated video classes
          </p>
        </div>

        {/* Uniform Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {featuredClasses.map((classItem, index) => (
            <div
              key={classItem.id}
              className="group relative animate-scale-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Card Container */}
              <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-800 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-amber-500/20">
                
                {/* Video Thumbnail */}
                <div className="relative h-72 overflow-hidden bg-gray-800">
                  <Image
                    src={classItem.thumbnail}
                    alt={classItem.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                  
                  {/* Video Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-red-600 hover:bg-red-500 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 cursor-pointer shadow-2xl">
                      <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg text-xs font-bold text-white flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-red-400" />
                    <span>{classItem.duration}</span>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1.5 bg-red-600/90 backdrop-blur-sm rounded-lg text-xs font-bold text-white uppercase tracking-wide">
                    {classItem.type}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition-colors duration-300 leading-tight">
                    {classItem.title}
                  </h3>

                  {/* Instructor */}
                  <p className="text-gray-400 font-medium text-sm">
                    {classItem.instructor}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center justify-between pt-2">
                    {/* Level */}
                    <span className="px-3 py-1 bg-amber-500/20 text-amber-400 rounded-lg text-xs font-bold uppercase tracking-wide border border-amber-500/30">
                      {classItem.level}
                    </span>

                    {/* Rating */}
                    <div className="flex items-center space-x-2">
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < Math.floor(classItem.rating) ? 'text-yellow-400' : 'text-gray-600'}`}
                            fill="currentColor"
                          />
                        ))}
                      </div>
                      <span className="text-white font-bold text-sm">{classItem.rating}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href={`/class/${classItem.id}`}
                    className="block w-full mt-4 py-3.5 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 text-white text-center font-bold rounded-xl transition-all duration-300 transform group-hover:scale-105 shadow-lg"
                  >
                    Start Learning
                  </Link>
                </div>

                {/* Hover Border Glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ boxShadow: '0 0 30px rgba(251, 191, 36, 0.3), inset 0 0 30px rgba(251, 191, 36, 0.1)' }}></div>
              </div>

              {/* Number Badge */}
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center font-black text-white text-lg shadow-lg border-4 border-black z-20">
                {index + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Browse All CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <Link
            href="/catalog"
            className="group inline-flex items-center space-x-3 px-8 py-4 bg-gray-900 hover:bg-gray-800 border-2 border-amber-500 hover:border-amber-400 text-white font-bold text-base rounded-xl transition-all duration-300 transform hover:scale-105"
          >
            <span>Browse All Classes</span>
            <svg className="w-5 h-5 text-amber-400 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}


