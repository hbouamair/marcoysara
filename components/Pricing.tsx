'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    id: 1, name: "Monthly", price: "30", period: "month",
    description: "No commitment. Instant access.",
    savings: null, originalPrice: null, monthlyPrice: null,
    features: ["Unlimited access to all classes", "New content weekly", "HD video streaming", "Mobile & desktop access", "Progress tracking", "Community access"],
    popular: false,
  },
  {
    id: 2, name: "Quarterly", price: "81", originalPrice: "90", period: "3 months", monthlyPrice: "27",
    description: "Commit to growth. Save more.",
    savings: "Save 10%",
    features: ["Everything in Monthly", "Priority support", "Exclusive workshops", "Advanced technique guides", "Personalized recommendations", "Early access to new content", "Downloadable resources"],
    popular: true,
  },
  {
    id: 3, name: "6 Months", price: "159", originalPrice: "180", period: "6 months", monthlyPrice: "26.5",
    description: "Half a year of serious growth.",
    savings: "Save 15%",
    features: ["Everything in Quarterly", "Dedicated success coach", "Monthly live Q&A sessions", "Performance feedback", "Custom training plans", "VIP community access", "Lifetime resource library"],
    popular: false,
  },
];

export default function Pricing() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="relative py-32 md:py-40 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-white/[0.015] to-black" />

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Section Header ── */}
        <div className={`text-center mb-20 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center space-x-2.5 px-5 py-2.5 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-8">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Pricing</span>
          </div>
          <h2 className="text-center leading-[0.9] tracking-tighter">
            <span className="block text-[clamp(0.8rem,1.5vw,1.1rem)] font-semibold tracking-[0.35em] text-white/30 uppercase mb-3">Choose Your</span>
            <span className="block text-[clamp(2.5rem,6vw,5rem)] font-black text-gradient">PATH</span>
          </h2>
          <p className="text-sm sm:text-base text-white/35 max-w-xl mx-auto mt-6 font-light">
            Start your journey today and see progress from your very first session
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative transition-all duration-700 ${plan.popular ? 'lg:-mt-4' : ''} ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${200 + index * 150}ms` }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <div className="px-5 py-1.5 bg-gradient-to-r from-amber-500 to-orange-600 rounded-full text-white font-bold text-[10px] uppercase tracking-wider shadow-lg shadow-amber-500/20 flex items-center space-x-1.5">
                    <Sparkles className="w-3 h-3" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className={`relative h-full rounded-2xl border transition-all duration-500 hover:-translate-y-1 ${
                plan.popular
                  ? 'border-amber-500/30 bg-white/[0.05]'
                  : 'border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12]'
              }`}>
                {plan.popular && (
                  <div className="absolute -inset-px bg-gradient-to-b from-amber-500/20 via-transparent to-transparent rounded-2xl pointer-events-none" />
                )}

                <div className="relative z-10 p-7 sm:p-8">
                  {/* Header */}
                  <div className="text-center mb-8">
                    {plan.savings && (
                      <div className="inline-block px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-400/80 text-[10px] font-bold uppercase tracking-wider mb-4 border border-emerald-500/15">
                        {plan.savings}
                      </div>
                    )}
                    <h3 className="text-lg font-bold text-white/80 mb-1">{plan.name}</h3>
                    <p className="text-white/30 text-xs mb-6">{plan.description}</p>
                    <div className="flex items-baseline justify-center space-x-2 mb-1">
                      {plan.originalPrice && (
                        <span className="text-lg text-white/20 line-through">€{plan.originalPrice}</span>
                      )}
                      <span className="text-4xl sm:text-5xl font-black text-gradient">€{plan.price}</span>
                    </div>
                    <p className="text-white/25 text-xs">
                      {plan.monthlyPrice && <span className="text-amber-400/60 font-semibold">€{plan.monthlyPrice}/mo · </span>}
                      billed per {plan.period}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-amber-500/15 flex items-center justify-center mt-0.5 border border-amber-500/15">
                          <Check className="w-2.5 h-2.5 text-amber-400/70" strokeWidth={3} />
                        </div>
                        <span className="text-white/35 text-sm font-light">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={`/join?plan=${plan.id}`}
                    className={`group block w-full py-3.5 text-center font-bold text-sm tracking-wide rounded-xl transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:shadow-lg hover:shadow-amber-500/20 hover:scale-[1.02]'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] text-white/50 hover:text-white border border-white/[0.06] hover:border-white/[0.12]'
                    }`}
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span>Get Started</span>
                      {plan.popular && <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />}
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Trust ── */}
        <div className={`text-center mt-14 transition-all duration-1000 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-white/20 text-xs uppercase tracking-wider">
            Cancel anytime · No hidden fees · 7-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
}
