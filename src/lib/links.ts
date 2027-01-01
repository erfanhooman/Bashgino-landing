/**
 * Links into the real application.
 *
 * The landing and the app are two deployments, often on two hosts
 * (`https://example.com` → this project, `https://app.example.com` → `frontend/`).
 * Every CTA must therefore be built from `NEXT_PUBLIC_APP_URL` — never a
 * relative `/login`, which would point at a route this project does not serve,
 * and never a hardcoded domain.
 *
 * `NEXT_PUBLIC_*` values are inlined by Next at build time, so they are baked
 * into the exported files: changing the app host means rebuilding (the Compose
 * service passes it as a build arg for exactly that reason).
 */
const clean = (value: string | undefined): string | null => {
  const trimmed = (value ?? "").trim().replace(/\/+$/, "");
  return trimmed.length > 0 ? trimmed : null;
};

/** Origin of the Bashgino app (login, register, workspace). */
export const APP_URL = clean(process.env.NEXT_PUBLIC_APP_URL);

/** Public origin of this landing page, used for canonical URLs and metadata. */
export const MARKETING_URL = clean(process.env.NEXT_PUBLIC_MARKETING_URL);

/**
 * Absolute URL into the app, or null when the app host is not configured.
 * Callers must render a configuration hint instead of a dead button on null.
 */
export function appUrl(path = "/"): string | null {
  if (!APP_URL) return null;
  return `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Send the visitor to the real application. The landing owns no account form:
 * login and registration happen on the app host, where the session cookie and
 * the OTP flow actually live. Returns false when no app host is configured, so
 * callers can surface a configuration hint instead of a dead button.
 */
export function goToApp(path = "/"): boolean {
  const target = appUrl(path);
  if (!target || typeof window === "undefined") return false;
  window.location.assign(target);
  return true;
}
