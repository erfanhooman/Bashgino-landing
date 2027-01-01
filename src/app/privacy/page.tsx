import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { legalPageMetadata } from "@/lib/seo";

/**
 * Draft privacy notice. It describes what the product actually stores; the
 * final wording (and any legal entity or contact details) must be reviewed
 * before the landing goes public.
 */
export const metadata: Metadata = legalPageMetadata({
  title: "حریم خصوصی | باشگینو",
  description: "چه اطلاعاتی در باشگینو ذخیره می‌شود، چه کسی آن را می‌بیند و چطور نگهداری می‌شود.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-bold text-brand">حریم خصوصی</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-snug">داده‌های تمرین تو، زیر کنترل خودت</h1>
        <p className="mt-4 text-sm leading-8 text-ink-secondary">
          این صفحه توضیح می‌دهد باشگینو چه اطلاعاتی ذخیره می‌کند، چرا ذخیره می‌کند و چه کسی به آن
          دسترسی دارد. آخرین به‌روزرسانی: آبان ۱۴۰۵.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-8 text-ink-secondary">
          <section>
            <h2 className="text-base font-bold text-ink">چه اطلاعاتی ذخیره می‌شود</h2>
            <ul className="mt-3 list-disc space-y-2 pr-5">
              <li>اطلاعات حساب مربی یا باشگاه: نام، شماره موبایل و ایمیل اختیاری.</li>
              <li>اطلاعاتی که مربی برای هر شاگرد وارد می‌کند: نام، شماره تماس، هدف تمرین و سابقه.</li>
              <li>داده تمرین: برنامه‌ها، جلسه‌های ثبت‌شده، ست‌ها، وزنه‌ها و یادداشت‌ها.</li>
              <li>عکس‌های پیشرفت، فقط اگر مربی یا شاگرد آن را آپلود کند.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">چرا ذخیره می‌شود</h2>
            <p className="mt-3">
              این داده‌ها فقط برای ارائه سرویس استفاده می‌شوند: نمایش برنامه به شاگرد، ثبت جلسه‌ها،
              محاسبه پیشرفت و نگه‌داشتن سابقه برای مربی. داده‌ها برای تبلیغات فروخته یا به فضای
              کاری دیگری منتقل نمی‌شوند.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">چه کسی به داده دسترسی دارد</h2>
            <ul className="mt-3 list-disc space-y-2 pr-5">
              <li>شاگرد فقط داده‌های خودش را می‌بیند.</li>
              <li>مربی فقط شاگردهایی را می‌بیند که به او تخصیص داده شده‌اند.</li>
              <li>مدیر باشگاه اعضای همان فضای کاری را می‌بیند، نه فضای کاری دیگر را.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">نگهداری و امنیت</h2>
            <p className="mt-3">
              ارتباط با سرویس روی اتصال امن انجام می‌شود، دسترسی‌ها بر اساس نقش کنترل می‌شوند و
              عکس‌های پیشرفت با لینک موقت نمایش داده می‌شوند، نه آدرس عمومی. اگر حساب یا فضای کاری
              حذف شود، دسترسی به آن داده‌ها قطع می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">حقوق تو</h2>
            <p className="mt-3">
              می‌توانی اطلاعات حساب و شاگردها را از داخل اپلیکیشن ویرایش کنی. برای حذف داده یا هر
              پرسشی درباره حریم خصوصی، از داخل اپلیکیشن با پشتیبانی در تماس باش.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
