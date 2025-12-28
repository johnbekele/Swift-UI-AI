'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, X, Github, BookOpen, Layers, Sparkles } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/docs', label: 'Documentation' },
  { href: '/components', label: 'Components' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/40 dark:border-border/20">
      <nav className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* SwiftUI-style Logo */}
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-400 via-pink-500 to-violet-600 flex items-center justify-center shadow-lg shadow-pink-500/30 group-hover:shadow-pink-500/50 transition-all group-hover:scale-105">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="w-6 h-6 text-white"
                >
                  {/* Swift bird-inspired icon */}
                  <path
                    d="M20.4 5.6c.4 2.8-1.2 6.4-5.2 9.6 2-1.6 3.2-3.6 3.6-5.6-1.6 2-4.4 4.4-8 6 2.8-.4 5.6-1.6 7.6-3.6-2 2.8-5.6 5.2-9.6 6.4 1.2.4 2.4.4 3.6.4 4.4 0 8-2.4 9.6-6 .8-2 .8-4.4-.4-6.4-.4-.4-.8-.8-1.2-.8z"
                    fill="currentColor"
                  />
                  <path
                    d="M3.6 18.4c4-2 7.2-5.2 9.2-8.8C10 12.4 6.8 14.8 4 16c1.6-2 4-4.8 7.2-7.2C8 10 5.2 12.4 3.2 15.2c-.4-1.6 0-3.6.8-5.2C6 6 10.4 3.6 15.2 4c-3.2 1.2-6 3.6-8 6.4 2.4-2 5.6-4 8.8-4.8-4.8 2-8.8 6-11.2 10.4-.8 1.2-1.2 2-1.2 2.4z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-400 via-pink-500 to-violet-600 blur-xl opacity-40 group-hover:opacity-60 transition-opacity -z-10" />
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl tracking-tight">
                <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-violet-500 bg-clip-text text-transparent">
                  Swift
                </span>
                <span className="text-foreground">UI</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`relative px-4 ${
                    isActive(link.href)
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Button>
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/johnbekele/swiftui-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex"
            >
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                <Github className="w-5 h-5" />
              </Button>
            </a>

            <ThemeToggle />

            <Link href="/components" className="hidden sm:block">
              <Button size="sm" className="gap-2 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25">
                <Layers className="w-4 h-4" />
                Browse
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-4 border-t border-border/40 dark:border-border/20"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
                  <Button
                    variant={isActive(link.href) ? 'secondary' : 'ghost'}
                    className={`w-full justify-start ${
                      isActive(link.href) ? 'bg-violet-500/10 text-violet-600' : ''
                    }`}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              <a
                href="https://github.com/johnbekele/swiftui-ai"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Github className="w-4 h-4" />
                  GitHub
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
