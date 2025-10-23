'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Play, Calendar, Users, Target, Award, Clock, Globe, CheckCircle2, Star } from 'lucide-react';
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

export default function PartnerworkPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/hero-background.jpg')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-orange-500/10"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-amber-500/30 animate-fade-in">
              <Users className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-medium text-white">Partner Work with Marco & Sara</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-slide-up">
              Master{' '}
              <span className="text-gradient">Connection</span>
              <br />
              <span className="text-gradient-fire">& Musicality</span>
              <br />
              Together
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Learn partnerwork from World Champions Marco & Sara.<br />
              Train at home with our step-by-step methodology and take your dance to the next level.
            </p>

            {/* Schedule Info */}
            <div className="inline-flex items-center space-x-3 px-8 py-4 bg-amber-500/20 backdrop-blur-md rounded-full border border-amber-500/30 animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <Calendar className="w-5 h-5 text-amber-400" />
              <span className="text-white font-medium">New Classes: 2nd & 4th Thursday • 8 PM Madrid Time</span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in" style={{ animationDelay: '0.6s' }}>
              <Link
                href="/join"
                className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 glow overflow-hidden"
              >
                <span className="relative z-10">Start Your 7-Day Free Trial</span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              <a
                href="#pricing"
                className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold text-lg rounded-full border-2 border-white/30 hover:border-amber-400 hover:bg-white/20 transition-all duration-300"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/10 to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Our <span className="text-gradient">Partnerwork Classes?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join thousands of couples worldwide improving their bachata with our proven methodology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="group relative p-8 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                    <p className="text-gray-400">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Image/Visual */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl overflow-hidden">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: "url('/hero-background.jpg')" }}
                ></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-yellow-500/20 rounded-full blur-3xl"></div>
            </div>

            {/* Right: Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  What You&apos;ll <span className="text-gradient">Learn</span>
                </h2>
                <p className="text-xl text-gray-300">
                  Comprehensive partnerwork training designed for intermediate to advanced dancers
                </p>
              </div>

              <div className="space-y-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 group animate-slide-up"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center mt-1">
                      <CheckCircle2 className="w-4 h-4 text-white" strokeWidth={3} />
                    </div>
                    <p className="text-gray-300 text-lg group-hover:text-white transition-colors duration-300">{feature}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Link
                  href="/join"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg rounded-full transition-all duration-300 transform hover:scale-105 glow"
                >
                  Start Learning Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Classes Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/10 to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Upcoming <span className="text-gradient">Classes</span>
            </h2>
            <p className="text-xl text-gray-300">
              Preview what&apos;s coming next in our partnerwork curriculum
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingClasses.map((classItem, index) => (
              <div
                key={classItem.id}
                className="group relative animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/5 backdrop-blur-md rounded-2xl overflow-hidden border border-white/10 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2">
                  <div className={`relative h-64 bg-gradient-to-br ${classItem.gradient} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/30"></div>
                    <div className="relative z-10 w-20 h-20 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/30 group-hover:scale-110 group-hover:bg-amber-500/80 transition-all duration-300">
                      <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-amber-400 transition-colors duration-300">
                      {classItem.title}
                    </h3>
                    
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{classItem.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{classItem.duration}</span>
                      </div>
                    </div>

                    <div>
                      <span className="inline-block px-4 py-1.5 bg-amber-500/20 text-amber-300 rounded-full text-sm font-medium border border-amber-500/30">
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

      {/* Testimonials Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black"></div>
        <div className="absolute top-1/3 left-0 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-72 h-72 bg-yellow-500/20 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What <span className="text-gradient">Couples Say</span>
            </h2>
            <p className="text-xl text-gray-300">
              Join successful dancers improving together
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-amber-500/50 transition-all duration-500 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
                <div>
                  <p className="text-white font-bold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm flex items-center space-x-1">
                    <Globe className="w-3 h-3" />
                    <span>{testimonial.location}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/10 to-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple <span className="text-gradient">Pricing</span>
            </h2>
            <p className="text-xl text-gray-300">
              Choose the plan that suits you best
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div
                key={plan.id}
                className={`relative animate-scale-in ${plan.popular ? 'md:-mt-4' : ''}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-white font-bold text-sm shadow-lg">
                      BEST VALUE
                    </div>
                  </div>
                )}

                <div className={`relative h-full p-8 rounded-2xl border-2 transition-all duration-500 transform hover:scale-105 ${
                  plan.popular
                    ? 'border-amber-500 bg-gradient-to-br from-amber-500/10 to-orange-600/10 backdrop-blur-md'
                    : 'border-white/10 bg-white/5 backdrop-blur-md hover:border-amber-500/50'
                }`}>
                  {plan.popular && (
                    <div className="absolute -inset-1 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl blur-xl opacity-50"></div>
                  )}

                  <div className="relative z-10">
                    <div className="text-center mb-8">
                      {plan.savings && (
                        <div className="inline-block px-4 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-semibold mb-4 border border-green-500/30">
                          {plan.savings}
                        </div>
                      )}
                      <h3 className="text-3xl font-bold text-white mb-2">{plan.name}</h3>
                      <div className="flex items-baseline justify-center space-x-2 mb-2">
                        <span className="text-5xl font-bold text-gradient">€{plan.price}</span>
                      </div>
                      <p className="text-gray-400">per {plan.period}</p>
                      <p className="text-amber-400 font-semibold mt-2">{plan.trial}</p>
                    </div>

                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 flex items-center justify-center mt-0.5">
                            <CheckCircle2 className="w-3 h-3 text-white" strokeWidth={3} />
                          </div>
                          <span className="text-gray-300 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/join?plan=partnerwork-${plan.name.toLowerCase()}`}
                      className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white glow'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                      }`}
                    >
                      Start Free Trial
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 text-gray-400">
            <p>✓ Cancel anytime · No hidden fees · Auto-renews</p>
            <p className="mt-2">Access to all classes from the previous 12 months</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black"></div>
        
        <div className="relative z-10 container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-gray-300">
              Have questions? We&apos;ve got answers
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "What is included in the Partner Work subscription?",
                a: "Your subscription includes 2 new classes per month (uploaded on the 2nd and 4th Thursday at 8 PM Madrid Time), access to all classes from the previous 12 months, classes in both English and Spanish, and the ability to watch anytime, anywhere."
              },
              {
                q: "What level do I need to be?",
                a: "Our Partner Work classes are designed for intermediate level and upwards. You should be comfortable with basic bachata steps and ready to advance your partnerwork skills."
              },
              {
                q: "Can I watch previous classes?",
                a: "Yes! With your subscription, you get access to all classes from the previous 12 months. You can watch them as many times as you want while your subscription is active."
              },
              {
                q: "How do I cancel my subscription?",
                a: "You can cancel anytime from your Dashboard → Purchase → Membership → Cancel Membership. Your subscription will not auto-renew after cancellation. Please note there are no refunds for partially unused periods."
              },
              {
                q: "Do I need a partner to take these classes?",
                a: "While having a partner is ideal, you can practice the leading or following techniques individually and apply them with different partners during social dancing."
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden animate-scale-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                >
                  <span className="text-lg font-semibold text-white pr-8">{faq.q}</span>
                  <div className={`transform transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${activeFaq === index ? 'max-h-96' : 'max-h-0'}`}>
                  <p className="px-8 pb-6 text-gray-300 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-400 mb-4">Still have questions?</p>
            <a
              href="mailto:info@marcoysara.com"
              className="inline-flex items-center text-amber-400 hover:text-amber-300 font-semibold transition-colors duration-300"
            >
              Email us at info@marcoysara.com
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-amber-950/20 to-black"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Ready to Transform Your <br />
              <span className="text-gradient">Partnerwork?</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-300">
              Join thousands of couples worldwide learning from World Champions Marco & Sara
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/join"
                className="px-10 py-5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-xl rounded-full transition-all duration-300 transform hover:scale-105 glow"
              >
                Start Your 7-Day Free Trial
              </Link>
            </div>
            <p className="text-gray-400 text-sm">
              No credit card required • Cancel anytime • Join risk-free
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

