"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Music, Sparkles, Star, Check, ArrowRight, Play, RefreshCw, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LadiesStylingPage() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const contentCategories = [
    {
      title: "Arms Technique",
      description: "Master elegant arm movements and port de bras",
      icon: Sparkles,
      image: "/sara-red-dress.jpg",
      color: "from-pink-500 to-purple-500"
    },
    {
      title: "Body Movement",
      description: "Learn sensual body waves and isolations",
      icon: Heart,
      image: "/sara-red-top.jpg",
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Footwork (Pasitos)",
      description: "Perfect your footwork with style and precision",
      icon: Star,
      image: "/sara-beige-top.jpg",
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Choreography",
      description: "Complete choreographies with musicality",
      icon: Music,
      image: "/sara-purple-outfit.jpg",
      color: "from-orange-500 to-red-500"
    }
  ];

  const classStructure = [
    { week: "Class 1", focus: "Arms Technique", description: "Elegant port de bras and arm styling" },
    { week: "Class 2", focus: "Body Movements", description: "Sensual body waves and isolations" },
    { week: "Class 3", focus: "Footwork (Pasitos)", description: "Clean and stylish footwork patterns" },
    { week: "Class 4", focus: "Choreography", description: "Complete choreography with musicality" }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 will-change-transform" style={{ transform: `translateY(${scrollY * 0.25}px) scale(1.1)` }}>
            <Image
              src="/category-sara.jpg"
              alt="Sara Panero Lady Style"
              fill
              className="object-cover"
              style={{ objectPosition: '50% 30%' }}
              priority
              quality={100}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black" />
        </div>

        <div className="absolute inset-0 noise pointer-events-none" />

        <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-pink-500/8 rounded-full blur-[100px] animate-float" />
        <div className="absolute bottom-20 right-10 w-64 h-64 md:w-96 md:h-96 bg-pink-500/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center pt-24 sm:pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <Heart className="w-3.5 h-3.5 text-pink-400" fill="currentColor" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Bachata Lady Style Queen</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight max-w-5xl mx-auto px-4">
              <span className="text-white/30 tracking-[0.35em] uppercase text-sm sm:text-base block mb-4">Learn to Dance</span>
              <span className="text-gradient">LADY STYLING</span>
              <span className="block text-white/80 text-2xl sm:text-3xl md:text-4xl mt-4 font-bold tracking-normal">with Sara Panero</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/40 leading-relaxed max-w-3xl mx-auto px-4">
              Get inspired by the &ldquo;Bachata Lady Style Queen&rdquo; and learn her technique, musicality, fluidity and style step by step.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 sm:pt-6 px-4">
              <Link
                href="/join"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/25"
              >
                <span>Start Your Free Trial</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border border-white/[0.15] rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-pink-400/60 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-black">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/8 rounded-full blur-[100px] animate-float" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Content Library</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95] mb-6">
              <span className="text-white/30 tracking-[0.35em] uppercase text-xs sm:text-sm block mb-3">Explore My</span>
              <span className="text-gradient">Bachata Lady Style</span>
              <span className="text-white/80 block mt-1"> Content</span>
            </h2>
            <p className="text-base sm:text-lg text-white/40 max-w-3xl mx-auto">
              Experience premium content designed to take your dance to the next level. As a member you can take your ticket and commit to the ride - anytime, anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto px-4">
            {contentCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative h-[450px] sm:h-[400px] md:h-96 rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06] hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-10 group-hover:opacity-15 transition-opacity duration-500`} />

                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                    <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                      <category.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white/80 mb-2 drop-shadow-lg">{category.title}</h3>
                    <p className="text-white/40 text-sm sm:text-base drop-shadow-md font-medium">{category.description}</p>

                    <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg w-fit">
                      <span>Best Content</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ermes Dance Collaboration */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-black">
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-500/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }} />

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-7xl mx-auto relative rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06]">
            <div className="absolute inset-0">
              <Image
                src="/sara-ermes-boots.jpg"
                alt="Ermes Dance Boots by Sara Panero"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
              <div className="hidden lg:block min-h-[600px]" />

              <div className="p-12 lg:p-16 space-y-6 bg-gradient-to-l from-black/95 via-black/90 to-transparent backdrop-blur-sm">
                <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
                  <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Limited Edition</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[0.95]">
                  <span className="text-white/30 tracking-[0.35em] uppercase text-xs sm:text-sm block mb-3">Collaboration</span>
                  <span className="text-white/80">Ermes Dance</span><br />
                  <span className="text-gradient">by Sara Panero</span>
                </h2>
                <p className="text-lg text-white/40 leading-relaxed">
                  Check out my BRAND NEW BOOTS in collaboration with Ermes Dance.
                </p>
                <div className="flex items-center space-x-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-pink-400" />
                    <span className="text-white/80 font-semibold">Professional Quality</span>
                  </div>
                </div>
                <p className="text-2xl font-black text-gradient-fire animate-pulse">
                  *LIMITED EDITION*
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center space-x-2 px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-amber-500/25"
                >
                  <span>Get Yours Now</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class Structure */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-black">
        <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-pink-500/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Methodology</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95] mb-6">
              <span className="text-white/30 tracking-[0.35em] uppercase text-xs sm:text-sm block mb-3">Are You Ready To</span>
              <span className="text-gradient">Level Up</span>
              <span className="text-white/80 block mt-1"> Your Bachata?!</span>
            </h2>
            <p className="text-base sm:text-lg text-white/40 max-w-3xl mx-auto">
              Students all over the world are taking their dance to the next level with my step by step methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto mb-16 px-4">
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-black text-white/80 mb-6 sm:mb-8">Class Structure</h3>
              <p className="text-sm sm:text-base text-white/40 mb-6">Each week I&apos;ll work on specific themes:</p>
              {classStructure.map((item, index) => (
                <div key={index} className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-base sm:text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg md:text-xl font-bold text-white/80 mb-1 sm:mb-2">{item.focus}</h4>
                    <p className="text-xs sm:text-sm md:text-base text-white/40">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 sm:p-6 md:p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white/80 mb-3 sm:mb-4">Take it at your pace</h3>
                <p className="text-sm sm:text-base text-white/40 leading-relaxed">
                  Once we upload each class you will have 12 months to watch it. You will have the ability to hone your skills through repetition.
                </p>
              </div>

              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 sm:p-6 md:p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <RefreshCw className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white/80 mb-3 sm:mb-4">Rewind and Rewatch</h3>
                <p className="text-sm sm:text-base text-white/40 leading-relaxed">
                  Unlimited amount of practice. Head to your catalog to find all the classes. You&apos;ll never be out of Bachata practice videos to choose from.
                </p>
              </div>

              <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 sm:p-6 md:p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white/80 mb-3 sm:mb-4">Comprehensive Library</h3>
                <p className="text-sm sm:text-base text-white/40 leading-relaxed">
                  Access all classes from the previous 12 months. Build your skills progressively with our growing library.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-black">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/8 rounded-full blur-[100px]" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Pricing</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95] mb-6">
              <span className="text-white/30 tracking-[0.35em] uppercase text-xs sm:text-sm block mb-3">Simple &</span>
              <span className="text-gradient">Flexible Pricing</span>
            </h2>
            <p className="text-base sm:text-lg text-white/40 max-w-3xl mx-auto">
              Every plan starts with a 7-day trial. Enjoy your membership by clicking on the plan that suits you best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto px-4">
            {/* Monthly */}
            <div className="relative group">
              <div className="relative bg-white/[0.03] border border-white/[0.06] rounded-2xl p-5 sm:p-6 md:p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300 transform hover:-translate-y-2">
                <div className="text-center mb-8">
                  <h3 className="text-2xl sm:text-3xl font-black text-white/80 mb-4">Lady Style Monthly</h3>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-5xl sm:text-6xl font-black text-gradient">30€</span>
                  </div>
                  <p className="text-amber-400 font-bold text-sm">1 Day Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {[
                    "2 New Classes Per Month",
                    "Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time",
                    "Intermediate/Advanced Level",
                    "Classes in English and Spanish",
                    "Access to all classes from the previous 12 months"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-0.5 rounded-full bg-amber-500/15 border border-amber-500/15 flex items-center justify-center">
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                      </div>
                      <span className="text-sm sm:text-base text-white/40">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-center rounded-full text-sm font-bold transition-all duration-300 transform group-hover:scale-105 shadow-lg"
                >
                  Start Your Free Trial
                </Link>
              </div>
            </div>

            {/* Biannual — Popular */}
            <div className="relative group">
              <div className="absolute -inset-[1px] bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl blur-sm opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              <div className="relative bg-white/[0.03] border border-amber-500/40 rounded-2xl p-5 sm:p-6 md:p-8 hover:bg-white/[0.05] transition-all duration-300 transform hover:-translate-y-2">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full">
                  <span className="text-[11px] font-semibold text-white uppercase tracking-[0.2em]">Best Value</span>
                </div>

                <div className="text-center mb-8 mt-4">
                  <h3 className="text-2xl sm:text-3xl font-black text-white/80 mb-4">Lady Style Biannual</h3>
                  <p className="text-white/25 text-sm mb-4">(6 months)</p>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-5xl sm:text-6xl font-black text-gradient">159€</span>
                  </div>
                  <p className="text-amber-400 font-bold text-sm">7 Days Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {[
                    "2 New Classes Per Month",
                    "Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time",
                    "Intermediate/Advanced Level",
                    "Classes in English and Spanish",
                    "Access to all classes from the previous 12 months"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-0.5 rounded-full bg-amber-500/15 border border-amber-500/15 flex items-center justify-center">
                        <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
                      </div>
                      <span className="text-sm sm:text-base text-white/40">{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-center rounded-full text-sm font-bold transition-all duration-300 transform group-hover:scale-105 shadow-lg shadow-amber-500/25"
                >
                  Start Your 7-Day Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/5 to-purple-500/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/8 rounded-full blur-[100px]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Start Today</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[0.95] px-4">
              <span className="text-white/30 tracking-[0.35em] uppercase text-xs sm:text-sm block mb-3">Level Up Your</span>
              <span className="text-gradient">Bachata Lady Style</span>
              <span className="text-white/80 block mt-2">With Sara Panero</span>
            </h2>

            <p className="text-lg sm:text-xl text-white/40 leading-relaxed px-4">
              Everyone should have access to the world&apos;s greatest Bachata instructor.
            </p>

            <Link
              href="/join"
              className="inline-flex items-center space-x-2 px-10 sm:px-12 py-5 sm:py-6 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-amber-500/25"
            >
              <span>Start Your Free 7-Day Trial</span>
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
