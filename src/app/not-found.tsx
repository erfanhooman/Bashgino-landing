import Link from "next/link";
import Logo from "@/components/Logo";
import { appUrl } from "@/lib/links";

export default function NotFound() {
  const login = appUrl("/login");

  return (
    <main className="shell flex min-h-dvh max-w-xl flex-col items-center justify-center py-16 text-center">
      <Logo />
      <p className="mt-10 text-xs font-bold text-brand">۴۰۴</p>
      <h1 className="mt-2 text-2xl font-extrabold leading-snug">این صفحه پیدا نشد</h1>
      <p className="mt-3 text-sm leading-7 text-ink-secondary">
        آدرسی که باز کردی وجود ندارد یا جابه‌جا شده است.
      </p>
      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <Link href="/" className="btn btn-primary">
          بازگشت به صفحه اصلی
        </Link>
        {login ? (
          <a href={login} className="btn btn-secondary">
            ورود به اپلیکیشن
          </a>
        ) : null}
      </div>
    </main>
  );
}
