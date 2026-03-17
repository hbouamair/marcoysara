'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Lock, Eye, EyeOff, User, ArrowLeft, Check } from 'lucide-react';

export default function JoinPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign up:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const benefits = [
    "Unlimited access to 500+ video lessons",
    "New content added weekly",
    "HD streaming on any device",
    "Progress tracking & personalized recommendations",
    "Access to exclusive workshops",
    "Join a global community of 50K+ dancers",
  ];

  return (
    <main className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 noise pointer-events-none" />

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/8 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }} />
      <div className="absolute top-3/4 left-1/2 w-64 h-64 bg-amber-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — Benefits */}
          <div className="hidden lg:block space-y-8">
            <div>
              <Link href="/" className="inline-block mb-8">
                <div className="relative h-16 w-auto">
                  <Image
                    src="/logo.png"
                    alt="Marco & Sara"
                    width={200}
                    height={64}
                    className="h-full w-auto object-contain"
                  />
                </div>
              </Link>

              <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
                <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Join the Movement</span>
              </div>

              <h2 className="text-4xl font-black leading-[0.95] mb-4">
                <span className="text-white/30 tracking-[0.35em] uppercase text-xs block mb-3">Start Your</span>
                <span className="text-gradient">Transformation</span>
                <span className="text-white/80 block mt-1"> Today</span>
              </h2>
              <p className="text-lg text-white/40">
                Join thousands of dancers worldwide mastering the art of Bachata
              </p>
            </div>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/15 border border-amber-500/15 flex items-center justify-center mt-0.5">
                    <Check className="w-3.5 h-3.5 text-amber-400" strokeWidth={3} />
                  </div>
                  <p className="text-white/40">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="pt-8">
              <div className="inline-flex items-center px-6 py-3 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08]">
                <p className="text-sm text-white/40">
                  <span className="text-gradient font-black text-2xl">€30</span>
                  <span className="text-white/25 ml-1">/month · Cancel anytime</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="w-full max-w-md mx-auto lg:mx-0">
            <Link
              href="/"
              className="lg:hidden inline-flex items-center space-x-2 text-white/40 hover:text-white transition-colors duration-300 mb-8"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="text-sm">Back to Home</span>
            </Link>

            <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 backdrop-blur-md">
              <div className="lg:hidden text-center mb-6">
                <Link href="/" className="inline-block mb-4">
                  <div className="relative h-12 w-auto mx-auto">
                    <Image
                      src="/logo.png"
                      alt="Marco & Sara"
                      width={160}
                      height={48}
                      className="h-full w-auto object-contain"
                    />
                  </div>
                </Link>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-black text-white/80 mb-2">Create Your Account</h2>
                <p className="text-white/40 text-sm">Start learning with the best today</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-white/40 text-xs uppercase tracking-wider font-medium mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/25 w-5 h-5" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all duration-300"
                      placeholder="Your name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-white/40 text-xs uppercase tracking-wider font-medium mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/25 w-5 h-5" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-12 pr-4 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all duration-300"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-white/40 text-xs uppercase tracking-wider font-medium mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/25 w-5 h-5" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all duration-300"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors duration-300"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-white/40 text-xs uppercase tracking-wider font-medium mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/25 w-5 h-5" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="w-full pl-12 pr-12 py-3.5 bg-white/[0.04] border border-white/[0.08] rounded-xl text-white placeholder-white/25 focus:outline-none focus:border-amber-500/40 transition-all duration-300"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/25 hover:text-white/60 transition-colors duration-300"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-white/[0.08] bg-white/[0.04] text-amber-500 focus:ring-amber-500/40 mt-1"
                    required
                  />
                  <span className="text-sm text-white/40">
                    I agree to the{' '}
                    <Link href="/terms" className="text-amber-400/70 hover:text-amber-400">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy" className="text-amber-400/70 hover:text-amber-400">
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-amber-500/25"
                >
                  Create Account
                </button>
              </form>

              <div className="flex items-center my-6">
                <div className="flex-1 border-t border-white/[0.06]" />
                <span className="px-4 text-xs text-white/25 uppercase tracking-wider">or</span>
                <div className="flex-1 border-t border-white/[0.06]" />
              </div>

              <div className="space-y-3">
                <button className="w-full py-3.5 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.12] text-white/80 font-medium rounded-xl transition-all duration-300 flex items-center justify-center space-x-2">
                  <span className="text-sm">Continue with Google</span>
                </button>
                <button className="w-full py-3.5 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/[0.12] text-white/80 font-medium rounded-xl transition-all duration-300 flex items-center justify-center space-x-2">
                  <span className="text-sm">Continue with Facebook</span>
                </button>
              </div>

              <p className="text-center text-white/40 mt-6 text-sm">
                Already have an account?{' '}
                <Link href="/signin" className="text-amber-400/70 hover:text-amber-400 font-semibold transition-colors duration-300">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
