'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign in:', { email, password });
  };

  return (
    <main className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 noise pointer-events-none" />

      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-pink-500/8 rounded-full blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="inline-flex items-center space-x-2 text-white/40 hover:text-white transition-colors duration-300 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Back to Home</span>
        </Link>

        <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 backdrop-blur-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block mb-6">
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

            <div className="inline-flex items-center space-x-2 px-5 py-2 bg-white/[0.05] backdrop-blur-md rounded-full border border-white/[0.08] mb-6">
              <span className="text-[11px] font-semibold text-white/50 uppercase tracking-[0.2em]">Welcome Back</span>
            </div>

            <h2 className="text-3xl font-black text-white/80 mb-2">
              <span className="text-gradient">Sign In</span>
            </h2>
            <p className="text-white/40 text-sm">Continue your dance journey</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-white/40 text-xs uppercase tracking-wider font-medium mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/25 w-5 h-5" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-white/[0.08] bg-white/[0.04] text-amber-500 focus:ring-amber-500/40"
                />
                <span className="text-sm text-white/40">Remember me</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-amber-400/70 hover:text-amber-400 transition-colors duration-300"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white rounded-full text-sm font-bold transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-amber-500/25"
            >
              Sign In
            </button>
          </form>

          <div className="flex items-center my-8">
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

          <p className="text-center text-white/40 mt-8 text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/join" className="text-amber-400/70 hover:text-amber-400 font-semibold transition-colors duration-300">
              Join Now
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
