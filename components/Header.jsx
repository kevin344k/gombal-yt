'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Productos', href: '#portfolio' },
    { label: 'Paquetes', href: '#pricing' },
    { label: 'Contacto', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-dark-gta to-black/80 backdrop-blur-md border-b border-accent-gta/30 shadow-2xl shadow-accent-gta/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-accent-gta shadow-lg shadow-accent-gta/50 group-hover:shadow-accent-gta group-hover:scale-110 transition-all">
              <Image
                src="/images/logo.jpeg"
                alt="GombalYT Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="hidden sm:inline font-bold text-xl bg-clip-text text-transparent group-hover:from-purple-400 group-hover:to-accent-gta transition-all">
              ლ𝔾𝕠𝕞𝕓𝕒𝕝𝕐𝕿ლ
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-accent-gta hover:shadow-lg hover:shadow-accent-gta/50 transition-all px-3 py-1 rounded"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Discord Button */}
          <a
            href="https://discord.gg/gombalyt"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:block bg-gradient-to-r from-accent-gta to-blue-600 hover:from-blue-600 hover:to-accent-gta text-white px-6 py-2 rounded-lg font-bold transition-all shadow-lg shadow-accent-gta/50 hover:shadow-xl"
          >
            🎮 Discord
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-accent-gta p-2 hover:bg-accent-gta/10 rounded"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4 bg-black/50 p-4 rounded-lg border border-accent-gta/30">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-gray-300 hover:text-accent-gta py-2 px-2 rounded hover:bg-accent-gta/10"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://discord.gg/gombalyt"
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-accent-gta hover:bg-red-700 text-white px-4 py-2 rounded-lg font-bold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Únete a Discord
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
