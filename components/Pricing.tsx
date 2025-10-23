'use client';

import { Check, Sparkles } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    id: 1,
    name: "Monthly",
    price: "30",
    period: "month",
    description: "No commitment. Instant transformation.",
    savings: null,
    features: [
      "Unlimited access to all classes",
      "New content weekly",
      "HD video streaming",
      "Mobile & desktop access",
      "Progress tracking",
      "Community access",
    ],
    gradient: "from-pink-500 to-rose-600",
    popular: false,
  },
  {
    id: 2,
    name: "Quarterly",
    price: "81",
    originalPrice: "90",
    period: "3 months",
    monthlyPrice: "27",
    description: "One year. Unlimited access. Complete transformation.",
    savings: "Save 10%",
    features: [
      "Everything in Monthly",
      "Priority support",
      "Exclusive workshops",
      "Advanced technique guides",
      "Personalized recommendations",
      "Early access to new content",
      "Downloadable resources",
    ],
    gradient: "from-purple-500 to-pink-600",
    popular: true,
  },
  {
    id: 3,
    name: "6 Months",
    price: "159",
    originalPrice: "180",
    period: "6 months",
    monthlyPrice: "25.5",
    description: "Half a year of serious growth.",
    savings: "Save 15%",
    features: [
      "Everything in Quarterly",
      "Dedicated success coach",
      "Monthly live Q&A sessions",
      "Performance feedback",
      "Custom training plans",
      "VIP community access",
      "Lifetime resource library",
    ],
    gradient: "from-indigo-500 to-purple-600",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-pink-950/10 to-black"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 animate-fade-in px-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Choose Your <span className="text-gradient">Path</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
            Start your journey today and see progress from your very first session
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative animate-scale-in ${
                plan.popular ? 'lg:-mt-8' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-20">
                  <div className="px-4 sm:px-6 py-2 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full text-white font-bold text-xs sm:text-sm shadow-lg flex items-center space-x-2">
                    <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span>MOST POPULAR</span>
                  </div>
                </div>
              )}

              <div
                className={`relative h-full p-6 sm:p-8 rounded-2xl border-2 transition-all duration-500 transform hover:scale-105 ${
                  plan.popular
                    ? 'border-pink-500 bg-gradient-to-br from-pink-500/10 to-purple-600/10 backdrop-blur-md'
                    : 'border-white/10 bg-white/5 backdrop-blur-md hover:border-pink-500/50'
                }`}
              >
                {/* Glow Effect */}
                {plan.popular && (
                  <div className="absolute -inset-1 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl blur-xl opacity-50"></div>
                )}

                <div className="relative z-10">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    {plan.savings && (
                      <div className="inline-block px-4 py-1 bg-green-500/20 rounded-full text-green-400 text-sm font-semibold mb-4 border border-green-500/30">
                        {plan.savings}
                      </div>
                    )}
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-gray-400 text-sm mb-6">
                      {plan.description}
                    </p>
                    
                    {/* Price */}
                    <div className="flex items-baseline justify-center space-x-2 mb-2">
                      {plan.originalPrice && (
                        <span className="text-2xl text-gray-500 line-through">
                          €{plan.originalPrice}
                        </span>
                      )}
                      <span className="text-5xl font-bold text-gradient">
                        €{plan.price}
                      </span>
                    </div>
                    <p className="text-gray-400">
                      {plan.monthlyPrice && (
                        <span className="text-pink-400 font-semibold">
                          €{plan.monthlyPrice}/mo ·{' '}
                        </span>
                      )}
                      billed per {plan.period}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center mt-0.5">
                          <Check className="w-3 h-3 text-white" strokeWidth={3} />
                        </div>
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Link
                    href={`/join?plan=${plan.id}`}
                    className={`block w-full py-4 text-center font-bold rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white glow'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-gray-400 mb-4">
            ✓ Cancel anytime · No hidden fees · 7-day money-back guarantee
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span>🔒 Secure payment</span>
            <span>·</span>
            <span>💳 All major cards accepted</span>
          </div>
        </div>
      </div>
    </section>
  );
}


