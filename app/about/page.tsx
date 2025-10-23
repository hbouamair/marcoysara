"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Award, Users, Globe, Music, Star, ArrowRight, Play, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  const achievements = [
    {
      icon: Award,
      number: "50+",
      label: "International Events",
      description: "Performed and taught worldwide"
    },
    {
      icon: Users,
      number: "100K+",
      label: "Students Globally",
      description: "Inspired dancers everywhere"
    },
    {
      icon: Music,
      number: "500+",
      label: "Classes Created",
      description: "Comprehensive curriculum"
    },
    {
      icon: Star,
      number: "15+",
      label: "Years Experience",
      description: "Masters of the art"
    }
  ];

  const values = [
    {
      title: "Musicality First",
      description: "We believe in dancing to the music, not just the beat. Every movement tells the story of the song.",
      icon: Music,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Connection & Flow",
      description: "Partner work is a conversation. We teach the language of connection through subtle leading and following.",
      icon: Heart,
      color: "from-red-500 to-orange-500"
    },
    {
      title: "Individual Expression",
      description: "Your style is your signature. We help you discover and develop your unique voice in dance.",
      icon: TrendingUp,
      color: "from-amber-500 to-yellow-500"
    },
    {
      title: "Global Community",
      description: "Dance connects us all. We're building a worldwide family of passionate bachata lovers.",
      icon: Globe,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hero-background.jpg"
            alt="Marco & Sara"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black"></div>
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-500/40 mb-6">
              <Heart className="w-4 h-4 text-amber-400" fill="currentColor" />
              <span className="text-amber-300 font-bold text-sm uppercase tracking-widest">Our Story</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tight">
              Marco & Sara
            </h1>

            <p className="text-2xl md:text-3xl text-gradient font-bold max-w-3xl mx-auto leading-tight">
              Where Movement Meets Music, Where Passion Meets Purpose
            </p>

            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Two souls united by dance, inspiring thousands to discover the magic of bachata through musicality, connection, and authentic expression.
            </p>

            <div className="flex items-center justify-center space-x-4 pt-6">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 glow"
              >
                <span>Join Our Journey</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <button className="inline-flex items-center space-x-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold text-lg rounded-full transition-all duration-300">
                <Play className="w-5 h-5" />
                <span>Watch Story</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-amber-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Their Story */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-8">
              The <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              What started as a shared passion for music and movement has evolved into a global mission to redefine how bachata is taught, felt, and experienced. Marco & Sara have traveled the world, not just to perform, but to connect—to share their philosophy that dance is more than steps, it&apos;s a conversation with music, with your partner, and with yourself.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-amber-500/50 transition-all duration-300 transform hover:-translate-y-2">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-5xl font-black text-gradient mb-2">
                    {achievement.number}
                  </div>
                  <div className="text-xl font-bold text-white mb-2">
                    {achievement.label}
                  </div>
                  <p className="text-gray-400 text-sm">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Profiles */}
      <section className="relative py-32 overflow-hidden bg-black">
        <div className="container mx-auto px-6">
          {/* Sara's Profile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-3xl overflow-hidden group"
            >
              <Image
                src="/category-sara.jpg"
                alt="Sara Panero"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-5xl font-black text-white mb-2">Sara Panero</h3>
                <p className="text-2xl text-amber-400 font-bold">The Artistic Soul</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-block px-4 py-2 bg-pink-500/20 rounded-full border border-pink-500/40">
                <span className="text-pink-300 font-bold text-sm uppercase tracking-wider">Founder & Instructor</span>
              </div>

              <h3 className="text-4xl font-black text-white">
                Elegance in <span className="text-gradient">Motion</span>
              </h3>

              <p className="text-lg text-gray-300 leading-relaxed">
                Sara brings a unique blend of classical dance training and bachata sensuality to create a style that&apos;s both technically precise and emotionally captivating. With a background in contemporary and ballet, she&apos;s revolutionized the way ladies&apos; styling is taught, emphasizing fluidity, grace, and musical interpretation.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                Known for her ability to break down complex movements into digestible techniques, Sara has become one of the most sought-after female instructors in the bachata world. Her &ldquo;Niveles&rdquo; choreographies have inspired thousands of dancers to push their creative boundaries.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">Specializes in Ladies&apos; Styling & Musicality</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">Creator of Grupo Esencia</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">International Workshop Leader</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Marco's Profile */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6 order-2 lg:order-1"
            >
              <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full border border-blue-500/40">
                <span className="text-blue-300 font-bold text-sm uppercase tracking-wider">Founder & Instructor</span>
              </div>

              <h3 className="text-4xl font-black text-white">
                Power & <span className="text-gradient">Precision</span>
              </h3>

              <p className="text-lg text-gray-300 leading-relaxed">
                Marco Espejo is a powerhouse of creativity and technical mastery. His background in various dance styles, combined with his deep understanding of musicality, has made him one of the most innovative choreographers in the bachata scene. Marco&apos;s teaching style is dynamic, energetic, and always evolving.
              </p>

              <p className="text-lg text-gray-300 leading-relaxed">
                With a natural ability to connect with students of all levels, Marco focuses on building strong foundations while encouraging dancers to develop their own unique style. His partnership work emphasizes clean leading, musicality, and creating memorable moments on the dance floor.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">Expert in Partner Work & Leading</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">Innovative Choreographer</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-amber-400" fill="currentColor" />
                  <span className="text-white font-semibold">World-Renowned Performer</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-3xl overflow-hidden group order-1 lg:order-2"
            >
              <Image
                src="/category-marco.jpg"
                alt="Marco Espejo"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-5xl font-black text-white mb-2">Marco Espejo</h3>
                <p className="text-2xl text-amber-400 font-bold">The Creative Force</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Our <span className="text-gradient">Philosophy</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              More than just teaching steps, we&apos;re cultivating artists who understand the deeper language of dance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700 hover:border-amber-500/50 transition-all duration-500 overflow-hidden">
                  {/* Gradient Accent */}
                  <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${value.color}`}></div>
                  
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4">
                    {value.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white">
              Ready to Begin Your <span className="text-gradient">Transformation?</span>
            </h2>

            <p className="text-2xl text-gray-300 leading-relaxed">
              Join thousands of dancers worldwide who have discovered the joy of authentic bachata expression with Marco & Sara.
            </p>

            <div className="flex items-center justify-center space-x-4 pt-6">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 glow"
              >
                <span>Start Learning Today</span>
                <ArrowRight className="w-6 h-6" />
              </Link>

              <Link
                href="/catalog"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md border-2 border-white/30 text-white font-bold text-xl rounded-full transition-all duration-300"
              >
                <span>Explore Classes</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

