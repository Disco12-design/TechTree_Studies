'use client';

import { useEffect, useState } from 'react';
import { RotateCw, Smartphone } from 'lucide-react';


export default function RotateOverlay() {
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    // Only prompt on touch-capable devices with narrow portrait viewports.
    // Large tablets in portrait (>= 900px wide) are fine, so skip the prompt.
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (!isTouchDevice) return;

    function check() {
      const isPortrait = window.innerHeight > window.innerWidth;
      const isNarrow = window.innerWidth < 900; // phones + small tablets
      setShowOverlay(isPortrait && isNarrow);
    }

    check();

    // Screen Orientation API (most mobile browsers)
    const orientation = screen.orientation;
    if (orientation) {
      orientation.addEventListener('change', check);
    }

    // Fallback: resize fires on virtual keyboard and rotation
    window.addEventListener('resize', check);

    return () => {
      if (orientation) {
        orientation.removeEventListener('change', check);
      }
      window.removeEventListener('resize', check);
    };
  }, []);

  if (!showOverlay) return null;

  return (
    <div
      className="fixed inset-0 z-9999 flex flex-col items-center justify-center gap-6 bg-gray-900/95 px-6 text-center backdrop-blur-sm"
      role="alert"
      aria-live="assertive"
    >
      {/* Phone icon with a slowly spinning rotate arrow */}
      <div className="relative" aria-hidden="true">
        <Smartphone size={96} strokeWidth={1.5} className="text-white drop-shadow-lg" />
        <RotateCw
          size={36}
          strokeWidth={2}
          className="absolute -right-6 -top-2 text-brand-400 animate-[spin_4s_linear_infinite] motion-reduce:animate-none"
        />
      </div>

      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl">Rotate your device</h2>
        <p className="mt-2 max-w-xs text-sm text-gray-300 sm:text-base">
          This simulation works best in landscape mode. Please rotate your phone sideways.
        </p>
      </div>

    </div>
  );
}