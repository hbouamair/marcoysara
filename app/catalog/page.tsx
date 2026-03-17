"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, Clock, Star, Play, Heart, Users, Music2, Sparkles, TrendingUp } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type ClassItem = {
  id: number;
  title: string;
  instructor: string;
  category: string;
  type: string;
  duration: string;
  level: string;
  thumbnail: string;
  rating: number;
  students: number;
  description: string;
};

export default function CatalogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { name: "All", icon: Sparkles, count: 0 },
    { name: "Partnerwork", icon: Users, count: 0 },
    { name: "Men's Styling", icon: Music2, count: 0 },
    { name: "Lady's Styling", icon: Heart, count: 0 },
    { name: "Musicality", icon: Music2, count: 0 },
    { name: "Grupo Esencia", icon: TrendingUp, count: 0 },
  ];

  const classes: ClassItem[] = [
    // PARTNERWORK
    {
      id: 1,
      title: "From Basic to Advanced",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "25:39",
      level: "All Levels",
      thumbnail: "/category-partnerwork.jpg",
      rating: 5.0,
      students: 3500,
      description: "Complete progression from basic to advanced partner work techniques"
    },
    {
      id: 2,
      title: "Intermediate Combination",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "31:01",
      level: "Intermediate",
      thumbnail: "/featured-class-1.jpg",
      rating: 5.0,
      students: 2800,
      description: "Intermediate combination focusing on smooth transitions and musicality"
    },
    {
      id: 3,
      title: "Intermediate Combination II",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "28:02",
      level: "Intermediate",
      thumbnail: "/category-partnerwork.jpg",
      rating: 4.9,
      students: 2650,
      description: "Build confidence with this beautiful intermediate combination"
    },
    {
      id: 4,
      title: "Bachata Fundamentals - 9 Lessons to Dance with Confidence",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Course",
      duration: "9 lessons",
      level: "Beginner",
      thumbnail: "/category-partnerwork.jpg",
      rating: 5.0,
      students: 4200,
      description: "Complete fundamentals course with 9 comprehensive lessons for confident dancing"
    },
    {
      id: 5,
      title: "Advanced Combination II",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "27:30",
      level: "Advanced",
      thumbnail: "/featured-class-1.jpg",
      rating: 5.0,
      students: 2100,
      description: "Advanced combination with complex patterns and styling"
    },
    {
      id: 6,
      title: "Improvisation Tips",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "39:07",
      level: "Intermediate",
      thumbnail: "/category-partnerwork.jpg",
      rating: 4.9,
      students: 3100,
      description: "Essential tips for improvising and creating your own combinations on the social dance floor"
    },
    {
      id: 7,
      title: "Leading + Following Part II",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "37:11",
      level: "All Levels",
      thumbnail: "/category-partnerwork.jpg",
      rating: 5.0,
      students: 3400,
      description: "Deep dive into leading and following techniques - Part II"
    },
    {
      id: 8,
      title: "Leading + Following Part I",
      instructor: "Marco & Sara",
      category: "Partnerwork",
      type: "Class",
      duration: "33:17",
      level: "All Levels",
      thumbnail: "/featured-class-1.jpg",
      rating: 5.0,
      students: 3400,
      description: "Master the fundamentals of leading and following - Part I"
    },

    // MEN'S STYLING
    {
      id: 17,
      title: "Footwork",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Class",
      duration: "25:30",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 5.0,
      students: 2400,
      description: "Master masculine footwork with style and precision"
    },
    {
      id: 18,
      title: "Body Movement",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Class",
      duration: "26:30",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 4.9,
      students: 2300,
      description: "Develop powerful and controlled body movement"
    },
    {
      id: 19,
      title: "Footwork II",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Class",
      duration: "19:24",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 4.8,
      students: 2100,
      description: "Advanced footwork combinations and variations"
    },
    {
      id: 20,
      title: "Musicality",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Class",
      duration: "20:42",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 4.9,
      students: 2200,
      description: "Express musicality through men's styling techniques"
    },
    {
      id: 21,
      title: "Choreography 'Ta Ma Buena Que Tu'",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Choreography",
      duration: "25:55",
      level: "Advanced",
      thumbnail: "/featured-class-3.jpg",
      rating: 5.0,
      students: 2000,
      description: "Complete choreography with advanced styling and stage presence"
    },
    {
      id: 22,
      title: "Choreography 'El Corazón Duele' Part III",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Choreography",
      duration: "21:24",
      level: "Advanced",
      thumbnail: "/category-marco.jpg",
      rating: 5.0,
      students: 1850,
      description: "Final part of the emotional 'El corazón duele' choreography"
    },
    {
      id: 23,
      title: "Choreography 'No Me Toca'",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Choreography",
      duration: "27:20",
      level: "Advanced",
      thumbnail: "/category-marco.jpg",
      rating: 5.0,
      students: 2100,
      description: "Powerful choreography showcasing men's styling excellence"
    },
    {
      id: 24,
      title: "Musicality Fundamentals",
      instructor: "Marco Espejo",
      category: "Men's Styling",
      type: "Class",
      duration: "25:01",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 4.9,
      students: 2400,
      description: "Foundation class for understanding musicality in men's styling"
    },

    // LADY'S STYLING
    {
      id: 9,
      title: "Footwork",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Class",
      duration: "33:18",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2900,
      description: "Master clean and stylish footwork techniques for bachata"
    },
    {
      id: 10,
      title: "Body Movement",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Class",
      duration: "24:02",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 4.9,
      students: 2700,
      description: "Learn sensual body waves and elegant movement quality"
    },
    {
      id: 11,
      title: "Arms Combination",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Class",
      duration: "24:14",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 4.8,
      students: 2600,
      description: "Beautiful arm combinations and port de bras for styling"
    },
    {
      id: 12,
      title: "Choreography 'Atrévete'",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Choreography",
      duration: "31:28",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2400,
      description: "Complete choreography to 'Atrévete' with styling and musicality"
    },
    {
      id: 13,
      title: "Niveles Choreography - Master the Art of Movement",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Course",
      duration: "6 lessons",
      level: "Intermediate",
      thumbnail: "/featured-class-2.jpg",
      rating: 5.0,
      students: 3800,
      description: "Sara's signature Niveles choreography - 6 comprehensive lessons"
    },
    {
      id: 14,
      title: "Choreography 'No Me Toca'",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Choreography",
      duration: "22:30",
      level: "Advanced",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2200,
      description: "Advanced choreography with complex styling and musicality"
    },
    {
      id: 15,
      title: "Choreography 'Volar'",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Choreography",
      duration: "31:08",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 4.9,
      students: 2500,
      description: "Beautiful 'Volar' choreography focusing on flow and expression"
    },
    {
      id: 16,
      title: "Choreography 'Dime'",
      instructor: "Sara Panero",
      category: "Lady's Styling",
      type: "Choreography",
      duration: "29:55",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 4.9,
      students: 2300,
      description: "Complete choreography to 'Dime' with styling details"
    },

    // MUSICALITY (Choreographies)
    {
      id: 25,
      title: "Choreography 'Atrévete'",
      instructor: "Sara Panero",
      category: "Musicality",
      type: "Choreography",
      duration: "31:28",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2400,
      description: "Train musicality through complete choreography to 'Atrévete'"
    },
    {
      id: 26,
      title: "Choreography 'Ta Ma Buena Que Tu'",
      instructor: "Marco Espejo",
      category: "Musicality",
      type: "Choreography",
      duration: "25:55",
      level: "Advanced",
      thumbnail: "/featured-class-3.jpg",
      rating: 5.0,
      students: 2000,
      description: "Master musicality through this dynamic choreography"
    },
    {
      id: 27,
      title: "Choreography 'No Me Toca'",
      instructor: "Sara Panero",
      category: "Musicality",
      type: "Choreography",
      duration: "22:30",
      level: "Advanced",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2200,
      description: "Advanced musicality training through choreography"
    },
    {
      id: 28,
      title: "Choreography 'Eres Mi Ángel'",
      instructor: "Marco Espejo",
      category: "Musicality",
      type: "Choreography",
      duration: "27:15",
      level: "Intermediate",
      thumbnail: "/category-marco.jpg",
      rating: 4.9,
      students: 1900,
      description: "Romantic choreography focusing on musical expression"
    },
    {
      id: 29,
      title: "No Me Toca - Complete Choreography Course",
      instructor: "Marco Espejo",
      category: "Musicality",
      type: "Course",
      duration: "8 lessons",
      level: "Advanced",
      thumbnail: "/featured-class-3.jpg",
      rating: 5.0,
      students: 2800,
      description: "Complete 8-lesson course on Marco's signature 'No Me Toca' choreography"
    },
    {
      id: 30,
      title: "Niveles Choreography - Master the Art of Movement",
      instructor: "Sara Panero",
      category: "Musicality",
      type: "Course",
      duration: "6 lessons",
      level: "Intermediate",
      thumbnail: "/featured-class-2.jpg",
      rating: 5.0,
      students: 3800,
      description: "6-lesson course on Sara's famous Niveles choreography with musicality focus"
    },
    {
      id: 31,
      title: "Choreography 'Dime'",
      instructor: "Sara Panero",
      category: "Musicality",
      type: "Choreography",
      duration: "29:55",
      level: "Intermediate",
      thumbnail: "/category-sara.jpg",
      rating: 4.9,
      students: 2300,
      description: "Develop musicality through 'Dime' choreography"
    },
    {
      id: 32,
      title: "Choreography 'Calumnia'",
      instructor: "Sara Panero",
      category: "Musicality",
      type: "Choreography",
      duration: "35:33",
      level: "Advanced",
      thumbnail: "/category-sara.jpg",
      rating: 5.0,
      students: 2100,
      description: "Complex choreography for advanced musicality training"
    },

    // GRUPO ESENCIA
    {
      id: 33,
      title: "Back to School Choreography - Precision, Power, and Playfulness",
      instructor: "Grupo Esencia",
      category: "Grupo Esencia",
      type: "Course",
      duration: "5 lessons",
      level: "Intermediate",
      thumbnail: "/category-grupo.jpg",
      rating: 5.0,
      students: 2200,
      description: "5-lesson course focusing on precision, power, and playful energy in group choreography"
    },
    {
      id: 34,
      title: "La Estrategia Choreography - Control, Intensity, and Expression",
      instructor: "Grupo Esencia",
      category: "Grupo Esencia",
      type: "Course",
      duration: "4 lessons",
      level: "Advanced",
      thumbnail: "/category-performance.jpg",
      rating: 5.0,
      students: 1800,
      description: "4-lesson advanced course emphasizing control, intensity, and artistic expression"
    },
  ];

  const filteredClasses = classes.filter((classItem) => {
    const matchesCategory = selectedCategory === "All" || classItem.category === selectedCategory;
    const matchesLevel = selectedLevel === "All" || classItem.level === selectedLevel;
    const matchesSearch = classItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         classItem.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const updatedCategories = categories.map(cat => ({
    ...cat,
    count: cat.name === "All" 
      ? classes.length 
      : classes.filter(c => c.category === cat.name).length
  }));

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* ─── HERO ─── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.035] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat", backgroundSize: "200px 200px" }} />

        {/* Floating orbs */}
        <div className="absolute top-10 -left-32 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />
        <div className="absolute -bottom-20 -right-32 w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-amber-500/5 rounded-full blur-[100px] animate-float" style={{ animationDelay: "5s" }} />

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-5xl mx-auto text-center space-y-10">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Complete Library</span>
            </div>

            {/* Editorial heading */}
            <div className="space-y-3">
              <p className="text-white/30 tracking-[0.35em] uppercase text-sm font-medium">Class</p>
              <h1 className="text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tight">
                <span className="text-gradient">CATALOG</span>
              </h1>
            </div>

            <p className="text-lg md:text-xl text-white/40 leading-relaxed max-w-2xl mx-auto font-light">
              Explore our complete collection of bachata classes, from beginner fundamentals to advanced performance choreography
            </p>

            {/* Search */}
            <div className="max-w-xl mx-auto pt-4">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                <input
                  type="text"
                  placeholder="Search classes, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-6 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-full text-white text-sm placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all duration-300"
                />
              </div>
            </div>

            {/* Stats pills */}
            <div className="flex items-center justify-center flex-wrap gap-4 pt-6">
              <div className="flex items-center space-x-3 px-5 py-2.5 bg-white/[0.03] rounded-full border border-white/[0.05]">
                <span className="text-xl font-black text-gradient">34</span>
                <span className="text-[10px] text-white/25 uppercase tracking-widest">Classes</span>
              </div>
              <div className="flex items-center space-x-3 px-5 py-2.5 bg-white/[0.03] rounded-full border border-white/[0.05]">
                <span className="text-xl font-black text-gradient">5</span>
                <span className="text-[10px] text-white/25 uppercase tracking-widest">Categories</span>
              </div>
              <div className="flex items-center space-x-3 px-5 py-2.5 bg-white/[0.03] rounded-full border border-white/[0.05]">
                <span className="text-xl font-black text-gradient">100K+</span>
                <span className="text-[10px] text-white/25 uppercase tracking-widest">Students</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FILTERS & CLASSES ─── */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          {/* Section heading */}
          <div className="mb-16 space-y-4">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <Filter className="w-3 h-3 text-amber-400" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Browse</span>
            </div>
            <div className="flex items-end justify-between flex-wrap gap-6">
              <div className="space-y-2">
                <p className="text-white/30 tracking-[0.35em] uppercase text-xs font-medium">Filter by</p>
                <h2 className="text-5xl md:text-6xl font-black tracking-tight">
                  <span className="text-gradient-fire">Category</span>
                </h2>
              </div>

              {/* Level select */}
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-5 py-2.5 bg-white/[0.04] border border-white/[0.08] rounded-full text-white/50 text-sm focus:outline-none focus:border-amber-500/30 transition-all duration-300 appearance-none cursor-pointer pr-10"
                style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 16px center" }}
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-3 mb-14">
            {updatedCategories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`group flex items-center space-x-2.5 px-5 py-2.5 rounded-full border transition-all duration-300 ${
                  selectedCategory === category.name
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 border-amber-500/30 text-white shadow-lg shadow-amber-500/10"
                    : "bg-white/[0.03] border-white/[0.06] text-white/40 hover:border-amber-500/15 hover:text-white/60"
                }`}
              >
                <category.icon className="w-3.5 h-3.5" />
                <span className="text-sm font-semibold">{category.name}</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  selectedCategory === category.name
                    ? "bg-white/20 text-white"
                    : "bg-white/[0.06] text-white/30"
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>

          {/* Results count */}
          <div className="mb-10">
            <p className="text-white/25 text-sm">
              Showing <span className="text-white/60 font-semibold">{filteredClasses.length}</span> {filteredClasses.length === 1 ? "class" : "classes"}
              {selectedCategory !== "All" && (
                <span> in <span className="text-amber-400/70 font-semibold">{selectedCategory}</span></span>
              )}
            </p>
          </div>

          {/* Classes grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((classItem, index) => (
              <div
                key={classItem.id}
                className="group animate-scale-in"
                style={{ animationDelay: `${index * 0.04}s` }}
              >
                <div className="relative h-full bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-amber-500/20 hover:bg-white/[0.05] hover:-translate-y-2 transition-all duration-500 flex flex-col">
                  {/* Thumbnail */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={classItem.thumbnail}
                      alt={classItem.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Play button — frosted glass */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white ml-0.5" fill="currentColor" />
                      </div>
                    </div>

                    {/* Type badge */}
                    <div className="absolute top-3 left-3 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] text-white/70 uppercase tracking-wider border border-white/[0.08] font-semibold">
                      {classItem.type}
                    </div>

                    {/* Duration pill */}
                    <div className="absolute bottom-3 right-3 flex items-center space-x-1.5 px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/[0.08]">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span className="text-[10px] text-white/70 font-semibold tracking-wide">{classItem.duration}</span>
                    </div>

                    {/* Favorite */}
                    <button className="absolute top-3 right-3 w-9 h-9 bg-black/40 backdrop-blur-md rounded-full border border-white/[0.08] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/10">
                      <Heart className="w-3.5 h-3.5 text-white/60" />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-5 space-y-3">
                    <h3 className="text-[15px] font-bold text-white/80 leading-snug min-h-[2.5rem] line-clamp-2 group-hover:text-white transition-colors duration-300">
                      {classItem.title}
                    </h3>

                    <p className="text-white/25 text-xs font-medium tracking-wide">
                      {classItem.instructor}
                    </p>

                    <p className="text-white/40 text-xs leading-relaxed line-clamp-2 flex-grow">
                      {classItem.description}
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 bg-white/[0.04] border border-white/[0.08] rounded-full text-[10px] text-white/50 font-semibold uppercase tracking-wider">
                          {classItem.level}
                        </span>

                        <div className="flex items-center space-x-1.5">
                          <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
                          <span className="text-white/60 font-semibold text-xs">{classItem.rating}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-1.5 text-white/25 text-[10px] tracking-wide">
                        <Users className="w-3 h-3" />
                        <span>{classItem.students.toLocaleString()} students</span>
                      </div>

                      {/* Ghost CTA */}
                      <Link
                        href={`/class/${classItem.id}`}
                        className="block w-full py-3 text-center text-sm font-bold text-white/50 border border-white/[0.08] rounded-full hover:text-white hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300 uppercase tracking-wider"
                      >
                        Start Learning
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty state */}
          {filteredClasses.length === 0 && (
            <div className="text-center py-28">
              <div className="w-16 h-16 bg-white/[0.03] border border-white/[0.06] rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-6 h-6 text-white/20" />
              </div>
              <h3 className="text-xl font-bold text-white/60 mb-2">No classes found</h3>
              <p className="text-white/25 text-sm mb-8">Try adjusting your filters or search query</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLevel("All");
                  setSearchQuery("");
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[100px]" />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Membership</span>
            </div>

            <div className="space-y-3">
              <p className="text-white/30 tracking-[0.35em] uppercase text-sm font-medium">Ready to</p>
              <h2 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight">
                <span className="text-gradient-fire">START?</span>
              </h2>
            </div>

            <p className="text-white/40 text-lg leading-relaxed font-light">
              Get unlimited access to all our classes with a membership
            </p>

            <div className="flex items-center justify-center flex-wrap gap-4 pt-4">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
              >
                <span>Join Now</span>
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center space-x-2 px-8 py-3.5 bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white text-sm rounded-xl border border-white/[0.06] font-bold uppercase tracking-wide transition-all duration-300"
              >
                <span>Learn More</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
