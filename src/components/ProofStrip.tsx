import React from "react";

const PROOFS = [
  {
    title: "۷۰۱ حرکت ورزشی",
    body: "بانک حرکات با تصویر و راهنمای درست اجرا؛ حرکتی که انتخاب می‌کنی همان‌جایی است که شاگرد می‌بیند.",
  },
  {
    title: "پیگیری شاگردت",
    body: "هر لحظه می‌دانی هر شاگرد کجای برنامه است، چه جلسه‌ای را انجام داده و چه چیزی مانده است.",
  },
  {
    title: "پیشرفت شاگردت را ببین",
    body: "جلسه‌های ثبت‌شده، ست‌ها، وزن‌ها و رکوردها در یک نگاه؛ بدون گشتن در پیام‌ها و فایل‌های پراکنده.",
  },
];

export default function ProofStrip() {
  return (
    <section aria-label="ویژگی‌های کلیدی" className="py-12 sm:py-16 bg-surface border-y border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">ویژگی‌ها و قابلیت‌های محوری باشگینو</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROOFS.map((proof) => (
            <div key={proof.title} className="p-5 sm:p-6 rounded-xl border border-line bg-surface-subtle/50 space-y-2.5">
              <div className="w-10 h-10 rounded-lg bg-brand-subtle text-brand flex items-center justify-center font-black text-sm" aria-hidden="true">
                ✓
              </div>
              <h3 className="text-base font-bold text-ink">{proof.title}</h3>
              <p className="text-xs sm:text-sm text-secondary leading-relaxed">{proof.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center py-6">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink leading-tight">
            وقتت را برای شاگرد بگذار،{" "}
            <span className="text-brand font-bold">نه برای هماهنگی.</span>
          </p>
          <p className="mt-3 text-sm text-secondary max-w-xl mx-auto">
            برنامه، راهنمای اجرا و پیشرفت شاگردت در یک فضای کاری جمع شده‌اند.
          </p>
        </div>
      </div>
    </section>
  );
}
