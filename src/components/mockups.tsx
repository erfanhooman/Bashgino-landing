import React from "react";
import Icon, { type IconName } from "@/components/Icon";

/**
 * Product visuals.
 *
 * These are hand-built UI mockups, not screenshots: they use the same tokens,
 * radii and densities as the app, so the marketing page shows the real product
 * language while staying crisp at any DPI and honest about its sample data.
 * Swapping a mockup for a captured screenshot is a one-component change.
 */

const NAV: { key: string; label: string; icon: IconName }[] = [
  { key: "dashboard", label: "پیشخوان", icon: "grid" },
  { key: "clients", label: "شاگرد‌ها", icon: "users" },
  { key: "plans", label: "برنامه‌های تمرینی", icon: "layers" },
  { key: "nutrition", label: "تغذیه", icon: "apple" },
  { key: "progress", label: "پیشرفت", icon: "chart" },
];

function Avatar({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`grid h-6 w-6 flex-none place-items-center rounded-full bg-surface-subtle text-[10.5px] font-bold text-ink-secondary ${className}`}
      aria-hidden="true"
    >
      {name.trim().charAt(0)}
    </span>
  );
}

function Frame({
  active,
  children,
  compact = false,
  sidebar = true,
}: {
  active: string;
  children: React.ReactNode;
  compact?: boolean;
  sidebar?: boolean;
}) {
  return (
    <div className="app-frame">
      <div className="app-chrome hidden sm:flex">
        <span className="app-dot" />
        <span className="app-dot" />
        <span className="app-dot" />
        <span className="app-url">app.bashgino.ir</span>
      </div>
      <div className="flex">
        <aside className={`app-side p-2.5 ${sidebar ? "hidden sm:block" : "hidden"}`} aria-hidden="true">
          <div className="flex items-center gap-2 px-1 pb-3">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-primary text-on-primary">
              <Icon name="chart" className="h-3 w-3" strokeWidth={2.2} />
            </span>
            <span className="text-[12.5px] font-extrabold">باشگینو</span>
          </div>

          <div className="space-y-1">
            {NAV.map((item) => (
              <div key={item.key} className="app-nav-row" data-active={item.key === active}>
                <Icon name={item.icon} className="h-3.5 w-3.5" />
                <span className="truncate">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <div className="flex items-center gap-2 px-1">
              <Avatar name="آرش" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11.5px] font-bold">آرش رضایی</p>
                <p className="truncate text-[10.5px] text-ink-muted">باشگاه پویا</p>
              </div>
            </div>
          </div>
        </aside>

        <div className={`min-w-0 flex-1 ${compact ? "p-2.5 sm:p-3" : "p-3 sm:p-4"}`}>{children}</div>
      </div>
    </div>
  );
}

function ScreenHead({
  title,
  meta,
  action,
}: {
  title: string;
  meta: string;
  action?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="min-w-0">
        <p className="truncate text-[13.5px] font-extrabold text-ink">{title}</p>
        <p className="mt-0.5 truncate text-[11px] text-ink-muted">{meta}</p>
      </div>
      {action ? (
        <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-[11px] font-bold text-on-primary">
          <Icon name="plus" className="h-2.5 w-2.5" strokeWidth={2.4} />
          {action}
        </span>
      ) : null}
    </div>
  );
}

/* ── Dashboard ─────────────────────────────────────────────────────────── */

const STATS = [
  { label: "جلسه‌های این هفته", value: "24", icon: "check" as IconName, hint: "۴ جلسه امروز" },
  { label: "برنامه‌های فعال", value: "6", icon: "layers" as IconName, hint: "۲ پیش‌نویس" },
  { label: "شاگردهای فعال", value: "12", icon: "users" as IconName, hint: "۳ نفر تازه" },
  { label: "دعوت در انتظار", value: "3", icon: "bell" as IconName, hint: "۲ امروز" },
];

const ACTIVE_PLANS = [
  { name: "قدرت و حجم", people: 8, percent: 72, day: "روز چهارم" },
  { name: "چربی‌سوزی تابستان", people: 3, percent: 45, day: "روز دوم" },
  { name: "آماده‌سازی مسابقه", people: 2, percent: 88, day: "روز ششم" },
];

const RECENT = [
  { name: "سارا محمدی", time: "امروز، ۱۸:۴۰", status: "ثبت شد", tone: "active" },
  { name: "مهدی رضایی", time: "امروز، ۱۷:۱۰", status: "ثبت شد", tone: "active" },
  { name: "نگار احمدی", time: "دیروز، ۲۰:۰۵", status: "در انتظار", tone: "pending" },
];

export function DashboardMock() {
  return (
    <Frame active="dashboard">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[15px] font-extrabold">سلام آرش</p>
          <p className="mt-0.5 text-[11px] text-ink-muted">هفته ۱۶ تا ۲۲ آبان ۱۴۰۵</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="chip !py-1 !text-[10px]">این هفته</span>
          <span className="hidden items-center gap-1 rounded-md bg-primary px-2 py-1 text-[10.5px] font-bold text-on-primary sm:inline-flex">
            <Icon name="plus" className="h-3 w-3" strokeWidth={2.4} />
            برنامه جدید
          </span>
          <span className="grid h-6 w-6 place-items-center rounded-md border border-line text-ink-muted">
            <Icon name="bell" className="h-3 w-3" />
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="mock-card p-2.5">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10.5px] leading-tight text-ink-muted">{stat.label}</span>
              <span className="grid h-5 w-5 place-items-center rounded-md bg-primary-subtle text-brand">
                <Icon name={stat.icon} className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-1.5 text-[22px] font-extrabold leading-none tabular-nums">{stat.value}</p>
            <p className="mt-1 text-[10px] text-ink-muted">{stat.hint}</p>
          </div>
        ))}
      </div>

      <div className="mt-2.5 grid gap-2 lg:grid-cols-[1.35fr_1fr]">
        <div className="mock-card p-3">
          <div className="flex items-center justify-between">
            <p className="text-[11.5px] font-bold">برنامه‌های فعال</p>
            <span className="text-[10.5px] text-brand">همه</span>
          </div>
          <div className="mt-2 space-y-2.5">
            {ACTIVE_PLANS.map((plan) => (
              <div key={plan.name}>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-[11.5px] font-semibold">{plan.name}</span>
                  <span className="shrink-0 text-[10px] text-ink-muted">
                    {plan.people} شاگرد · {plan.day}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="bar flex-1">
                    <span style={{ width: `${plan.percent}%` }} />
                  </div>
                  <span className="w-7 text-left text-[10px] tabular-nums text-ink-muted">
                    {plan.percent}٪
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mock-card p-3">
          <p className="text-[11.5px] font-bold">آخرین جلسه‌ها</p>
          <div className="mt-2 space-y-2">
            {RECENT.map((row) => (
              <div key={row.name} className="flex items-center gap-2">
                <Avatar name={row.name} />
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[11.5px] font-semibold">{row.name}</p>
                  <p className="truncate text-[10px] text-ink-muted">{row.time}</p>
                </div>
                <span className={`status-pill ${row.tone === "pending" ? "status-pending" : "status-active"}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 rounded-md bg-primary-subtle px-2 py-1.5 text-[10px] text-brand">
            <Icon name="message" className="h-3 w-3" />
            <span className="truncate">۲ یادداشت تازه از شاگردها</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ── Plan builder ──────────────────────────────────────────────────────── */

const DAYS = [
  { label: "شنبه", active: true },
  { label: "یکشنبه", active: false },
  { label: "دوشنبه", active: false },
  { label: "سه‌شنبه", active: false },
  { label: "چهارشنبه", active: false },
  { label: "پنجشنبه", active: false },
  { label: "جمعه", active: false },
];

const EXERCISES = [
  { name: "اسکوات با هالتر", muscle: "پا", scheme: "۴ ست × ۸ تکرار", rest: "۹۰ ثانیه" },
  { name: "پرس سینه هالتر", muscle: "سینه", scheme: "۴ ست × ۱۰ تکرار", rest: "۹۰ ثانیه" },
  { name: "ددلیفت رومانیایی", muscle: "پشت پا", scheme: "۳ ست × ۱۲ تکرار", rest: "۶۰ ثانیه" },
  { name: "لت پول‌داون", muscle: "پشت", scheme: "۳ ست × ۱۲ تکرار", rest: "۶۰ ثانیه" },
];

export function BuilderMock() {
  return (
    <Frame active="plans" sidebar={false}>
      <ScreenHead
        title="برنامه قدرت و حجم"
        meta="۴ روز در هفته · شنبه تا جمعه"
        action="ذخیره"
      />

      <div className="tab-row mt-2.5 flex gap-0.5 overflow-hidden">
        {DAYS.map((day) => (
          <span key={day.label} className="tab" data-active={day.active}>
            {day.label}
          </span>
        ))}
      </div>

      <div className="mt-2.5 space-y-1.5">
        {EXERCISES.map((exercise) => (
          <div
            key={exercise.name}
            className="flex items-center gap-2 rounded-[10px] border border-line bg-surface px-2.5 py-2"
          >
            <span className="grid h-7 w-7 flex-none place-items-center rounded-md bg-surface-subtle text-ink-muted">
              <Icon name="layers" className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[12.5px] font-semibold">{exercise.name}</p>
              <p className="mt-0.5 truncate text-[11px] text-ink-muted">
                {exercise.scheme} · استراحت {exercise.rest}
              </p>
            </div>
            <span className="status-pill status-muted">{exercise.muscle}</span>
          </div>
        ))}

        <div className="flex items-center justify-center gap-1 rounded-[10px] border border-dashed border-line-strong px-2 py-2.5 text-[11px] font-semibold text-ink-muted">
          <Icon name="plus" className="h-3.5 w-3.5" />
          افزودن حرکت به این روز
        </div>
      </div>

    </Frame>
  );
}

/* ── Athlete roster ────────────────────────────────────────────────────── */

const ROSTER = [
  { name: "سارا محمدی", phone: "۰۹۱۲ ۴۸۷ ۲۱۹۰", status: "فعال", tone: "active", coach: "آرش رضایی" },
  { name: "مهدی رضایی", phone: "۰۹۳۵ ۱۱۶ ۸۴۴۲", status: "فعال", tone: "active", coach: "آرش رضایی" },
  { name: "نگار احمدی", phone: "۰۹۱۹ ۳۳۰ ۵۷۱۸", status: "فعال", tone: "active", coach: "بدون مربی" },
  { name: "امیر توکلی", phone: "۰۹۰۲ ۷۷۴ ۱۵۳۶", status: "در انتظار", tone: "pending", coach: "آرش رضایی" },
];

export function RosterMock() {
  return (
    <Frame active="clients" sidebar={false}>
      <ScreenHead title="شاگرد‌ها" meta="۱۲ فعال · ۳ دعوت در انتظار" action="دعوت شاگرد" />

      <div className="mt-2.5 flex items-center gap-1.5">
        <div className="flex flex-1 items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1.5 text-ink-muted">
          <Icon name="search" className="h-3 w-3" />
          <span className="text-[10.5px]">جستجوی نام یا شماره تماس</span>
        </div>
        <span className="grid h-6 w-6 place-items-center rounded-md border border-line text-ink-muted">
          <Icon name="bell" className="h-3 w-3" />
        </span>
      </div>

      <div className="mt-2 space-y-1.5">
        {ROSTER.map((row) => (
          <div
            key={row.name}
            className={`flex items-center gap-2 rounded-[10px] border px-2.5 py-2 ${
              row.tone === "pending"
                ? "border-warning-border bg-warning-subtle"
                : "border-line bg-surface"
            }`}
          >
            <Avatar name={row.name} />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[11.5px] font-semibold">{row.name}</p>
              <p className="mt-0.5 truncate text-[10px] text-ink-muted" dir="ltr">
                {row.phone}
              </p>
            </div>
            <span
              className={`status-pill hidden sm:inline-flex ${
                row.coach === "بدون مربی" ? "status-pending" : "status-muted"
              }`}
            >
              {row.coach}
            </span>
            <span className={`status-pill ${row.tone === "pending" ? "status-pending" : "status-active"}`}>
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between rounded-md bg-surface-subtle px-2.5 py-1.5 text-[10px] text-ink-muted">
        <span>نمایش ۴ از ۱۲ شاگرد</span>
        <span className="text-brand">مشاهده همه</span>
      </div>
    </Frame>
  );
}

/* ── Progress ──────────────────────────────────────────────────────────── */

const WEEKS = [
  { label: "هفته ۱", value: 38 },
  { label: "هفته ۲", value: 52 },
  { label: "هفته ۳", value: 46 },
  { label: "هفته ۴", value: 64 },
  { label: "هفته ۵", value: 58 },
  { label: "هفته ۶", value: 76 },
];

export function ProgressMock() {
  return (
    <Frame active="progress" sidebar={false}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Avatar name="سارا" className="h-7 w-7 text-[11.5px]" />
          <div className="leading-tight">
            <p className="text-[12.5px] font-extrabold">سارا محمدی</p>
            <p className="mt-0.5 text-[10px] text-ink-muted">برنامه قدرت و حجم · هفته ششم</p>
          </div>
        </div>
        <span className="chip !py-1 !text-[10.5px]">۶ هفته</span>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-2">
        {[
          { label: "جلسه‌ها", value: "۱۸" },
          { label: "حجم تمرین", value: "۴۲٬۳۵۰" },
          { label: "رکورد شخصی", value: "۴" },
        ].map((metric) => (
          <div key={metric.label} className="mock-card p-2">
            <p className="text-[10px] text-ink-muted">{metric.label}</p>
            <p className="mt-1 text-[15px] font-extrabold leading-none tabular-nums">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="mock-card mt-2.5 p-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[11.5px] font-bold">حجم تمرین هفتگی</p>
          <span className="text-[10px] text-ink-muted">کیلوگرم</span>
        </div>
        <div className="mt-3 flex h-[74px] items-end gap-2 border-b border-line pb-0">
          {WEEKS.map((week) => (
            <div key={week.label} className="flex flex-1 flex-col items-center justify-end gap-1">
              <span className="text-[9px] tabular-nums text-ink-muted">{week.value}</span>
              <span
                className="w-full rounded-t-[3px] bg-primary"
                style={{ height: `${week.value}%` }}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex gap-2">
          {WEEKS.map((week) => (
            <span key={week.label} className="flex-1 text-center text-[9px] text-ink-muted">
              {week.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-start gap-1.5 rounded-md border border-line bg-surface-subtle px-2 py-1.5">
        <Icon name="message" className="mt-0.5 h-3 w-3 flex-none text-brand" />
        <p className="text-[10px] leading-relaxed text-ink-secondary">
          <span className="font-bold text-ink">یادداشت شاگرد: </span>
          پای راست کمی درد داشت، اسکوات را سبک‌تر زدم.
        </p>
      </div>
    </Frame>
  );
}
