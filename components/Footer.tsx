'use client';

import { Instagram, Facebook, Youtube, Music } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden border-t border-white/10">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-purple-950/20"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <div className="relative h-16 w-auto">
                <Image
                  src="/logo.png"
                  alt="Marco & Sara"
                  width={200}
                  height={64}
                  className="h-full w-auto object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Where movement meets music. Master the art of Bachata with world-renowned instructors.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com/marcoysaraoficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://facebook.com/marcoysara"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://youtube.com/@marcoysara"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
              >
                <Youtube className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://tiktok.com/@marcoysara"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-600 flex items-center justify-center transition-all duration-300 transform hover:scale-110 group"
              >
                <Music className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Classes */}
          <div>
            <h4 className="text-white font-bold mb-4">Classes</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/partnerwork"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Partnerwork
                </Link>
              </li>
              <li>
                <Link
                  href="/mens-styling"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Men&apos;s Styling
                </Link>
              </li>
              <li>
                <Link
                  href="/ladies-styling"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Lady&apos;s Styling
                </Link>
              </li>
              <li>
                <Link
                  href="/musicality"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Musicality
                </Link>
              </li>
              <li>
                <Link
                  href="/grupo-esencia"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Grupo Esencia
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-4">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/instructors"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Instructors
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/help"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/gift-card"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Buy a Gift Card
                </Link>
              </li>
              <li>
                <Link
                  href="/redeem"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Redeem Gift Card
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-pink-400 transition-colors duration-300 text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Marco & Sara. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Designed & Developed by <span className="text-gradient font-semibold">Smarty</span>
          </p>
        </div>
      </div>
    </footer>
  );
}


