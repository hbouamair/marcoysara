'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Play } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-background.jpg')" }}
        ></div>
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90"></div>
        {/* Additional gradient overlay - warm tones */}
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-orange-500/10"></div>
      </div>

      {/* Floating Elements - Warm elegant tones */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div
          className={`space-y-8 transition-all duration-1000 transform ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-amber-500/30 animate-fade-in">
            <Play className="w-4 h-4 text-amber-400" fill="currentColor" />
            <span className="text-sm font-medium text-white">The Art of Musicality</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight px-4">
            <span className="block text-white animate-slide-up">WHERE</span>
            <span className="block text-gradient animate-slide-up" style={{ animationDelay: '0.1s' }}>
              MOVEMENT
            </span>
            <span className="block text-white animate-slide-up" style={{ animationDelay: '0.2s' }}>
              MEETS
            </span>
            <span className="block text-gradient-fire animate-slide-up" style={{ animationDelay: '0.3s' }}>
              MUSIC
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed animate-fade-in px-4"
            style={{ animationDelay: '0.5s' }}
          >
            The method Marco & Sara use to train dancers who want more than choreos — they want{' '}
            <span className="text-pink-400 font-semibold">presence</span>,{' '}
            <span className="text-purple-400 font-semibold">control</span>, and{' '}
            <span className="text-indigo-400 font-semibold">musicality</span> that turns heads.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in px-4"
            style={{ animationDelay: '0.7s' }}
          >
            <Link
              href="/join"
              className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold text-base sm:text-lg rounded-full transition-all duration-300 transform hover:scale-105 glow overflow-hidden text-center"
            >
              <span className="relative z-10">Start Your Transformation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Link>
            <Link
              href="#classes"
              className="group w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-md text-white font-bold text-base sm:text-lg rounded-full border-2 border-white/30 hover:border-pink-400 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 text-center"
            >
              Explore Classes
            </Link>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto pt-8 sm:pt-12 animate-fade-in px-4"
            style={{ animationDelay: '0.9s' }}
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">500+</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Video Lessons</div>
            </div>
            <div className="text-center border-x border-white/20">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">50K+</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Students Worldwide</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-gradient">15+</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/50" />
      </div>
    </section>
  );
}


