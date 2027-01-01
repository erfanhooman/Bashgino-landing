import React from "react";
import Image from "next/image";

/**
 * Android download section.
 *
 * The anchor is same-origin (`/download/android`): nginx answers that path with
 * a 302 to the newest GitHub release asset (`bashgino-android.apk`), so every
 * new tag on the app repo becomes the download without touching this page —
 * and a visitor never lands on a GitHub page or sees a repository URL.
 */
const ANDROID_DOWNLOAD_HREF = "/download/android";

const FACTS = [
  "فایل نصب مستقیم (APK)",
  "همیشه آخرین نسخهٔ منتشرشده",
  "بدون نیاز به نمایشگاه نصب",
];

export default function DownloadAndroid() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="py-12 sm:py-24 bg-app border-t border-line"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-line bg-surface shadow-xs p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <span className="text-xs font-bold text-brand">اپلیکیشن اندروید</span>

            <h2
              id="download-title"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink tracking-tight leading-tight"
            >
              باشگینو را روی گوشی همراهت داشته باش
            </h2>

            <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-2xl">
              تمرین شاگرد، برنامه‌ای که برایش نوشته‌ای و پیشرفتش را همان‌جا در گوشی ببین؛
              نسخهٔ اندروید باشگینو همان فضای کاری‌ات است، در جیبت.
            </p>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-secondary">
              {FACTS.map((fact) => (
                <li key={fact} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                  {fact}
                </li>
              ))}
            </ul>

            <div className="pt-1">
              <a
                href={ANDROID_DOWNLOAD_HREF}
                className="btn-primary gap-2 w-full sm:w-auto text-sm sm:text-base font-bold px-6 py-3 shadow-sm"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                دانلود نسخه اندروید
              </a>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div
              className="relative flex h-48 w-48 sm:h-56 sm:w-56 items-center justify-center rounded-[2.5rem] bg-brand-subtle border border-line"
              aria-hidden="true"
            >
              <Image
                src="/icons/icon-512.png"
                alt=""
                width={144}
                height={144}
                className="h-32 w-32 sm:h-36 sm:w-36 rounded-[1.75rem] shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
