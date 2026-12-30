
import { useState } from 'react';
import qrCode from '../assets/og-bar-guide-qr.png';

export default function SharePage() {
  const websiteUrl = "https://o-gdrink-guide.vercel.app/";
  const [showToast, setShowToast] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl);
      setShowToast(true);

      setTimeout(() => {
        setShowToast(false);
      }, 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col items-center justify-center px-4 py-2">

      {/* Page Heading */}
      <div className="mb-8 text-center">
        <div className="mb-4 text-4xl">
          🌿
        </div>

        <h2 className="font-serif text-3xl font-bold text-[var(--text-primary)]">
          Share OG Bar Guide
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
          Share the knowledge! Scan the QR code below
          with your phone to visit OG Bar Guide.
        </p>
      </div>

      {/* QR Code Card */}
      <div className="w-full max-w-sm rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-lg sm:p-8">

        {/* QR Code Image */}
        <div className="flex items-center justify-center rounded-xl bg-white p-4">
          <img
            src={qrCode}
            alt="QR code to visit OG Bar Guide"
            className="h-auto w-full max-w-[280px] object-contain"
          />
        </div>

        {/* Instructions */}
        <div className="mt-6 text-center">
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            Scan to Visit Our Website
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
            Open your phone camera, point it at the QR code,
            and tap the link that appears.
          </p>
        </div>

        {/* Website URL */}
        <div className="mt-5 rounded-lg border border-[var(--border-color)] bg-[var(--bg-secondary)] p-3">
          <p className="break-all text-center text-xs text-[var(--text-muted)]">
            {websiteUrl}
          </p>
        </div>

        {/* Copy Link Button */}
        <button
          type="button"
          onClick={handleCopyLink}
          className="mt-4 w-full rounded-xl bg-[var(--accent-color)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-color)]"
        >
          Copy Website Link
        </button>
      </div>

      {/* Footer Message */}
      <p className="mt-8 text-center text-xs font-medium tracking-wide text-[var(--text-muted)]">
        OG Bar Guide · Service Made Simple
      </p>

      {/* Copy Success Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`
          fixed bottom-6 left-1/2 z-50
          -translate-x-1/2
          transition-all duration-300 ease-out
          ${
            showToast
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-8 opacity-0'
          }
        `}
      >
        <div className="flex items-center gap-2 rounded-full border border-[var(--gold-color)]/40 bg-[var(--bg-card)] px-5 py-3 shadow-xl">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm text-[var(--accent-color)]">
            ✓
          </span>

          <span className="whitespace-nowrap text-sm font-semibold text-[var(--text-primary)]">
            Copied to clipboard!
          </span>
        </div>
      </div>

    </div>
  );
}
