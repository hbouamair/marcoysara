'use client';

import { Instagram, Facebook, Youtube, Music } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const socials = [
  { href: "https://instagram.com/marcoysaraoficial", Icon: Instagram, label: "Instagram" },
  { href: "https://facebook.com/marcoysara", Icon: Facebook, label: "Facebook" },
  { href: "https://youtube.com/@marcoysara", Icon: Youtube, label: "YouTube" },
  { href: "https://tiktok.com/@marcoysara", Icon: Music, label: "TikTok" },
];

const classLinks = [
  { href: '/partnerwork', label: 'Partnerwork' },
  { href: '/mens-styling', label: "Men's Styling" },
  { href: '/ladies-styling', label: "Lady's Styling" },
  { href: '/musicality', label: 'Musicality' },
  { href: '/grupo-esencia', label: 'Grupo Esencia' },
];

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/instructors', label: 'Instructors' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
  { href: '/careers', label: 'Careers' },
];

const supportLinks = [
  { href: '/faq', label: 'FAQ' },
  { href: '/help', label: 'Help Center' },
  { href: '/gift-card', label: 'Buy a Gift Card' },
  { href: '/redeem', label: 'Redeem Gift Card' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <div className="relative z-10 container mx-auto px-6">
        {/* ── Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-5">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 w-auto">
                <Image src="/logo.png" alt="Marco & Sara" width={160} height={48} className="h-full w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </Link>
            <p className="text-white/25 text-sm leading-relaxed font-light max-w-xs">
              Where movement meets music. Master the art of Bachata with world-renowned instructors.
            </p>
            <div className="flex space-x-3">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.06] hover:border-amber-500/20 hover:bg-white/[0.08] flex items-center justify-center transition-all duration-300"
                >
                  <Icon className="w-4 h-4 text-white/30 hover:text-white/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Classes */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-5">Classes</h4>
            <ul className="space-y-3">
              {classLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/25 hover:text-white/60 transition-colors duration-300 text-sm font-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-5">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/25 hover:text-white/60 transition-colors duration-300 text-sm font-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[11px] font-semibold text-white/40 uppercase tracking-[0.2em] mb-5">Support</h4>
            <ul className="space-y-3">
              {supportLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="text-white/25 hover:text-white/60 transition-colors duration-300 text-sm font-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          <p className="text-white/15 text-xs">&copy; {new Date().getFullYear()} Marco & Sara. All rights reserved.</p>
          <p className="text-white/15 text-xs">
            Designed & Developed by <span className="text-gradient font-semibold">Smarty</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
