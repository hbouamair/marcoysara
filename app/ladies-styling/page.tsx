"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Music, Sparkles, Star, Check, ArrowRight, Play, RefreshCw, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LadiesStylingPage() {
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

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/category-sara.jpg"
            alt="Sara Panero Lady Style"
            fill
            className="object-cover"
            style={{ objectPosition: '50% 30%' }}
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-500/20 backdrop-blur-xl rounded-full border border-pink-500/40 mb-6">
              <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
              <span className="text-pink-300 font-bold text-sm uppercase tracking-widest">Bachata Lady Style Queen</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight max-w-5xl mx-auto">
              Learn to Dance<br/>
              <span className="text-gradient">Bachata Lady Style</span><br/>
              with Sara Panero
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Get inspired by the &ldquo;Bachata Lady Style Queen&rdquo; and learn her technique, musicality, fluidity and style step by step.
            </p>

            <div className="flex items-center justify-center space-x-4 pt-6">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-pink-500/30"
              >
                <span>Start Your Free Trial</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-pink-500 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-pink-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Explore My <span className="text-gradient">Bachata Lady Style</span> Content
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experience premium content designed to take your dance to the next level. As a member you can take your ticket and commit to the ride - anytime, anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {contentCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative h-96 rounded-3xl overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Lighter gradient overlay for better image visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-20`}></div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className={`w-14 h-14 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl`}>
                      <category.icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="text-2xl font-black text-white mb-2 drop-shadow-lg">{category.title}</h3>
                    <p className="text-gray-200 text-sm drop-shadow-md">{category.description}</p>
                    
                    <div className="mt-4 inline-flex items-center space-x-2 text-pink-400 font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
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
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 to-purple-500/10"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-7xl mx-auto relative rounded-3xl overflow-hidden border border-pink-500/30">
            {/* Full-width background image */}
            <div className="absolute inset-0">
              <Image
                src="/sara-ermes-boots.jpg"
                alt="Ermes Dance Boots by Sara Panero"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Content overlay on the right (black space area) */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2">
              {/* Empty column for Sara&apos;s image area on the left */}
              <div className="hidden lg:block min-h-[600px]"></div>
              
              <div className="p-12 lg:p-16 space-y-6 bg-gradient-to-l from-black/95 via-black/90 to-transparent backdrop-blur-sm">
                <div className="inline-block px-4 py-2 bg-pink-500/30 rounded-full border border-pink-500/50 backdrop-blur-md">
                  <span className="text-pink-200 font-bold text-xs uppercase tracking-wider">Limited Edition</span>
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                  Ermes Dance<br/>
                  <span className="text-gradient">by Sara Panero</span>
                </h2>
                <p className="text-xl text-gray-200 leading-relaxed">
                  Check out my BRAND NEW BOOTS in collaboration with Ermes Dance.
                </p>
                <div className="flex items-center space-x-4 py-2">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-pink-400" />
                    <span className="text-white font-semibold">Professional Quality</span>
                  </div>
                </div>
                <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 animate-pulse">
                  *LIMITED EDITION*
                </p>
                <Link
                  href="#"
                  className="inline-flex items-center space-x-2 px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-pink-500/40"
                >
                  <span>Get Yours Now</span>
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Class Structure */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Are You Ready To <span className="text-gradient">Level Up</span> Your Bachata?!
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Students all over the world are taking their dance to the next level with my step by step methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto mb-16">
            {/* Class Structure */}
            <div className="space-y-6">
              <h3 className="text-3xl font-black text-white mb-8">Class Structure</h3>
              <p className="text-gray-300 mb-6">Each week I&apos;ll work on specific themes:</p>
              {classStructure.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 hover:border-pink-500/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">{item.focus}</h4>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Play className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Take it at your pace</h3>
                <p className="text-gray-300">
                  Once we upload each class you will have 12 months to watch it. You will have the ability to hone your skills through repetition.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Rewind and Rewatch</h3>
                <p className="text-gray-300">
                  Unlimited amount of practice. Head to your catalog to find all the classes. You&apos;ll never be out of Bachata practice videos to choose from.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-pink-500/20 p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-4">Comprehensive Library</h3>
                <p className="text-gray-300">
                  Access all classes from the previous 12 months. Build your skills progressively with our growing library.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
              Simple and <span className="text-gradient">Flexible Pricing</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Every plan starts with a 7-day trial. Enjoy your membership by clicking on the plan that suits you best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Monthly Plan */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border-2 border-pink-500/30 hover:border-pink-500 transition-all duration-300 p-8 transform hover:-translate-y-2">
                <div className="text-center mb-8">
                  <h3 className="text-3xl font-black text-white mb-4">Lady Style Monthly</h3>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-6xl font-black text-gradient">30€</span>
                  </div>
                  <p className="text-pink-400 font-bold">1 Day Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">2 New Classes Per Month</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Intermediate/Advanced Level</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Classes in English and Spanish</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Access to all classes from the previous 12 months</span>
                  </li>
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-center font-bold text-lg rounded-2xl transition-all duration-300 transform group-hover:scale-105"
                >
                  Start Your Free Trial
                </Link>
              </div>
            </div>

            {/* Biannual Plan */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border-2 border-pink-500 p-8 transform hover:-translate-y-2 transition-all duration-300">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full">
                  <span className="text-white font-bold text-sm uppercase tracking-wider">Best Value</span>
                </div>

                <div className="text-center mb-8 mt-4">
                  <h3 className="text-3xl font-black text-white mb-4">Lady Style Biannual</h3>
                  <p className="text-gray-400 text-sm mb-4">(6 months)</p>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-6xl font-black text-gradient">159€</span>
                  </div>
                  <p className="text-pink-400 font-bold">7 Days Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">2 New Classes Per Month</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Intermediate/Advanced Level</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Classes in English and Spanish</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-6 h-6 text-pink-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">Access to all classes from the previous 12 months</span>
                  </li>
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-center font-bold text-lg rounded-2xl transition-all duration-300 transform group-hover:scale-105 shadow-lg shadow-pink-500/30"
                >
                  Start Your 7-Day Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-black text-white">
              Level Up Your <span className="text-gradient">Bachata Lady Style</span><br/>
              With Sara Panero
            </h2>

            <p className="text-2xl text-gray-300 leading-relaxed">
              Everyone should have access to the world&apos;s greatest Bachata instructor.
            </p>

            <Link
              href="/join"
              className="inline-flex items-center space-x-2 px-12 py-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-bold text-2xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-pink-500/30"
            >
              <span>Start Your Free 7-Day Trial</span>
              <ArrowRight className="w-7 h-7" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

