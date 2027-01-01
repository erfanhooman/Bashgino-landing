import React from "react";
import AppShot from "@/components/AppShot";

const POINTS = [
  "جلسه‌های ثبت‌شده و زمان هر تمرین",
  "ست‌ها، وزن‌ها و حجم کار در یک نگاه",
  "سابقه کامل هر شاگرد، مرتب در پرونده خودش",
];

export default function ShowcaseProgress() {
  return (
    <section id="progress" className="py-12 sm:py-24 bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Real screenshot */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="relative mx-auto max-w-[280px] sm:max-w-[340px]">
              <div
                className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-surface-subtle via-surface to-brand-subtle/50 border border-line"
                aria-hidden="true"
              />
              <div className="relative">
                <AppShot
                  src="/app-shots/screenshot-4.webp"
                  alt="صفحه سابقه و پیشرفت شاگرد در باشگینو با زمان تمرین، جلسه‌های ثبت‌شده، ست‌ها و حجم کار"
                  sizes="(max-width: 1024px) 70vw, 340px"
                />
                <div className="mt-4 mx-auto w-fit rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-lg sm:absolute sm:-bottom-4 sm:-left-6 sm:mt-0 sm:mx-0">
                  <p className="text-[11px] font-bold text-ink">هر جلسه، در پرونده شاگرد ثبت می‌شود</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-4">
            <span className="text-xs font-bold text-brand">پیگیری و پیشرفت</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight">
              پیشرفت شاگردت را ببین، نه حدس بزن
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              هر جلسه‌ای که شاگردت ثبت می‌کند در پرونده‌اش می‌نشیند: زمان تمرین، ست‌ها، وزنه‌ها و حجم کار.
              سابقه را مرور می‌کنی و می‌دانی برنامه جواب داده یا باید تغییر کند.
            </p>

            <div className="pt-2 space-y-2.5 text-xs sm:text-sm font-semibold text-secondary">
              {POINTS.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-surface-subtle/60 p-3.5">
                <p className="text-[11px] text-muted font-semibold">پیگیری شاگرد</p>
                <p className="mt-1 text-sm font-extrabold text-ink">همیشه در جریان باش</p>
              </div>
              <div className="rounded-xl border border-line bg-surface-subtle/60 p-3.5">
                <p className="text-[11px] text-muted font-semibold">پیشرفت شاگرد</p>
                <p className="mt-1 text-sm font-extrabold text-ink">با عدد و سابقه</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
