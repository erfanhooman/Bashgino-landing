"use client";

import React, { useMemo, useState } from "react";
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategoryId } from "@/lib/faq";

const BUSINESS_FACTS = [
  { value: "۳۰ روز", label: "دوره رایگان", hint: "تا ۳ کاربر" },
  { value: "۳ تا ۱۰۰", label: "کاربر در پلن‌ها", hint: "و پلن سفارشی" },
  { value: "۱۰ روز", label: "مهلت تمدید", hint: "دسترسی فقط‌خواندنی" },
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId>("all");
  const [openKey, setOpenKey] = useState<string | null>(FAQ_ITEMS[0].q);

  const filteredItems = useMemo(
    () =>
      activeCategory === "all"
        ? FAQ_ITEMS
        : FAQ_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const handleCategory = (category: FaqCategoryId) => {
    setActiveCategory(category);
    const next =
      category === "all" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);
    setOpenKey(next[0]?.q ?? null);
  };

  const toggle = (key: string) => {
    setOpenKey((current) => (current === key ? null : key));
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="py-12 sm:py-24 bg-surface border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:items-start">
          {/* Business context column */}
          <div>
            <span className="text-xs font-bold text-brand">سوال‌های متداول</span>
            <h2 id="faq-title" className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight">
              سوال‌هایی که قبل از انتخاب پلن می‌پرسند
            </h2>
            <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
              از ظرفیت و هزینه تا امنیت داده شاگردها؛ جواب‌های کوتاه و شفاف برای تصمیم‌گیری کسب‌وکارت.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {BUSINESS_FACTS.map((fact) => (
                <div key={fact.label} className="rounded-lg border border-line bg-surface-subtle/60 p-2.5 sm:p-3">
                  <div className="text-sm sm:text-base font-black text-ink tabular-nums">{fact.value}</div>
                  <div className="mt-1 text-[10px] sm:text-[11px] font-bold leading-4 text-secondary">
                    {fact.label}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-4 text-muted">{fact.hint}</div>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-line bg-surface-subtle/40 p-4">
              <p className="text-sm font-bold text-ink">جواب سوالت اینجا نبود؟</p>
              <p className="mt-1.5 text-xs leading-6 text-secondary">
                از داخل اپ تیکت پشتیبانی باز کن؛ تیم باشگینو در روزهای کاری پاسخ می‌دهد. برای انتخاب پلن یا
                انتقال برنامه‌های فعلی هم می‌توانی قبل از خرید راهنمایی بگیری.
              </p>
            </div>
          </div>

          {/* Accordion column */}
          <div className="min-w-0">
            <div
              className="flex items-center gap-2 overflow-x-auto overscroll-x-contain no-scrollbar pb-2"
              role="group"
              aria-label="دسته‌بندی سوال‌های متداول"
            >
              {FAQ_CATEGORIES.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleCategory(category.id)}
                    className={`shrink-0 min-h-[44px] inline-flex items-center rounded-md px-3 py-1.5 text-xs transition-colors ${
                      active
                        ? "bg-brand text-white font-bold"
                        : "bg-subtle text-secondary hover:text-ink font-semibold"
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 border-t border-line">
              {filteredItems.map((item, idx) => {
                const isOpen = openKey === item.q;
                const answerId = `faq-answer-${idx}`;
                return (
                  <div key={item.q} className="faq-item border-b border-line" data-open={isOpen}>
                    <button
                      type="button"
                      onClick={() => toggle(item.q)}
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      className="w-full py-4 flex items-start justify-between gap-4 text-start hover:text-brand transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-bold text-brand">{item.categoryLabel}</span>
                        <h3 className="mt-1 text-[13px] sm:text-[15px] font-bold leading-6 text-ink">
                          {item.q}
                        </h3>
                      </div>
                      <svg
                        className="faq-chevron mt-1 h-4 w-4 shrink-0 text-muted"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 9l6 6 6-6"></path>
                      </svg>
                    </button>
                    {isOpen && (
                      <div id={answerId} className="pb-5 pe-6 text-[13px] text-secondary leading-7">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {filteredItems.length === 0 && (
              <p className="py-8 text-center text-sm text-muted">سوالی در این دسته پیدا نشد.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
