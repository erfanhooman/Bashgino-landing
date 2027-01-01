import React from "react";
import AppShot from "@/components/AppShot";

const POINTS = [
  "تقویم هفتگی از شنبه تا جمعه، هماهنگ با باشگاه‌های ایران",
  "حرکت‌ها با تصویر، ست، تکرار و استراحت مشخص",
  "برنامه آماده را برای شاگرد دیگر یا هفته جدید کپی کن",
];

export default function ShowcasePlanBuilder() {
  return (
    <section id="plan-builder" className="py-12 sm:py-24 bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text */}
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold text-brand">برنامه تمرینی</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight">
              برنامه‌ای که شاگردت دقیقاً می‌فهمد
            </h2>
            <p className="text-sm sm:text-base text-secondary leading-relaxed">
              روزهای هفته را بچین، حرکت‌ها را از بانک ۷۰۱ حرکتی انتخاب کن و برای هر حرکت ست، تکرار و استراحت
              بنویس. تصویر حرکت کنارش می‌ماند تا هنگام اجرا هیچ ابهامی نماند.
            </p>

            <div className="pt-2 space-y-2.5 text-xs sm:text-sm font-semibold text-secondary">
              {POINTS.map((point) => (
                <div key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-2">
              <span className="badge-brand inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold">
                ۷۰۱ حرکت با راهنما
              </span>
              <span className="badge-success inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold">
                آماده تخصیص
              </span>
            </div>
          </div>

          {/* Real screenshot */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-[280px] sm:max-w-[340px]">
              <div
                className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-brand-subtle via-surface to-surface-subtle border border-line"
                aria-hidden="true"
              />
              <div className="relative">
                <AppShot
                  src="/app-shots/screenshot-1.webp"
                  alt="صفحه ساخت برنامه تمرینی باشگینو با روزهای هفته، حرکت‌ها، تصویر حرکت و ست و تکرار"
                  sizes="(max-width: 1024px) 70vw, 340px"
                />
                <div className="mt-4 mx-auto w-fit rounded-xl border border-line bg-surface px-3.5 py-2.5 shadow-lg sm:absolute sm:-bottom-4 sm:-right-6 sm:mt-0 sm:mx-0">
                  <p className="text-[11px] font-bold text-ink">تصویر و راهنمای هر حرکت، کنار خودش</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
