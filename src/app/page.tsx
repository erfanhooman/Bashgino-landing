"use client";

import React, { useState } from "react";
import Nav from "@/components/Nav";
import HeroWorkspaceMockup from "@/components/HeroWorkspaceMockup";
import ProofStrip from "@/components/ProofStrip";
import ShowcasePlanBuilder from "@/components/ShowcasePlanBuilder";
import ShowcaseTrainee from "@/components/ShowcaseTrainee";
import ShowcaseProgress from "@/components/ShowcaseProgress";
import DownloadAndroid from "@/components/DownloadAndroid";
import PricingCalculator from "@/components/PricingCalculator";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";
import LegalModal from "@/components/LegalModal";
import { HomeJsonLd } from "@/components/JsonLd";
import { goToApp } from "@/lib/links";

const BENEFITS = [
  {
    icon: "☰",
    title: "ساخت برنامه تمرینی",
    body: "از یک روز خالی یا قالب آماده شروع کن، حرکت‌ها را بچین و ست، تکرار و استراحت هر حرکت را مشخص کن.",
    where: "در بخش برنامه‌های تمرینی",
  },
  {
    icon: "🎬",
    title: "راهنمای اجرای هر حرکت",
    body: "شاگردت تصویر و روش درست اجرای هر حرکت را کنار همان ست و تکرار می‌بیند؛ بدون پرسیدن و گشتن.",
    where: "در صفحه تمرین شاگرد",
  },
  {
    icon: "👥",
    title: "پیگیری شاگرد",
    body: "می‌بینی چه کسی تمرین کرده، چه جلسه‌ای مانده و برنامه هر شاگرد در چه وضعیتی است.",
    where: "در فهرست شاگردها",
  },
  {
    icon: "📈",
    title: "دیدن پیشرفت شاگرد",
    body: "جلسه‌ها، زمان تمرین، ست‌ها، وزن‌ها و رکوردها مرتب در پرونده همان شاگرد ثبت می‌شوند.",
    where: "در پرونده هر شاگرد",
  },
];

export default function LandingPage() {
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalMode, setLegalModalMode] = useState<"privacy" | "terms">("privacy");

  const handleOpenLegal = (mode: "privacy" | "terms") => {
    setLegalModalMode(mode);
    setLegalModalOpen(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-app text-ink selection:bg-brand/20 selection:text-ink">
        <HomeJsonLd />
        {/* Skip to Content for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-ink focus:border focus:border-brand focus:rounded-md focus:shadow-lg"
        >
          رفتن به محتوای اصلی
        </a>

        {/* 1. Header & Navigation */}
        <Nav />

        <main id="main-content">
          {/* 2. Hero with real app screens */}
          <HeroWorkspaceMockup />

          {/* 3. Key proof points & brand tagline */}
          <ProofStrip />

          {/* 4. Benefits: 4 core value pillars */}
          <section id="features" aria-labelledby="features-title" className="py-12 sm:py-24 bg-surface border-t border-line">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <span className="text-xs font-bold text-brand">چه چیزی به دست می‌آوری</span>
                <h2 id="features-title" className="mt-3 text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  از ساخت برنامه تا دیدن پیشرفت شاگرد
                </h2>
                <p className="mt-3 text-base text-secondary leading-relaxed">
                  هر بخش به یک کار واقعی وصل است، نه به یک وعده کلی.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {BENEFITS.map((benefit) => (
                  <article key={benefit.title} className="p-5 sm:p-6 rounded-xl border border-line bg-surface-subtle/50 shadow-xs space-y-3">
                    <div className="w-10 h-10 rounded-lg bg-brand-subtle text-brand flex items-center justify-center font-bold text-base" aria-hidden="true">
                      {benefit.icon}
                    </div>
                    <h3 className="text-base font-bold text-ink">{benefit.title}</h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-secondary">{benefit.body}</p>
                    <p className="flex items-center gap-1.5 text-xs text-muted pt-2 border-t border-line/60">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                      <span>{benefit.where}</span>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Product showcases built from real screenshots */}
          <ShowcasePlanBuilder />
          <ShowcaseTrainee />
          <ShowcaseProgress />

          {/* 5b. Android app download — one click, same-origin redirect to the latest APK */}
          <DownloadAndroid />

          {/* 6. Pricing Cards & Recommender — choosing a plan starts registration in the app */}
          <PricingCalculator onSelectPlan={() => goToApp("/register")} />

          {/* 7. FAQ Accordion */}
          <FaqSection />
        </main>

        {/* 8. Footer */}
        <Footer onOpenLegal={handleOpenLegal} />

        {/* 9. Legal modal — the only overlay the landing owns */}
        <LegalModal
          isOpen={legalModalOpen}
          onClose={() => setLegalModalOpen(false)}
          mode={legalModalMode}
        />
    </div>
  );
}
