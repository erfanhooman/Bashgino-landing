import React from "react";
import AppShot from "@/components/AppShot";

const POINTS = [
  "هر حرکت با تصویر و روش درست اجرا، کنار همان ست و تکرار",
  "تیک زدن ست‌ها و ثبت وزن، همان لحظه تمرین",
  "لینک اختصاصی؛ شاگرد فقط برنامه خودش را می‌بیند",
];

export default function ShowcaseTrainee() {
  return (
    <section id="trainee-view" className="py-12 sm:py-24 bg-app border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-brand">از نگاه شاگرد</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight">
              شاگردت دقیقاً می‌داند چه کاری باید انجام دهد
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              لینک اختصاصی‌اش را باز می‌کند و تمرین امروز را می‌بیند: هر حرکت، ست، تکرار و استراحتش مشخص است.
              کنار همان حرکت، راهنمای تصویری و روش درست اجرا هم هست؛ لازم نیست دنبال عکس یا توضیح بگردد.
            </p>

            <div className="rounded-xl border border-brand-border bg-brand-subtle/60 p-4">
              <p className="text-[11px] font-bold text-brand">مشکلی که باشگینو حل می‌کند</p>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-ink leading-relaxed">
                شاگردت دقیقاً می‌بیند چه کاری باید انجام دهد و روش درست انجامش چیست — همه در یک صفحه، کنار هم.
              </p>
            </div>

            <div className="pt-1 space-y-2.5 text-xs sm:text-sm font-semibold text-secondary">
              {POINTS.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Real screenshots: trainee workout list + movement guide */}
          <div className="lg:col-span-7 min-w-0">
            <div className="max-w-[520px] mx-auto">
              <div className="-mx-4 px-4 sm:mx-0 sm:px-0">
                <div
                  className="flex items-start gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory scroll-px-4 no-scrollbar pb-3 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0"
                  tabIndex={0}
                  role="region"
                  aria-label="نمایش صفحه‌های اپلیکیشن از نگاه شاگرد"
                >
                  <div className="w-[76vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none">
                    <AppShot
                      src="/app-shots/screenshot-3.webp"
                      alt="صفحه تمرین‌های من در باشگینو؛ شاگرد حرکات روز را با ست و تکرار می‌بیند و انجام‌شده را تیک می‌زند"
                      sizes="(max-width: 640px) 76vw, (max-width: 1024px) 45vw, 250px"
                    />
                    <p className="mt-3 text-center text-[11px] sm:text-xs font-bold text-secondary">
                      تمرین امروز، دقیق و مرحله‌به‌مرحله
                    </p>
                  </div>

                  <div className="w-[76vw] max-w-[300px] shrink-0 snap-center sm:w-auto sm:max-w-none sm:pt-12">
                    <AppShot
                      src="/app-shots/screenshot-2.webp"
                      alt="صفحه اجرای حرکت در باشگینو؛ تصویر و انیمیشن راهنمای حرکت کنار ثبت ست و وزن"
                      sizes="(max-width: 640px) 76vw, (max-width: 1024px) 45vw, 250px"
                    />
                    <p className="mt-3 text-center text-[11px] sm:text-xs font-bold text-secondary">
                      راهنمای تصویری، کنار همان حرکت
                    </p>
                  </div>
                </div>

                <p className="mt-1 text-center text-[11px] font-semibold text-muted sm:hidden">
                  برای دیدن راهنمای حرکت، به چپ بکشید ←
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
