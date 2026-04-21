import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { VCLogo } from "../components/VCLogo";
import { useSiteContent } from "../hooks/useBackend";
import { COLORS } from "../lib/colorConstants";

export function LoginPage() {
  const { login, loginStatus, loginError } = useInternetIdentity();
  const { data: siteContent } = useSiteContent();

  const isLoading = loginStatus === "logging-in";
  const hasError = loginStatus === "loginError";

  const headline = siteContent?.heroHeadline
    ? siteContent.heroHeadline
    : "VICTORIUM CAPITAL";
  const subtext = siteContent?.heroSubtext
    ? siteContent.heroSubtext
    : "Institutional-grade portfolio intelligence for private real estate capital.";

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: COLORS.bgDark }}
    >
      {/* Radial gold glow — top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(196,168,74,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Subtle gold grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(196,168,74,0.025) 0px, rgba(196,168,74,0.025) 1px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, rgba(196,168,74,0.025) 0px, rgba(196,168,74,0.025) 1px, transparent 1px, transparent 60px)",
        }}
      />

      {/* Centered hero layout */}
      <div className="relative z-10 w-full max-w-lg flex flex-col items-center px-6 py-16 text-center gap-0">
        {/* Logo mark with gold glow */}
        <div
          className="mb-10"
          style={{ filter: "drop-shadow(0 0 28px rgba(196,168,74,0.3))" }}
        >
          <VCLogo size={88} />
        </div>

        {/* Hero headline — enormous uppercase typography */}
        <h1
          className="font-display font-black text-foreground leading-none tracking-[0.18em] uppercase"
          style={{ fontSize: "clamp(2.25rem, 6vw, 4rem)" }}
        >
          {headline}
        </h1>

        {/* Gold decorative line */}
        <div
          className="my-6 rounded-full"
          style={{
            width: "72px",
            height: "2px",
            background: `linear-gradient(to right, transparent, ${COLORS.gold}, transparent)`,
          }}
          aria-hidden="true"
        />

        {/* Subtext */}
        <p
          className="font-body text-sm leading-relaxed max-w-sm"
          style={{ color: "oklch(0.55 0 0)" }}
        >
          {subtext}
        </p>

        {/* Error state */}
        {hasError && loginError && (
          <div
            className="mt-6 w-full rounded-lg px-4 py-3 text-sm font-body text-destructive"
            style={{
              background: "oklch(0.58 0.22 22 / 0.08)",
              border: "1px solid oklch(0.58 0.22 22 / 0.25)",
            }}
          >
            {loginError.message === "User is already authenticated"
              ? "Already authenticated — please refresh the page."
              : "Sign-in failed. Please try again."}
          </div>
        )}

        {/* Login CTA */}
        <button
          type="button"
          onClick={() => login()}
          disabled={isLoading}
          className="btn-gold mt-10 w-full flex items-center justify-center gap-3 py-4 text-base tracking-[0.14em]"
          style={{ borderRadius: "0.5rem" }}
          data-ocid="login-btn"
          aria-label="Sign in with Internet Identity"
        >
          {isLoading ? (
            <>
              <svg
                className="animate-spin w-4 h-4 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                aria-label="Authenticating"
              >
                <title>Authenticating</title>
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Authenticating…
            </>
          ) : (
            "Sign In with Internet Identity"
          )}
        </button>

        {/* Bottom label */}
        <p
          className="mt-10 text-[11px] font-display uppercase tracking-[0.2em]"
          style={{ color: "oklch(0.35 0 0)" }}
        >
          Powered by{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors-fast hover:text-gold"
            style={{ color: "oklch(0.35 0 0)" }}
          >
            caffeine.ai
          </a>{" "}
          · © {new Date().getFullYear()} Victorium Capital
        </p>
      </div>
    </div>
  );
}
