"use client";

import React, { useState } from "react";
import Logo from "@/components/Logo";
import { appUrl } from "@/lib/links";

interface NavProps {
  /** Account links go straight to the app host; no embedder state needed. */
}

export default function Nav(_props: NavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "امکانات", href: "#features" },
    { label: "اپ اندروید", href: "#download" },
    { label: "قیمت", href: "#pricing" },
    { label: "سوال‌ها", href: "#faq" },
  ];

  return (
    <>
      <header className="site-header sticky top-0 z-40 w-full border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          {/* Brand Mark + Wordmark */}
          <Logo href="#" />

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-semibold text-secondary"
            aria-label="بخش‌های اصلی صفحه"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-ink transition-colors py-1 focus-visible:outline-none focus-visible:text-brand"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* End Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Login Button (desktop; mobile uses the drawer) */}
            <span className="hidden sm:inline-flex">
              <a
                href={appUrl("/login") ?? undefined}
                className="btn-secondary whitespace-nowrap text-xs sm:text-sm font-bold px-3.5 sm:px-4"
              >
                ورود
              </a>
            </span>

            {/* Free Trial CTA */}
            <a
              href={appUrl("/register") ?? undefined}
              className="btn-primary whitespace-nowrap text-xs sm:text-sm font-bold px-3 sm:px-4 shadow-sm"
            >
              شروع رایگان
            </a>

            {/* Mobile Menu Toggle Button (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer"
              aria-label="باز و بسته کردن منوی ناوبری"
              className="lg:hidden w-11 h-11 rounded-md border border-line-strong bg-surface hover:bg-subtle text-ink flex items-center justify-center transition-colors shrink-0"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12"></path>
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16"></path>
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-surface/95 backdrop-blur-md border-b border-line p-6 flex flex-col justify-between overflow-y-auto overscroll-contain"
        >
          <nav className="space-y-4" aria-label="منوی موبایل">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center text-base font-bold text-ink hover:text-brand transition-colors py-2 border-b border-line/60"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-6 space-y-3">
            <a
              href={appUrl("/login") ?? undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="btn-secondary w-full text-sm font-bold flex items-center justify-center"
            >
              ورود به حساب
            </a>
            <a
              href={appUrl("/register") ?? undefined}
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full text-sm font-bold flex items-center justify-center"
            >
              شروع رایگان
            </a>
          </div>
        </div>
      )}
    </>
  );
}
