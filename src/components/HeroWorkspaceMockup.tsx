"use client";

import React from "react";
import AppShot from "@/components/AppShot";
import { appUrl } from "@/lib/links";

export default function HeroWorkspaceMockup() {
  return (
    <section aria-labelledby="hero-title" className="relative pt-8 sm:pt-16 pb-12 sm:pb-24 overflow-hidden bg-athletic-grid">
      {/* Soft brand wash behind the hero */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-brand-subtle/70 via-brand-subtle/20 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Editorial copy */}
          <div className="lg:col-span-5 text-center lg:text-start">
            <h1
              id="hero-title"
              className="text-3xl sm:text-4xl lg:text-[2.9rem] font-black text-ink tracking-tight leading-[1.3]"
            >
              برنامه تمرینی بساز، به شاگردهات بده،{" "}
              <span className="block mt-1.5 text-brand">پیشرفتشون رو ببین</span>
            </h1>

            <p className="mt-5 text-sm sm:text-lg text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0">
              باشگینو فضای کاری مربی و باشگاه است: برنامه تمرینی می‌سازی، شاگردت دقیقاً می‌بیند چه کاری و چگونه
              انجام دهد، و سابقه و پیشرفتش همان‌جا ثبت می‌شود.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href={appUrl("/register") ?? undefined}
                className="btn-primary w-full sm:w-auto text-sm sm:text-base font-bold px-7 py-3 shadow-sm flex items-center justify-center gap-2"
              >
                <span>شروع رایگان</span>
                <svg className="w-4 h-4 rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </a>
              <a
                href={appUrl("/login") ?? undefined}
                className="btn-secondary w-full sm:w-auto text-sm sm:text-base font-semibold px-6 py-3"
              >
                ورود به حساب
              </a>
            </div>
          </div>

          {/* Real app screens */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[620px]">
              {/* Stage */}
              <div
                className="absolute inset-x-4 top-8 bottom-4 rounded-[3rem] border border-line bg-gradient-to-br from-surface via-surface to-brand-subtle/50 shadow-inner"
                aria-hidden="true"
              />

              <div className="relative flex items-end justify-center gap-3 sm:gap-5 px-2 py-6">
                <div className="hidden sm:block w-[29%] shrink-0 translate-y-6 -rotate-6 opacity-95">
                  <AppShot
                    src="/app-shots/screenshot-1.webp"
                    alt="صفحه ساخت برنامه تمرینی در باشگینو با حرکات، ست و تکرار هر روز"
                    sizes="(max-width: 1024px) 25vw, 180px"
                  />
                </div>

                <div className="w-[76%] sm:w-[42%] shrink-0 relative z-10">
                  <AppShot
                    src="/app-shots/screenshot-3.webp"
                    alt="صفحه تمرین شاگرد در باشگینو با حرکات روز، تیک انجام‌شدن و راهنمای تصویری"
                    priority
                    sizes="(max-width: 640px) 76vw, (max-width: 1024px) 40vw, 260px"
                  />
                </div>

                <div className="hidden sm:block w-[29%] shrink-0 translate-y-6 rotate-6 opacity-95">
                  <AppShot
                    src="/app-shots/screenshot-4.webp"
                    alt="صفحه سابقه و پیشرفت شاگرد در باشگینو با جلسه‌ها، ست‌ها و زمان تمرین"
                    sizes="(max-width: 1024px) 25vw, 180px"
                  />
                </div>
              </div>

              {/* Floating callouts — marketing labels, not app UI */}
              <div className="absolute -top-1 right-1 sm:right-4 z-20 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-lg backdrop-blur-sm">
                <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-ink">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-success-subtle text-success text-[9px]" aria-hidden="true">
                    ✓
                  </span>
                  شاگردت دقیقاً می‌داند چه کند
                </p>
              </div>

              <div className="hidden sm:block absolute bottom-6 left-2 z-20 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-lg backdrop-blur-sm">
                <p className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-ink">
                  <span className="grid h-4 w-4 place-items-center rounded-full bg-brand-subtle text-brand text-[9px]" aria-hidden="true">
                    ↑
                  </span>
                  پیشرفت هر جلسه ثبت می‌شود
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
