"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, Music, TrendingUp, Star, Check, ArrowRight, Play, RefreshCw, BookOpen } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MensStylingPage() {
  const contentCategories = [
    {
      title: "Footwork",
      description: "Master masculine footwork with precision",
      icon: Zap,
      image: "/marco-vest-formal.jpg",
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "Body Movement",
      description: "Develop powerful and controlled body movement",
      icon: TrendingUp,
      image: "/marco-white-shirt.jpg",
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Musicality",
      description: "Express musicality through men&apos;s styling",
      icon: Music,
      image: "/marco-styling-pose.jpg",
      color: "from-stone-500 to-amber-600"
    },
    {
      title: "Choreography",
      description: "Complete choreographies with stage presence",
      icon: Star,
      image: "/marco-suit-smile.jpg",
      color: "from-red-500 to-orange-600"
    }
  ];

  const classStructure = [
    { week: "Class 1", focus: "Footwork", description: "Powerful and precise footwork patterns" },
    { week: "Class 2", focus: "Body Movement", description: "Masculine body isolations and control" },
    { week: "Class 3", focus: "Musicality", description: "Musical interpretation for men" },
    { week: "Class 4", focus: "Choreography", description: "Complete choreography with performance quality" }
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/category-marco.jpg"
            alt="Marco Espejo Men&apos;s Styling"
            fill
            className="object-cover"
            style={{ objectPosition: '50% 30%' }}
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-amber-500/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-64 h-64 md:w-96 md:h-96 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center pt-24 sm:pt-32 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            <div className="inline-flex items-center space-x-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-500/40 mb-4 sm:mb-6">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400" fill="currentColor" />
              <span className="text-amber-300 font-bold text-xs sm:text-sm uppercase tracking-widest">Power & Precision</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight max-w-5xl mx-auto px-4">
              Learn to Dance<br className="hidden sm:block"/>
              <span className="text-gradient"> Bachata Men&apos;s Styling</span><br className="hidden sm:block"/>
              <span className="block sm:inline"> with Marco Espejo</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto px-4">
              Master masculine energy, powerful movement, and stage presence with Marco&apos;s signature style and technique.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 sm:pt-6 px-4">
              <Link
                href="/join"
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 sm:px-10 py-4 sm:py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-base sm:text-lg md:text-xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg shadow-amber-500/30"
              >
                <span>Start Your Free Trial</span>
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator - hidden on mobile */}
        <div className="hidden sm:block absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-amber-500 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-amber-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Content Categories */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              Explore <span className="text-gradient">Men&apos;s Styling</span> Content
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Master masculine movement, powerful styling, and stage presence with Marco&apos;s comprehensive training program.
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
                <div className="relative h-[450px] sm:h-[400px] md:h-96 rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-amber-500/20 group-hover:border-amber-500/50 transition-all duration-500 shadow-2xl">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover object-center group-hover:scale-110 transition-transform duration-700"
                    quality={100}
                    priority={index < 2}
                  />
                  {/* Much lighter gradient overlay for better image visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                    <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-2xl`}>
                      <category.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-2 drop-shadow-2xl">{category.title}</h3>
                    <p className="text-gray-100 text-sm sm:text-base drop-shadow-xl font-medium">{category.description}</p>
                    
                    <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                      <span>Explore Content</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Structure */}
      <section className="relative py-20 sm:py-32 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              Ready to <span className="text-gradient">Level Up</span> Your Men&apos;s Styling?
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Join thousands of men worldwide mastering bachata styling with Marco&apos;s proven methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto mb-16 px-4">
            {/* Class Structure */}
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-black text-white mb-6 sm:mb-8">Class Structure</h3>
              <p className="text-sm sm:text-base text-gray-300 mb-6">Each week Marco focuses on specific themes:</p>
              {classStructure.map((item, index) => (
                <div key={index} className="flex items-start space-x-3 sm:space-x-4 p-4 sm:p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-black text-base sm:text-lg">{index + 1}</span>
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg md:text-xl font-bold text-white mb-1 sm:mb-2">{item.focus}</h4>
                    <p className="text-xs sm:text-sm md:text-base text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl border border-amber-500/20 p-5 sm:p-6 md:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white mb-3 sm:mb-4">Train at Your Pace</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Access classes for 12 months. Practice and perfect your technique through repetition at your own schedule.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl border border-amber-500/20 p-5 sm:p-6 md:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <RefreshCw className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white mb-3 sm:mb-4">Unlimited Practice</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Rewind, rewatch, and master every movement. Perfect your technique with unlimited access to all content.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl sm:rounded-2xl border border-amber-500/20 p-5 sm:p-6 md:p-8">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-stone-500 to-amber-600 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                  <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-black text-white mb-3 sm:mb-4">Complete Library</h3>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Access Marco&apos;s full catalog including choreographies, technique breakdowns, and performance tips.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16 sm:mb-20 px-4">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
              Simple and <span className="text-gradient">Flexible Pricing</span>
            </h2>
            <p className="text-base sm:text-xl text-gray-300 max-w-3xl mx-auto">
              Every plan starts with a 7-day trial. Choose the plan that works best for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto px-4">
            {/* Monthly Plan */}
            <div className="relative group">
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl border-2 border-amber-500/30 hover:border-amber-500 transition-all duration-300 p-5 sm:p-6 md:p-8 transform hover:-translate-y-2">
                <div className="text-center mb-8">
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">Men&apos;s Styling Monthly</h3>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-5xl sm:text-6xl font-black text-gradient">30€</span>
                  </div>
                  <p className="text-amber-400 font-bold">1 Day Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">2 New Classes Per Month</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Intermediate/Advanced Level</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Classes in English and Spanish</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Access to all classes from the previous 12 months</span>
                  </li>
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-center font-bold text-base sm:text-lg rounded-2xl transition-all duration-300 transform group-hover:scale-105 shadow-lg"
                >
                  Start Your Free Trial
                </Link>
              </div>
            </div>

            {/* Biannual Plan */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl sm:rounded-3xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl sm:rounded-3xl border-2 border-amber-500 p-5 sm:p-6 md:p-8 transform hover:-translate-y-2 transition-all duration-300">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full">
                  <span className="text-white font-bold text-xs sm:text-sm uppercase tracking-wider">Best Value</span>
                </div>

                <div className="text-center mb-8 mt-4">
                  <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">Men&apos;s Styling Biannual</h3>
                  <p className="text-gray-400 text-sm mb-4">(6 months)</p>
                  <div className="flex items-end justify-center space-x-2 mb-4">
                    <span className="text-5xl sm:text-6xl font-black text-gradient">159€</span>
                  </div>
                  <p className="text-amber-400 font-bold">7 Days Free Trial</p>
                </div>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">2 New Classes Per Month</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Uploaded on the 2nd and 4th Tuesdays - 8 PM Madrid Time</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Intermediate/Advanced Level</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Classes in English and Spanish</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Check className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base text-gray-300">Access to all classes from the previous 12 months</span>
                  </li>
                </ul>

                <Link
                  href="/join"
                  className="block w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-center font-bold text-base sm:text-lg rounded-2xl transition-all duration-300 transform group-hover:scale-105 shadow-lg shadow-amber-500/30"
                >
                  Start Your 7-Day Free Trial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white px-4">
              Master <span className="text-gradient">Men&apos;s Styling</span><br/>
              With Marco Espejo
            </h2>

            <p className="text-xl sm:text-2xl text-gray-300 leading-relaxed px-4">
              Join thousands of men learning powerful, masculine bachata styling from one of the world&apos;s best.
            </p>

            <Link
              href="/join"
              className="inline-flex items-center space-x-2 px-10 sm:px-12 py-5 sm:py-6 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xl sm:text-2xl rounded-full transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-amber-500/30"
            >
              <span>Start Your Free 7-Day Trial</span>
              <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

