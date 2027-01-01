import React from "react";

/**
 * Inline icon set — 24px grid, 1.8px stroke, round caps.
 *
 * The product uses lucide icons; the landing draws its own minimal set so the
 * marketing build has no icon dependency and every glyph shares one weight.
 */
export type IconName =
  | "grid"
  | "users"
  | "layers"
  | "apple"
  | "chart"
  | "bell"
  | "search"
  | "plus"
  | "check"
  | "arrow"
  | "file"
  | "message"
  | "copy"
  | "target"
  | "shield"
  | "menu"
  | "close"
  | "calendar"
  | "spark";

const PATHS: Record<IconName, React.ReactNode> = {
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19.5c.7-3 2.9-4.6 5.5-4.6s4.8 1.6 5.5 4.6" />
      <path d="M16 5.4a3.1 3.1 0 0 1 0 5.2" />
      <path d="M17.6 15.2c1.7.5 2.7 1.9 3.1 4.3" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.6 8.2 4.2-8.2 4.2-8.2-4.2 8.2-4.2Z" />
      <path d="m4.4 12.6 7.6 3.9 7.6-3.9" />
      <path d="m4.4 16.9 7.6 3.9 7.6-3.9" />
    </>
  ),
  apple: (
    <>
      <path d="M12 8.2c-1.6-2-4.9-2.4-6.4.4-1.7 3.2.2 8.6 2.9 11 1.2 1 2.3 1 3.5.4 1.2.6 2.3.6 3.5-.4 2.7-2.4 4.6-7.8 2.9-11-1.5-2.8-4.8-2.4-6.4-.4Z" />
      <path d="M12 8.2c.1-2 .9-3.4 2.6-4.2" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v15.5a.5.5 0 0 0 .5.5H20" />
      <path d="m7.5 15 3.5-4.4 3 2.4 4-5.6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 9.5a6 6 0 1 0-12 0c0 4-1.6 5.4-2.2 6.2-.3.4 0 .8.5.8h15.4c.5 0 .8-.4.5-.8-.6-.8-2.2-2.2-2.2-6.2Z" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15.2 15.2 4.6 4.6" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5.5v13" />
      <path d="M5.5 12h13" />
    </>
  ),
  check: <path d="m5 12.6 4.2 4.2L19 7" />,
  arrow: (
    <>
      <path d="M19 12H5" />
      <path d="m11.5 18.5-6.5-6.5 6.5-6.5" />
    </>
  ),
  file: (
    <>
      <path d="M13.5 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V8z" />
      <path d="M13.5 3.5V8H18" />
      <path d="M9 12.5h6M9 16h4" />
    </>
  ),
  message: (
    <>
      <path d="M20 12.4c0 3.9-3.6 7-8 7a9 9 0 0 1-2.6-.4L4 20.4l1.3-3.6A6.6 6.6 0 0 1 4 12.4c0-3.9 3.6-7 8-7s8 3.1 8 7Z" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 6.5V5.6A1.6 1.6 0 0 0 13.4 4H5.6A1.6 1.6 0 0 0 4 5.6v7.8A1.6 1.6 0 0 0 5.6 15h.9" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.6 19 6v6.1c0 4.1-2.9 7.2-7 8.3-4.1-1.1-7-4.2-7-8.3V6l7-2.4Z" />
      <path d="m9 12.2 2.1 2.1 4-4.2" />
    </>
  ),
  menu: (
    <>
      <path d="M4.5 7.5h15" />
      <path d="M4.5 12h15" />
      <path d="M4.5 16.5h15" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="15" rx="2.2" />
      <path d="M8 3.5v4M16 3.5v4M4 10.5h16" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4" />
      <path d="m6.6 6.6 2.4 2.4M15 15l2.4 2.4M17.4 6.6 15 9M9 15l-2.4 2.4" />
    </>
  ),
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.8,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}

export default Icon;
