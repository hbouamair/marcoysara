'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Play, Calendar, Users, Target, Award, Clock, Globe, CheckCircle2, Star, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const benefits = [
  {
    icon: Calendar,
    title: "2 New Classes Per Month",
    description: "Fresh content uploaded every 2nd and 4th Thursday at 8 PM Madrid Time",
  },
  {
    icon: Users,
    title: "Train at Home",
    description: "Learn from the comfort of your house with our step-by-step methodology",
  },
  {
    icon: Target,
    title: "Progressive Learning",
    description: "Take your dance to the next level with our structured approach",
  },
  {
    icon: Award,
    title: "Exclusive Community",
    description: "Be part of our exclusive group of students from around the world",
  },
];

const features = [
  "Learn connection and tension techniques",
  "Master leading and following fundamentals",
  "Develop musicality as a couple",
  "Practice advanced partnerwork patterns",
  "Improve communication on the dance floor",
  "Access to 12 months of previous classes",
  "Classes in English and Spanish",
  "Intermediate level and upwards",
];

const upcomingClasses = [
  {
    id: 1,
    title: "Connection Fundamentals",
    date: "2nd Thursday",
    level: "Intermediate",
    duration: "45 min",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    id: 2,
    title: "Musical Interpretation Together",
    date: "4th Thursday",
    level: "Advanced",
    duration: "50 min",
    gradient: "from-yellow-500 to-amber-600",
  },
  {
    id: 3,
    title: "Advanced Turn Patterns",
    date: "Next Month",
    level: "Intermediate",
    duration: "40 min",
    gradient: "from-orange-500 to-red-600",
  },
];

