import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { legalPageMetadata } from "@/lib/seo";

/**
 * Draft terms of use. Written against the product's actual behaviour (trial,
 * seat limits, expired subscriptions). Legal review is required before launch.
 */
export const metadata: Metadata = legalPageMetadata({
  title: "قوانین استفاده | باشگینو",
  description: "شرایط استفاده از سرویس باشگینو: حساب، اشتراک، داده‌ها و استفاده مجاز.",
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <div className="min-h-dvh">
      <Nav />
      <main className="shell max-w-3xl py-14 sm:py-20">
        <p className="text-xs font-bold text-brand">قوانین استفاده</p>
        <h1 className="mt-2 text-3xl font-extrabold leading-snug">شرایط استفاده از باشگینو</h1>
        <p className="mt-4 text-sm leading-8 text-ink-secondary">
          با ساختن حساب در باشگینو، این شرایط را می‌پذیری. آخرین به‌روزرسانی: آبان ۱۴۰۵.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-8 text-ink-secondary">
          <section>
            <h2 className="text-base font-bold text-ink">سرویس</h2>
            <p className="mt-3">
              باشگینو یک فضای کاری آنلاین برای مربیان و باشگاه‌هاست: ساخت برنامه تمرینی و تغذیه،
              مدیریت شاگردها، اختصاص برنامه و پیگیری پیشرفت. سرویس در مرورگر اجرا می‌شود و به نصب
              نیاز ندارد.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">حساب کاربری</h2>
            <p className="mt-3">
              اطلاعات حساب باید درست و به‌روز باشد و رمز عبور را فقط خودت نگه داری. مسئولیت فعالیتی
              که با حساب تو انجام می‌شود با توست. اگر فکر می‌کنی حساب تو در خطر است، رمز را عوض کن
              و با پشتیبانی تماس بگیر.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">دوره رایگان و اشتراک</h2>
            <ul className="mt-3 list-disc space-y-2 pr-5">
              <li>دوره رایگان یک بار برای هر حساب فعال می‌شود و تا ۳ کاربر دارد.</li>
              <li>سقف کاربر شامل مربی و شاگردها با هم است.</li>
              <li>پس از پایان دوره، برای ثبت و ویرایش داده باید اشتراک را تمدید کنی؛ مشاهده داده‌ها باز می‌ماند.</li>
              <li>قیمت‌ها و مدت هر پلن در صفحه صورتحساب مشخص است و ممکن است تغییر کند.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">استفاده مجاز</h2>
            <p className="mt-3">
              فقط داده ورزشکارانی را وارد کن که برای نگهداری آن‌ها مجوز داری. استفاده از سرویس برای
              فعالیت غیرقانونی، تلاش برای دسترسی به داده دیگران یا بارگذاری محتوای آسیب‌زا مجاز
              نیست و می‌تواند به تعلیق حساب منجر شود.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">مالکیت داده</h2>
            <p className="mt-3">
              داده‌هایی که وارد می‌کنی متعلق به خودت است. باشگینو آن‌ها را فقط برای ارائه سرویس
              نگهداری و پردازش می‌کند. با حذف فضای کاری، دسترسی به داده‌های آن فضا قطع می‌شود.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">در دسترس بودن سرویس</h2>
            <p className="mt-3">
              تلاش می‌کنیم سرویس پایدار باشد، اما برای نگهداری یا رفع مشکل ممکن است موقتاً قطع شود.
              برای کارهای برنامه‌ریزی‌شده، تا حد امکان از قبل اطلاع می‌دهیم.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">تغییر شرایط</h2>
            <p className="mt-3">
              اگر این شرایط تغییر کند، نسخه جدید در همین صفحه منتشر می‌شود. ادامه استفاده از سرویس
              به معنی پذیرش نسخه به‌روز است.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
