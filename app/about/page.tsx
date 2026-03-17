"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart,
  Award,
  Users,
  Globe,
  Music,
  Star,
  ArrowRight,
  Play,
  TrendingUp,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const achievements = [
    {
      icon: Award,
      number: "50+",
      label: "International Events",
      description: "Performed and taught worldwide",
    },
    {
      icon: Users,
      number: "100K+",
      label: "Students Globally",
      description: "Inspired dancers everywhere",
    },
    {
      icon: Music,
      number: "500+",
      label: "Classes Created",
      description: "Comprehensive curriculum",
    },
    {
      icon: Star,
      number: "15+",
      label: "Years Experience",
      description: "Masters of the art",
    },
  ];

  const values = [
    {
      title: "Musicality First",
      description:
        "We believe in dancing to the music, not just the beat. Every movement tells the story of the song.",
      icon: Music,
    },
    {
      title: "Connection & Flow",
      description:
        "Partner work is a conversation. We teach the language of connection through subtle leading and following.",
      icon: Heart,
    },
    {
      title: "Individual Expression",
      description:
        "Your style is your signature. We help you discover and develop your unique voice in dance.",
      icon: TrendingUp,
    },
    {
      title: "Global Community",
      description:
        "Dance connects us all. We're building a worldwide family of passionate bachata lovers.",
      icon: Globe,
    },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* ── Hero ── */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Parallax background */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `translateY(${scrollY * 0.25}px) scale(1.1)`,
            }}
          >
            <Image
              src="/hero-background.jpg"
              alt="Marco & Sara"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
        </div>

        {/* Grain */}
        <div className="absolute inset-0 noise pointer-events-none" />

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-[100px] animate-float" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Content — staggered reveal */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-10"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="flex justify-center"
            >
              <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
                <Heart className="w-3.5 h-3.5 text-amber-400" fill="currentColor" />
                <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                  About Us
                </span>
              </div>
            </motion.div>

            {/* Editorial heading */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
            >
              <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-4">
                Our
              </p>
              <h1 className="text-8xl md:text-9xl lg:text-[11rem] font-black leading-[0.85] tracking-tight text-gradient">
                Story
              </h1>
            </motion.div>

            {/* Sub-heading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto leading-relaxed font-light"
            >
              Two souls united by dance, inspiring thousands to discover the
              magic of bachata through musicality, connection, and authentic
              expression.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex items-center justify-center gap-4 pt-4"
            >
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold text-sm rounded-full transition-all duration-300 transform hover:scale-[1.03]"
              >
                <span>Join Our Journey</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button className="inline-flex items-center space-x-2 px-8 py-4 border border-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.05] rounded-full transition-all duration-300">
                <Play className="w-4 h-4" />
                <span className="font-semibold text-sm">Watch Story</span>
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center space-y-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/15 font-medium">
              Scroll
            </span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent relative overflow-hidden">
              <div className="absolute inset-0 w-full bg-gradient-to-b from-amber-400/60 to-transparent animate-pulse" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Their Story / Achievements ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        {/* Floating orb */}
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] animate-float -translate-y-1/2" />

        <div className="relative z-10 container mx-auto px-6">
          {/* Section heading */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
                <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                  Milestones
                </span>
              </div>
              <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                The
              </p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient">
                Journey
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-base md:text-lg text-white/40 leading-relaxed font-light"
            >
              What started as a shared passion for music and movement has
              evolved into a global mission to redefine how bachata is taught,
              felt, and experienced. Marco &amp; Sara have traveled the world,
              not just to perform, but to connect—to share their philosophy
              that dance is more than steps, it&apos;s a conversation with
              music, with your partner, and with yourself.
            </motion.p>
          </div>

          {/* Achievements grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500">
                  {/* Icon pill */}
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/[0.05] border border-white/[0.06] rounded-full mb-6 group-hover:border-amber-500/20 transition-colors duration-300">
                    <achievement.icon className="w-5 h-5 text-amber-400" />
                  </div>

                  <div className="text-4xl font-black text-gradient mb-1">
                    {achievement.number}
                  </div>
                  <div className="text-sm font-semibold text-white/80 mb-1.5">
                    {achievement.label}
                  </div>
                  <p className="text-xs text-white/25">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Individual Profiles ── */}
      <section className="relative py-32 overflow-hidden bg-black">
        <div className="absolute inset-0 noise pointer-events-none opacity-40" />

        {/* Floating orbs */}
        <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />
        <div
          className="absolute bottom-40 left-0 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: "3s" }}
        />

        <div className="relative z-10 container mx-auto px-6">
          {/* Section heading */}
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
                <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                  The Artists
                </span>
              </div>
              <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                Meet
              </p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient-fire">
                Marco &amp; Sara
              </h2>
            </motion.div>
          </div>

          {/* Sara */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-40 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[600px] rounded-2xl overflow-hidden group"
            >
              <Image
                src="/category-sara.jpg"
                alt="Sara Panero"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-flex items-center px-4 py-1.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-4">
                  <span className="text-[10px] uppercase tracking-wider text-white/50 font-semibold">
                    Founder &amp; Instructor
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white/90 mb-1">
                  Sara Panero
                </h3>
                <p className="text-lg text-amber-400 font-semibold">
                  The Artistic Soul
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6"
            >
              <div>
                <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                  Elegance in
                </p>
                <h3 className="text-4xl md:text-5xl font-black tracking-tight text-gradient">
                  Motion
                </h3>
              </div>

              <p className="text-base text-white/40 leading-relaxed">
                Sara brings a unique blend of classical dance training and
                bachata sensuality to create a style that&apos;s both
                technically precise and emotionally captivating. With a
                background in contemporary and ballet, she&apos;s
                revolutionized the way ladies&apos; styling is taught,
                emphasizing fluidity, grace, and musical interpretation.
              </p>

              <p className="text-base text-white/40 leading-relaxed">
                Known for her ability to break down complex movements into
                digestible techniques, Sara has become one of the most
                sought-after female instructors in the bachata world. Her
                &ldquo;Niveles&rdquo; choreographies have inspired thousands of
                dancers to push their creative boundaries.
              </p>

              <div className="space-y-3 pt-4">
                {[
                  "Specializes in Ladies' Styling & Musicality",
                  "Creator of Grupo Esencia",
                  "International Workshop Leader",
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-7 h-7 bg-amber-500/15 border border-amber-500/15 rounded-full flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 text-amber-400/70" fill="currentColor" />
                    </div>
                    <span className="text-sm text-white/60 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Marco */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="space-y-6 order-2 lg:order-1"
            >
              <div>
                <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                  Power &amp;
                </p>
                <h3 className="text-4xl md:text-5xl font-black tracking-tight text-gradient">
                  Precision
                </h3>
              </div>

              <p className="text-base text-white/40 leading-relaxed">
                Marco Espejo is a powerhouse of creativity and technical
                mastery. His background in various dance styles, combined with
                his deep understanding of musicality, has made him one of the
                most innovative choreographers in the bachata scene.
                Marco&apos;s teaching style is dynamic, energetic, and always
                evolving.
              </p>

              <p className="text-base text-white/40 leading-relaxed">
                With a natural ability to connect with students of all levels,
                Marco focuses on building strong foundations while encouraging
                dancers to develop their own unique style. His partnership work
                emphasizes clean leading, musicality, and creating memorable
                moments on the dance floor.
              </p>

              <div className="space-y-3 pt-4">
                {[
                  "Expert in Partner Work & Leading",
                  "Innovative Choreographer",
                  "World-Renowned Performer",
                ].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-7 h-7 bg-amber-500/15 border border-amber-500/15 rounded-full flex items-center justify-center">
                      <Star className="w-3.5 h-3.5 text-amber-400/70" fill="currentColor" />
                    </div>
                    <span className="text-sm text-white/60 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[600px] rounded-2xl overflow-hidden group order-1 lg:order-2"
            >
              <Image
                src="/category-marco.jpg"
                alt="Marco Espejo"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="inline-flex items-center px-4 py-1.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-4">
                  <span className="text-[10px] uppercase tracking-wider text-white/50 font-semibold">
                    Founder &amp; Instructor
                  </span>
                </div>
                <h3 className="text-4xl md:text-5xl font-black text-white/90 mb-1">
                  Marco Espejo
                </h3>
                <p className="text-lg text-amber-400 font-semibold">
                  The Creative Force
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        <div className="absolute bottom-0 right-1/4 w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />

        <div className="relative z-10 container mx-auto px-6">
          {/* Section heading */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
                <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                  What We Believe
                </span>
              </div>
              <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                Our
              </p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient">
                Philosophy
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-base md:text-lg text-white/40 max-w-2xl mx-auto mt-6 font-light"
            >
              More than just teaching steps, we&apos;re cultivating artists who
              understand the deeper language of dance.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500">
                  {/* Icon pill */}
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/[0.05] border border-white/[0.06] rounded-full mb-6 group-hover:border-amber-500/20 transition-colors duration-300">
                    <value.icon className="w-5 h-5 text-amber-400" />
                  </div>

                  <h3 className="text-xl font-bold text-white/80 mb-3">
                    {value.title}
                  </h3>

                  <p className="text-sm text-white/40 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute inset-0 noise pointer-events-none opacity-30" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-4">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Get Started
              </span>
            </div>

            <div>
              <p className="text-[11px] text-white/30 tracking-[0.35em] uppercase font-medium mb-3">
                Begin Your
              </p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient-fire">
                Transformation
              </h2>
            </div>

            <p className="text-base md:text-lg text-white/40 leading-relaxed font-light max-w-2xl mx-auto">
              Join thousands of dancers worldwide who have discovered the joy of
              authentic bachata expression with Marco &amp; Sara.
            </p>

            <div className="flex items-center justify-center gap-4 pt-6">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-10 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold text-sm rounded-full transition-all duration-300 transform hover:scale-[1.03]"
              >
                <span>Start Learning Today</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/catalog"
                className="inline-flex items-center space-x-2 px-10 py-4 border border-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.05] rounded-full transition-all duration-300 font-semibold text-sm"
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
