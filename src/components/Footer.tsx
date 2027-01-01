"use client";

import React from "react";
import Logo from "@/components/Logo";
import { toFaDigits } from "@/lib/format";
import { appUrl } from "@/lib/links";

const PHONE_LTR = "02156076451";
const PHONE_DISPLAY = "021-56076451";

interface FooterProps {
  onOpenLegal?: (mode: "privacy" | "terms") => void;
}

const PRODUCT_LINKS = [
  { href: "#features", label: "امکانات" },
  { href: "#download", label: "اپلیکیشن اندروید" },
  { href: "#pricing", label: "قیمت" },
  { href: "#faq", label: "سوال‌های متداول" },
];

export default function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8">
        {/* Brand Col */}
        <div className="col-span-2 md:col-span-2 space-y-4 max-w-sm">
          <Logo href="#" />
          <p className="text-xs sm:text-sm leading-relaxed text-secondary">
            فضای کاری مربیان و باشگاه‌ها برای ساخت برنامه تمرینی، راهنمای اجرای هر حرکت، پیگیری شاگرد و دیدن پیشرفت او.
          </p>
          <a
            href={`tel:+98${PHONE_LTR.replace(/^0/, "")}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-extrabold text-ink hover:text-brand transition-colors"
            dir="ltr"
          >
            <span className="grid h-7 w-7 place-items-center rounded-md bg-brand-subtle text-brand" aria-hidden="true">
              ☎
            </span>
            <span className="ltr-isolate">{toFaDigits(PHONE_DISPLAY)}</span>
          </a>
        </div>

        {/* Product Links */}
        <nav aria-label="محصول">
          <h3 className="text-xs font-bold text-ink uppercase tracking-wider">محصول</h3>
          <ul className="mt-3 space-y-2">
            {PRODUCT_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-[44px] items-center text-xs sm:text-sm text-secondary hover:text-brand transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Account & Legal Links */}
        <nav aria-label="حساب و قوانین">
          <h3 className="text-xs font-bold text-ink uppercase tracking-wider">حساب و قوانین</h3>
          <ul className="mt-3 space-y-2 text-xs sm:text-sm text-secondary">
            {onOpenLegal ? (
              <>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal("privacy")}
                    className="inline-flex min-h-[44px] items-center hover:text-brand transition-colors text-start"
                  >
                    حریم خصوصی
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal("terms")}
                    className="inline-flex min-h-[44px] items-center hover:text-brand transition-colors text-start"
                  >
                    قوانین استفاده
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <a href="/privacy" className="hover:text-brand transition-colors">
                    حریم خصوصی
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-brand transition-colors">
                    قوانین استفاده
                  </a>
                </li>
              </>
            )}
            <li>
              <a
                href={appUrl("/login") ?? undefined}
                className="inline-flex min-h-[44px] items-center hover:text-brand transition-colors text-start"
              >
                ورود به حساب
              </a>
            </li>
            <li>
              <a
                href={appUrl("/register") ?? undefined}
                className="inline-flex min-h-[44px] items-center hover:text-brand transition-colors text-start"
              >
                ساخت حساب
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted text-center sm:text-start">
          <span>باشگینو — همه حقوق محفوظ است.</span>
          <span>ساخته‌شده برای مربیان ایران</span>
        </div>
      </div>
    </footer>
  );
}
