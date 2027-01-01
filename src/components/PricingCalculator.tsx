"use client";

import React, { useState } from "react";
import { toFaDigits, faNumber } from "@/lib/format";
import { appUrl } from "@/lib/links";

interface PricingCalculatorProps {
  onSelectPlan: (planName: string) => void;
}

const FEATURES = [
  "برنامه تمرینی و تغذیه",
  "پیگیری شاگردها",
  "راهنمای اجرای حرکات",
  "پیشرفت و سابقه تمرین",
];

const PLANS = [
  {
    id: "starter",
    name: "شروع",
    max: 3,
    price: 0,
    period: "یک ماه رایگان",
    audience: "برای شروع و آشنایی",
    cta: "شروع رایگان",
    selectName: "شروع (رایگان)",
    featured: false,
  },
  {
    id: "coach",
    name: "مربی شخصی",
    max: 10,
    price: 560000,
    period: "دوره یک‌ماهه",
    audience: "مناسب مربی شخصی",
    cta: "انتخاب این پلن",
    selectName: "مربی شخصی (۱۰ کاربر)",
    featured: false,
  },
  {
    id: "small-gym",
    name: "باشگاه کوچک",
    max: 30,
    price: 1540000,
    period: "دوره یک‌ماهه",
    audience: "مناسب باشگاه‌های کوچک",
    cta: "انتخاب این پلن",
    selectName: "باشگاه کوچک (۳۰ کاربر)",
    featured: true,
  },
  {
    id: "large-gym",
    name: "باشگاه بزرگ",
    max: 50,
    price: 2480000,
    period: "دوره یک‌ماهه",
    audience: "برای باشگاه‌های پرجمعیت",
    cta: "انتخاب این پلن",
    selectName: "باشگاه بزرگ (۵۰ کاربر)",
    featured: false,
  },
] as const;

type PlanId = (typeof PLANS)[number]["id"];

