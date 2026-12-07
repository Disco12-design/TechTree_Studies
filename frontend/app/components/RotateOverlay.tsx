'use client';

import { useEffect, useState } from 'react';
import { Monitor, RotateCw, Smartphone, Tablet } from 'lucide-react';

interface RotateOverlayProps {
  onBack?: () => void;
}

type DeviceNotice = 'none' | 'phone' | 'tablet-portrait';

export default function RotateOverlay({ onBack }: RotateOverlayProps) {
  const [notice, setNotice] = useState<DeviceNotice>('none');
  const [isPortrait, setIsPortrait] = useState(true);
  const [dismissedFor, setDismissedFor] = useState<DeviceNotice | null>(null);

  useEffect(() => {
    const isTouchDevice =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;

    function check() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const shortest = Math.min(w, h);
      const portrait = h > w;
      setIsPortrait(portrait);

      const isPhone = w < 640 || (isTouchDevice && shortest < 640);
      if (isPhone) {
        setNotice('phone');
        return;
      }

      // Tablets (shortest side >= 640px) held in portrait orientation
      if (isTouchDevice && portrait && w < 1100) {
        setNotice('tablet-portrait');
        return;
      }

      setNotice('none');
      // Reset tablet dismissal once they rotate to landscape
      setDismissedFor((prev) => (prev === 'tablet-portrait' ? null : prev));
    }

    check();

    const orientation = screen.orientation;
    orientation?.addEventListener('change', check);
    window.addEventListener('resize', check);

    return () => {
      orientation?.removeEventListener('change', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  if (notice === 'none') return null;

  if (dismissedFor === notice) {
    return (
      <div
        role="note"
        className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950"
      >
        <p className="font-medium">
          {notice === 'tablet-portrait'
            ? 'Tip: Rotate your tablet to landscape mode for a wider, easier-to-read simulation view.'
            : `Small phone screen detected — use a tablet or desktop for the clearest view${
                isPortrait ? ', or rotate your phone sideways' : ''
              }.`}
        </p>
      </div>
    );
  }

  const isTabletPrompt = notice === 'tablet-portrait';

  return (
    <div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center gap-6 bg-gray-900/95 text-center backdrop-blur-sm"
      style={{
        paddingTop: 'max(1.5rem, env(safe-area-inset-top, 0px))',
        paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom, 0px))',
        paddingLeft: 'max(1.5rem, env(safe-area-inset-left, 0px))',
        paddingRight: 'max(1.5rem, env(safe-area-inset-right, 0px))',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="device-screen-heading"
    >
      {isTabletPrompt ? (
        <div className="relative" aria-hidden="true">
          <Tablet size={92} strokeWidth={1.5} className="text-white drop-shadow-lg" />
          <RotateCw
            size={34}
            strokeWidth={2}
            className="absolute -right-6 -top-2 text-brand-400 animate-[spin_4s_linear_infinite] motion-reduce:animate-none"
          />
        </div>
      ) : (
        <div className="flex items-center gap-4" aria-hidden="true">
          <div className="relative">
            <Smartphone size={56} strokeWidth={1.6} className="text-gray-400" />
            {isPortrait && (
              <RotateCw
                size={24}
                strokeWidth={2.2}
                className="absolute -right-2 -top-2 text-brand-400 animate-[spin_4s_linear_infinite] motion-reduce:animate-none"
              />
            )}
          </div>
          <span className="text-xl font-semibold text-gray-500">&rarr;</span>
          <Monitor size={72} strokeWidth={1.6} className="text-white drop-shadow-lg" />
        </div>
      )}

      <div className="max-w-sm space-y-2">
        <h2 id="device-screen-heading" className="text-xl font-bold text-white sm:text-2xl">
          {isTabletPrompt ? 'Rotate your tablet' : 'Use a bigger screen'}
        </h2>
        <p className="text-sm leading-relaxed text-gray-300">
          {isTabletPrompt ? (
            <>
              Landscape mode gives network diagrams, terminal logs, and tables much more room for a
              better experience.
            </>
          ) : (
            <>
              PBQ simulations include wide network diagrams, logs, and multi-column tables designed
              for a <strong className="text-white">tablet, laptop, or desktop</strong>.
            </>
          )}
        </p>
        {isTabletPrompt ? (
          <p className="text-xs text-brand-300">
            This notice closes automatically as soon as you rotate sideways.
          </p>
        ) : (
          isPortrait && (
            <p className="text-xs text-brand-300">
              If you continue on your phone, rotating sideways helps make diagrams easier to read.
            </p>
          )
        )}
      </div>

      <div className="flex w-full max-w-xs flex-col gap-3 sm:flex-row">
        {!isTabletPrompt && onBack && (
          <button
            type="button"
            onClick={onBack}
            className="min-h-11 flex-1 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Back to PBQ list
          </button>
        )}
        <button
          type="button"
          onClick={() => setDismissedFor(notice)}
          className="min-h-11 flex-1 rounded-xl border border-gray-500 bg-gray-800 px-4 py-2.5 text-sm font-semibold text-gray-100 transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isTabletPrompt ? 'Continue in portrait' : 'Continue anyway'}
        </button>
      </div>
    </div>
  );
}
