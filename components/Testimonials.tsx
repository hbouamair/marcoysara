'use client';

import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Sofia Rodriguez",
    role: "Professional Dancer",
    image: "bg-gradient-to-br from-pink-400 to-rose-600",
    rating: 5,
    text: "Marco & Sara's method completely transformed my dancing. I finally understand musicality in a way no other instructor has taught me. The attention to detail is incredible!",
  },
  {
    id: 2,
    name: "Carlos Mendez",
    role: "Dance Instructor",
    image: "bg-gradient-to-br from-purple-400 to-indigo-600",
    rating: 5,
    text: "As an instructor myself, I've learned so much from their approach to teaching partnerwork. The platform is intuitive, and the content is world-class. Highly recommend!",
  },
  {
    id: 3,
    name: "Maria Santos",
    role: "Intermediate Dancer",
    image: "bg-gradient-to-br from-orange-400 to-pink-600",
    rating: 5,
    text: "I was stuck in a plateau for months. After just 3 weeks with Marco & Sara's platform, I broke through and my confidence on the dance floor has skyrocketed!",
  },
  {
    id: 4,
    name: "David Kim",
    role: "Beginner Dancer",
    image: "bg-gradient-to-br from-cyan-400 to-blue-600",
    rating: 5,
    text: "Starting as a complete beginner, I was nervous. But the progression is so well-structured, and Sara's styling classes gave me confidence I never thought I'd have.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black"></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-pink-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What <span className="text-gradient">Dancers Say</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Join thousands of dancers worldwide transforming their skills
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`transition-all duration-500 ${
                  index === activeIndex
                    ? 'opacity-100 relative'
                    : 'opacity-0 absolute inset-0 pointer-events-none'
                }`}
              >
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 md:p-12 border border-white/10 relative overflow-hidden">
                  {/* Quote Icon */}
                  <div className="absolute top-8 right-8 opacity-10">
                    <Quote className="w-24 h-24 text-pink-400" fill="currentColor" />
                  </div>

                  <div className="relative z-10">
                    {/* Stars */}
                    <div className="flex items-center space-x-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                        />
                      ))}
                    </div>

                    {/* Testimonial Text */}
                    <p className="text-lg md:text-xl text-white leading-relaxed mb-8">
                      &ldquo;{testimonial.text}&rdquo;
                    </p>

                    {/* Author */}
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 rounded-full ${testimonial.image} flex items-center justify-center text-white text-2xl font-bold`}>
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-lg">
                          {testimonial.name}
                        </h4>
                        <p className="text-gray-400">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === activeIndex
                    ? 'w-12 h-3 bg-gradient-to-r from-pink-500 to-purple-600'
                    : 'w-3 h-3 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-in">
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">50K+</div>
            <div className="text-gray-400">Active Students</div>
          </div>
          <div className="text-center border-x border-white/10">
            <div className="text-4xl font-bold text-gradient mb-2">4.9/5</div>
            <div className="text-gray-400">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gradient mb-2">500+</div>
            <div className="text-gray-400">Video Lessons</div>
          </div>
        </div>
      </div>
    </section>
  );
}