export default function PricingCalculator({ onSelectPlan }: PricingCalculatorProps) {
  const [userCount, setUserCount] = useState<number>(15);

  let recId: PlanId = "starter";
  if (userCount > 3 && userCount <= 10) recId = "coach";
  else if (userCount > 10 && userCount <= 30) recId = "small-gym";
  else if (userCount > 30) recId = "large-gym";

  const recommendation = PLANS.find((plan) => plan.id === recId) ?? PLANS[0];

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-12 sm:py-24 bg-surface border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold text-brand">قیمت‌گذاری شفاف</span>
          <h2 id="pricing-title" className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight">
            پلن‌ها بر اساس تعداد کاربر
          </h2>
          <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
            همه پلن‌ها همه امکانات را دارند؛ تفاوت فقط در سقف کاربر است. تعداد کاربر شامل مربی و شاگردها با هم
            می‌شود، پس فقط همان ظرفیتی را انتخاب کن که لازم داری.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="badge-brand inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold">
              همه امکانات در همه پلن‌ها
            </span>
            <span className="badge-success inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold">
              ارتقای پلن در هر زمان
            </span>
            <span className="badge-info inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold">
              شامل مربی و شاگردها
            </span>
          </div>
        </div>

        {/* Plan recommender */}
        <div className="mt-10 rounded-2xl border border-line bg-surface-subtle/50 p-6 sm:p-8 shadow-xs">
          <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            {/* Slider */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-brand">پیدا کردن پلن مناسب</span>
                  <h3 className="mt-1 text-base sm:text-lg font-extrabold text-ink">چند کاربر داری؟</h3>
                </div>
                <div className="text-end shrink-0">
                  <div className="text-2xl sm:text-3xl font-black text-ink tabular-nums">
                    {toFaDigits(userCount)}
                  </div>
                  <div className="text-[11px] font-semibold text-muted">کاربر</div>
                </div>
              </div>

              <div className="pt-1">
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={userCount}
                  onChange={(e) => setUserCount(Number(e.target.value))}
                  className="bashgino-slider"
                  aria-label="انتخاب تعداد کاربران"
                />
                <div className="mt-2 flex justify-between text-[11px] font-bold text-muted">
                  <span>{toFaDigits(1)} کاربر</span>
                  <span>{toFaDigits(10)} کاربر</span>
                  <span>{toFaDigits(30)} کاربر</span>
                  <span>{toFaDigits(50)} کاربر</span>
                </div>
              </div>

              <p className="text-[11px] text-muted leading-relaxed">
                اسلایدر را حرکت بده تا پلن متناسب با تعداد کاربرهایت را ببینی.
              </p>
            </div>

            {/* Recommendation card */}
            <div className="rounded-xl border border-brand-border bg-surface p-5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="badge-brand inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold">
                  پلن پیشنهادی
                </span>
                <span className="text-[11px] font-semibold text-muted">
                  تا {toFaDigits(recommendation.max)} کاربر
                </span>
              </div>

              <h3 className="mt-3 text-lg font-extrabold text-ink">{recommendation.name}</h3>

              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-xl font-black text-ink tabular-nums">
                  {recommendation.price === 0 ? "رایگان" : faNumber(recommendation.price)}
                </span>
                {recommendation.price > 0 && <span className="text-xs text-muted">تومان</span>}
              </div>

              <p className="mt-1 text-[11px] text-secondary leading-relaxed">
                {recommendation.price === 0
                  ? "یک ماه رایگان برای شروع"
                  : `سرانه هر کاربر: ${faNumber(Math.round(recommendation.price / userCount))} تومان`}
              </p>

              <a
                href={appUrl("/register") ?? undefined}
                className="btn-primary mt-4 w-full text-xs font-bold flex items-center justify-center"
              >
                انتخاب پلن پیشنهادی
              </a>
            </div>
          </div>
        </div>

        {/* Plan cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PLANS.map((plan) => {
            const isRec = recId === plan.id;
            const perUser =
              plan.price === 0 ? "رایگان" : `${faNumber(Math.round(plan.price / plan.max))} تومان`;

            return (
              <div
                key={plan.id}
                onClick={() => setUserCount(plan.max)}
                className={`relative p-5 sm:p-6 rounded-xl transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isRec
                    ? "bg-brand-subtle/40 border-2 border-brand shadow-md"
                    : "bg-surface border border-line hover:border-line-strong hover:shadow-sm"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-6">
                    <p className="text-xs font-bold text-secondary">تا {toFaDigits(plan.max)} کاربر</p>
                    {isRec ? (
                      <span className="badge-brand inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold">
                        پیشنهاد برای تو
                      </span>
                    ) : plan.featured ? (
                      <span className="badge-success inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold">
                        محبوب باشگاه‌ها
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-3 flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold leading-none text-ink tabular-nums">
                      {plan.price === 0 ? "رایگان" : faNumber(plan.price)}
                    </span>
                    {plan.price > 0 && <span className="text-xs text-muted">تومان</span>}
                  </div>
                  <p className="mt-2 text-xs text-muted">{plan.period}</p>
                  <p className="mt-1 text-xs text-muted">{plan.audience}</p>

                  <div className="mt-3 flex items-center justify-between rounded-md bg-surface-subtle px-2.5 py-1.5 text-[11px]">
                    <span className="text-muted">سرانه هر کاربر</span>
                    <strong className="text-ink">{perUser}</strong>
                  </div>

                  <div className="my-3 sm:my-4 hairline" />

                  <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-[13px] leading-6 text-secondary sm:block sm:space-y-2 sm:text-sm">
                    {FEATURES.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <span className="text-brand font-bold" aria-hidden="true">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={appUrl("/register") ?? undefined}
                  className={`w-full mt-6 text-sm font-bold flex items-center justify-center ${isRec ? "btn-primary" : "btn-secondary"}`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>

        {/* Pricing footnote */}
        <p className="mt-8 text-xs leading-6 text-muted">
          دوره رایگان برای هر حساب یک بار فعال می‌شود. قیمت هر پلن برای یک دوره یک‌ماهه است.
        </p>
      </div>
    </section>
  );
}
