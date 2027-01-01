"use client";

import React, { useEffect } from "react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode?: "privacy" | "terms";
}

export default function LegalModal({
  isOpen,
  onClose,
  mode = "privacy",
}: LegalModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isPrivacy = mode === "privacy";

  return (
    <div
      id="legal-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-lg border border-line-strong bg-surface p-6 shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line pb-4">
          <h2 id="legal-modal-title" className="text-base sm:text-lg font-bold text-ink">
            {isPrivacy ? "حریم خصوصی در باشگینو" : "قوانین استفاده از باشگینو"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 min-h-[44px] min-w-[44px] rounded-md border border-line bg-subtle text-secondary hover:text-ink flex items-center justify-center text-sm font-bold transition-colors shrink-0"
            aria-label="بستن پنجره"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="mt-4 space-y-3 text-xs sm:text-sm text-secondary leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                در باشگینو دسترسی هر شاگرد صرفاً به اطلاعات و سابقه تمرین خودش محدود است و مربی تنها شاگردهای تخصیص‌یافته را مشاهده می‌کند.
              </p>
              <p>
                تصاویر پیشرفت تمرینی با لینک موقت و امن نمایش داده می‌شوند و هیچ آدرس عمومی برای داده‌های پرونده شاگردها وجود ندارد.
              </p>
              <p>
                تمامی داده‌ها و نسخه‌های پشتیبان در مراکز داده ابری امن نگهداری شده و پروتکل‌های رمزنگاری در انتقال اطلاعات اعمال می‌شود.
              </p>
            </>
          ) : (
            <>
              <p>
                دوره رایگان یک‌ماهه تا سقف ۳ کاربر برای هر حساب کاربری یک بار فعال می‌شود و نیازی به ثبت کارت بانکی ندارد.
              </p>
              <p>
                در صورت پایان دوره اشتراک، داده‌ها و گزارش‌های ثبت‌شده حفظ شده و در حالت فقط‌خواندنی باقی می‌مانند و پس از تمدید اشتراک، امکان ثبت و ویرایش مجدداً فعال می‌گردد.
              </p>
              <p>
                مسئولیت تنظیم محتوا و رژیم‌های تخصصی بر عهده مربی و کارشناس مربوطه است و باشگینو صرفاً بستر نرم‌افزاری مدیریت و پیگیری را ارائه می‌دهد.
              </p>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary text-xs sm:text-sm font-bold px-5"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}
