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

  // Update category counts
  const updatedCategories = categories.map(cat => ({
    ...cat,
    count: cat.name === "All" 
      ? classes.length 
      : classes.filter(c => c.category === cat.name).length
  }));

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-black to-black"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: "url('/grid.svg')", backgroundSize: '50px 50px' }}></div>
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

        <div className="relative z-10 container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-full border border-amber-500/40">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-amber-300 font-bold text-sm uppercase tracking-widest">Complete Library</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight">
              Class <span className="text-gradient">Catalog</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Explore our complete collection of bachata classes, from beginner fundamentals to advanced performance choreography
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto pt-6">
              <div className="relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search classes, instructors, or topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-14 pr-6 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-500 transition-all duration-300"
                />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8">
              <div className="text-center">
                <div className="text-4xl font-black text-gradient mb-2">34</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Classes</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gradient mb-2">5</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Categories</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-black text-gradient mb-2">100K+</div>
                <div className="text-sm text-gray-400 uppercase tracking-wide">Students</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Classes */}
      <section className="relative py-20">
        <div className="container mx-auto px-6">
          {/* Category Filters */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black text-white">
                Browse by <span className="text-gradient">Category</span>
              </h2>
              <div className="flex items-center space-x-4">
                <Filter className="w-5 h-5 text-gray-400" />
                <select
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                  className="px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg text-white focus:outline-none focus:border-amber-500 transition-all duration-300"
                >
                  <option value="All">All Levels</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>
            </div>

            {/* Category Buttons */}
            <div className="flex flex-wrap gap-4">
              {updatedCategories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`group flex items-center space-x-3 px-6 py-4 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.name
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 border-amber-500 text-white'
                      : 'bg-white/5 border-gray-700 text-gray-300 hover:border-amber-500/50'
                  }`}
                >
                  <category.icon className="w-5 h-5" />
                  <span className="font-bold">{category.name}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    selectedCategory === category.name
                      ? 'bg-white/20'
                      : 'bg-white/10'
                  }`}>
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-400">
              Showing <span className="text-white font-bold">{filteredClasses.length}</span> {filteredClasses.length === 1 ? 'class' : 'classes'}
              {selectedCategory !== "All" && (
                <span> in <span className="text-amber-400 font-bold">{selectedCategory}</span></span>
              )}
            </p>
          </div>

          {/* Classes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredClasses.map((classItem, index) => (
              <div
                key={classItem.id}
                className="group relative animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {/* Card */}
                <div className="relative h-full bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl overflow-hidden border border-gray-700 hover:border-amber-500/60 transition-all duration-500 transform hover:-translate-y-3 hover:shadow-2xl hover:shadow-amber-500/30 flex flex-col">
                  {/* Thumbnail */}
                  <div className="relative h-72 overflow-hidden bg-gray-800">
                    <Image
                      src={classItem.thumbnail}
                      alt={classItem.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>
                    
                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300">
                        <Play className="w-9 h-9 text-white ml-1" fill="currentColor" />
                      </div>
                    </div>
                    
                    {/* Type Badge */}
                    <div className="absolute top-3 left-3 px-3 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg text-xs font-bold text-white uppercase tracking-wide">
                      {classItem.type}
                    </div>

                    {/* Duration */}
                    <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-black/80 backdrop-blur-sm rounded-lg text-xs font-bold text-white flex items-center space-x-1.5">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      <span>{classItem.duration}</span>
                    </div>

                    {/* Favorite Button */}
                    <button className="absolute top-4 right-4 w-11 h-11 bg-black/80 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-500 hover:scale-110 shadow-lg">
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    
                    {/* Category Label */}
                    <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-sm rounded-lg text-xs font-bold text-white">
                      {classItem.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-6 space-y-4">
                    {/* Title */}
                    <h3 className="text-xl font-black text-white group-hover:text-amber-400 transition-colors duration-300 leading-tight min-h-[3.5rem]">
                      {classItem.title}
                    </h3>

                    {/* Instructor */}
                    <p className="text-gray-400 text-sm font-semibold">
                      {classItem.instructor}
                    </p>

                    {/* Description */}
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 flex-grow">
                      {classItem.description}
                    </p>

                    {/* Meta Info */}
                    <div className="space-y-4 pt-2">
                      <div className="flex items-center justify-between">
                        {/* Level */}
                        <span className="px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-500/40">
                          {classItem.level}
                        </span>

                        {/* Rating */}
                        <div className="flex items-center space-x-2 px-3 py-2 bg-white/5 rounded-full">
                          <Star className="w-4 h-4 text-yellow-400" fill="currentColor" />
                          <span className="text-white font-bold text-sm">{classItem.rating}</span>
                        </div>
                      </div>

                      {/* Students Count */}
                      <div className="flex items-center space-x-2 text-gray-400 text-xs">
                        <Users className="w-4 h-4" />
                        <span>{classItem.students.toLocaleString()} students</span>
                      </div>

                      {/* CTA Button */}
                      <Link
                        href={`/class/${classItem.id}`}
                        className="block w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white text-center font-bold text-base rounded-2xl transition-all duration-300 transform group-hover:scale-105 shadow-lg hover:shadow-amber-500/50"
                      >
                        Start Learning
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredClasses.length === 0 && (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-10 h-10 text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">No classes found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your filters or search query</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedLevel("All");
                  setSearchQuery("");
                }}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold rounded-full transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-orange-500/20"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-5xl md:text-6xl font-black text-white">
              Ready to <span className="text-gradient">Start Dancing?</span>
            </h2>

            <p className="text-2xl text-gray-300 leading-relaxed">
              Get unlimited access to all our classes with a membership
            </p>

            <div className="flex items-center justify-center space-x-4 pt-6">
              <Link
                href="/join"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 glow"
              >
                <span>Join Now</span>
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center space-x-2 px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md border-2 border-white/30 text-white font-bold text-xl rounded-full transition-all duration-300"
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