const pricingPlans = [
  {
    id: 1,
    name: "Monthly",
    price: "30",
    period: "month",
    trial: "1 Day Free Trial",
    features: [
      "2 New Classes Per Month",
      "Intermediate Level Upwards",
      "Classes in English and Spanish",
      "Access to previous 12 months",
      "Train at your own pace",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Biannual",
    price: "159",
    period: "6 months",
    trial: "7 Days Free Trial",
    savings: "Save €21",
    features: [
      "2 New Classes Per Month",
      "Intermediate Level Upwards",
      "Classes in English and Spanish",
      "Access to previous 12 months",
      "Train at your own pace",
      "Best value for money",
    ],
    popular: true,
  },
];

const testimonials = [
  {
    name: "Carlos & Maria",
    location: "Spain",
    text: "Marco & Sara's partnerwork classes transformed our dancing. The connection techniques are game-changing!",
    rating: 5,
  },
  {
    name: "David & Sophie",
    location: "France",
    text: "We've improved more in 5 months than we did in 2 years of regular classes. Their methodology is incredible.",
    rating: 5,
  },
  {
    name: "Alex & Jessica",
    location: "USA",
    text: "The step-by-step approach makes even complex patterns easy to learn. Highly recommend!",
    rating: 5,
  },
];

const faqs = [
  {
    q: "What is included in the Partner Work subscription?",
    a: "Your subscription includes 2 new classes per month (uploaded on the 2nd and 4th Thursday at 8 PM Madrid Time), access to all classes from the previous 12 months, classes in both English and Spanish, and the ability to watch anytime, anywhere.",
  },
  {
    q: "What level do I need to be?",
    a: "Our Partner Work classes are designed for intermediate level and upwards. You should be comfortable with basic bachata steps and ready to advance your partnerwork skills.",
  },
  {
    q: "Can I watch previous classes?",
    a: "Yes! With your subscription, you get access to all classes from the previous 12 months. You can watch them as many times as you want while your subscription is active.",
  },
  {
    q: "How do I cancel my subscription?",
    a: "You can cancel anytime from your Dashboard → Purchase → Membership → Cancel Membership. Your subscription will not auto-renew after cancellation. Please note there are no refunds for partially unused periods.",
  },
  {
    q: "Do I need a partner to take these classes?",
    a: "While having a partner is ideal, you can practice the leading or following techniques individually and apply them with different partners during social dancing.",
  },
];

export default function PartnerworkPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="min-h-screen bg-black">
      <Header />

      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
            style={{
              backgroundImage: "url('/hero-background.jpg')",
              transform: `translateY(${scrollY * 0.25}px) scale(1.1)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black" />
        </div>

        <div className="absolute inset-0 noise pointer-events-none" />

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />
          <div
            className="absolute bottom-1/4 right-1/4 w-[520px] h-[520px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
            style={{ animationDelay: '1.5s' }}
          />
        </div>

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] animate-fade-in">
              <Users className="w-3.5 h-3.5 text-white/50" />
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Partner Work with Marco &amp; Sara
              </span>
            </div>

            <h1 className="animate-slide-up">
              <span className="block text-white/30 text-sm md:text-base tracking-[0.35em] uppercase mb-4">
                Master
              </span>
              <span className="block text-7xl md:text-8xl lg:text-9xl font-bold text-gradient leading-[0.9] mb-4">
                CONNECTION
              </span>
              <span className="block text-white/30 text-sm md:text-base tracking-[0.35em] uppercase mt-4">
                &amp; Musicality Together
              </span>
            </h1>

            <p
              className="text-lg md:text-xl text-white/40 leading-relaxed max-w-2xl mx-auto animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              Learn partnerwork from World Champions Marco &amp; Sara.
              <br />
              Train at home with our step-by-step methodology and take your dance to the next level.
            </p>

            <div
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] animate-scale-in"
              style={{ animationDelay: '0.4s' }}
            >
              <Calendar className="w-4 h-4 text-amber-400/70" />
              <span className="text-white/40 text-sm font-medium">
                New Classes: 2nd &amp; 4th Thursday · 8 PM Madrid Time
              </span>
            </div>

            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in"
              style={{ animationDelay: '0.6s' }}
            >
              <Link
                href="/join"
                className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">Start Your 7-Day Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              <a
                href="#pricing"
                className="px-8 py-4 border border-white/[0.08] text-white/50 hover:text-white rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:border-white/20"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ BENEFITS ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] animate-float -translate-y-1/2" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Why Us
              </span>
            </div>
            <p className="text-white/30 text-sm tracking-[0.35em] uppercase">Why Choose Our</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              Partnerwork
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mt-4">
              Join thousands of couples worldwide improving their bachata with our proven methodology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-5">
                    <div className="inline-flex items-center justify-center w-14 h-14 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
                      <Icon className="w-6 h-6 text-amber-400/70" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-lg font-semibold text-white/80">{benefit.title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════ WHAT YOU'LL LEARN ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black" />

        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white/[0.03] border border-white/[0.06]">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: "url('/hero-background.jpg')" }}
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="space-y-10">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
                  <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                    Curriculum
                  </span>
                </div>
                <p className="text-white/30 text-sm tracking-[0.35em] uppercase">What You&apos;ll</p>
                <h2 className="text-5xl md:text-6xl font-bold text-gradient-fire">Learn</h2>
                <p className="text-white/40 text-lg">
                  Comprehensive partnerwork training designed for intermediate to advanced dancers
                </p>
              </div>

              <div className="space-y-3">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 p-4 bg-white/[0.03] border border-white/[0.06] rounded-xl hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-300 group animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500/15 border border-amber-500/15 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-amber-400/70" strokeWidth={2.5} />
                    </div>
                    <p className="text-white/40 group-hover:text-white/70 transition-colors duration-300">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/join"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:scale-105"
                >
                  Start Learning Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ UPCOMING CLASSES ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        <div
          className="absolute top-1/3 left-0 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: '0.5s' }}
        />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Schedule
              </span>
            </div>
            <p className="text-white/30 text-sm tracking-[0.35em] uppercase">Upcoming</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              Classes
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mt-4">
              Preview what&apos;s coming next in our partnerwork curriculum
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingClasses.map((classItem, index) => (
              <div
                key={classItem.id}
                className="group animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl overflow-hidden hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500">
                  <div
                    className={`relative h-56 bg-gradient-to-br ${classItem.gradient} flex items-center justify-center overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="relative z-10 w-16 h-16 bg-white/[0.1] backdrop-blur-md rounded-full flex items-center justify-center border border-white/[0.15] group-hover:scale-110 group-hover:bg-white/[0.2] transition-all duration-300">
                      <Play className="w-7 h-7 text-white ml-0.5" fill="currentColor" />
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-semibold text-white/80 group-hover:text-white transition-colors duration-300">
                      {classItem.title}
                    </h3>

                    <div className="flex items-center justify-between text-white/25 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{classItem.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{classItem.duration}</span>
                      </div>
                    </div>

                    <div>
                      <span className="inline-block px-4 py-1.5 bg-white/[0.05] rounded-full text-white/50 text-xs font-semibold uppercase tracking-[0.15em] border border-white/[0.08]">
                        {classItem.level}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ TESTIMONIALS ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black" />

        <div className="absolute top-1/3 left-0 w-[380px] h-[380px] bg-amber-500/10 rounded-full blur-[100px] animate-float" />
        <div
          className="absolute bottom-1/4 right-0 w-[320px] h-[320px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
          style={{ animationDelay: '2s' }}
        />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Testimonials
              </span>
            </div>
            <p className="text-white/30 text-sm tracking-[0.35em] uppercase">What</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              Couples Say
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mt-4">
              Join successful dancers improving together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 hover:border-amber-500/20 hover:bg-white/[0.05] transition-all duration-500 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-white/40 mb-8 leading-relaxed text-[15px]">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="space-y-1">
                  <p className="text-white/80 font-semibold">{testimonial.name}</p>
                  <p className="text-white/25 text-sm flex items-center gap-1.5">
                    <Globe className="w-3 h-3" />
                    <span>{testimonial.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════ PRICING ═══════════════════ */}
      <section id="pricing" className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
        />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Plans
              </span>
            </div>
            <p className="text-white/30 text-sm tracking-[0.35em] uppercase">Simple</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              Pricing
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mt-4">
              Choose the plan that suits you best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`relative animate-scale-in ${plan.popular ? 'md:-mt-4' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <div className="px-5 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-[11px] font-bold uppercase tracking-[0.15em] text-white">
                      Best Value
                    </div>
                  </div>
                )}

                <div
                  className={`relative h-full p-8 rounded-2xl transition-all duration-500 hover:scale-[1.02] ${
                    plan.popular
                      ? 'border border-amber-500/30 bg-white/[0.05]'
                      : 'border border-white/[0.06] bg-white/[0.02] hover:border-amber-500/20 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="relative z-10">
                    <div className="text-center mb-8 space-y-3">
                      {plan.savings && (
                        <div className="inline-block px-4 py-1 bg-amber-500/15 rounded-full text-amber-400/70 text-xs font-semibold border border-amber-500/15">
                          {plan.savings}
                        </div>
                      )}
                      <h3 className="text-2xl font-bold text-white/80">{plan.name}</h3>
                      <div className="flex items-baseline justify-center gap-1">
                        <span className="text-5xl font-bold text-gradient">€{plan.price}</span>
                      </div>
                      <p className="text-white/25 text-sm">per {plan.period}</p>
                      <p className="text-amber-400/70 text-sm font-semibold">{plan.trial}</p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-amber-500/15 border border-amber-500/15 flex items-center justify-center">
                            <CheckCircle2 className="w-3 h-3 text-amber-400/70" strokeWidth={2.5} />
                          </div>
                          <span className="text-white/40 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/join?plan=partnerwork-${plan.name.toLowerCase()}`}
                      className={`block w-full py-4 text-center rounded-full text-sm font-bold uppercase tracking-wide transition-all duration-300 hover:scale-105 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white'
                          : 'border border-white/[0.08] text-white/50 hover:text-white hover:border-white/20'
                      }`}
                    >
                      Start Free Trial
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14 space-y-2">
            <p className="text-white/25 text-sm">Cancel anytime · No hidden fees · Auto-renews</p>
            <p className="text-white/25 text-sm">Access to all classes from the previous 12 months</p>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FAQ ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black" />

        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">
                Support
              </span>
            </div>
            <p className="text-white/30 text-sm tracking-[0.35em] uppercase">Frequently Asked</p>
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient leading-tight">
              Questions
            </h2>
            <p className="text-white/40 text-lg max-w-2xl mx-auto mt-4">
              Have questions? We&apos;ve got answers
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-7 py-5 text-left flex items-center justify-between hover:bg-white/[0.03] transition-colors duration-300"
                >
                  <span className="text-[15px] font-semibold text-white/80 pr-8">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-400/60 flex-shrink-0 transition-transform duration-300 ${
                      activeFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    activeFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-7 pb-5 text-white/40 leading-relaxed text-[15px]">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <p className="text-white/25 text-sm mb-3">Still have questions?</p>
            <a
              href="mailto:info@marcoysara.com"
              className="inline-flex items-center text-amber-400/70 hover:text-amber-400 text-sm font-semibold transition-colors duration-300"
            >
              Email us at info@marcoysara.com
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════════ FINAL CTA ═══════════════════ */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

        <div className="absolute inset-0 noise pointer-events-none" />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[100px] animate-float"
        />

        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="space-y-4">
              <p className="text-white/30 text-sm tracking-[0.35em] uppercase">Ready to Transform Your</p>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gradient-fire leading-tight">
                Partnerwork
              </h2>
            </div>

            <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto">
              Join thousands of couples worldwide learning from World Champions Marco &amp; Sara
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/join"
                className="group relative px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-sm font-bold uppercase tracking-wide text-white transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">Start Your 7-Day Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>

            <p className="text-white/25 text-sm">
              No credit card required · Cancel anytime · Join risk-free
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
