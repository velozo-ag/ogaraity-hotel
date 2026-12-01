"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { PiMapPinLight, PiSpinnerGapLight } from "react-icons/pi";
import { SITE_CONFIG } from "@/data/apartments";

function MapShellFallback({ compact = false }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2E0D6] bg-white shadow-[0_10px_30px_rgba(20,21,18,0.06)]">
      <div className="px-4 py-3 sm:px-5 border-b border-[#E2E0D6] flex items-center justify-between gap-3 bg-[#F9F8F4] min-h-[54px]">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141512]">
          <PiMapPinLight className="w-4 h-4 text-[var(--brand-accent)] shrink-0" />
          <span>{SITE_CONFIG.addressDisplay}</span>
        </span>
        <span className="text-[11px] font-mono text-[#55564E]">Ruta vehicular real</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E0D6]">
        <div
          className={`lg:col-span-7 relative w-full bg-[#F1EFE8] flex flex-col items-center justify-center gap-2.5 ${
            compact ? "h-[260px] sm:h-[400px]" : "h-[280px] sm:h-[420px] lg:h-[540px]"
          }`}
        >
          <PiSpinnerGapLight className="w-6 h-6 text-[var(--brand-accent)] animate-spin" />
          <p className="text-xs font-medium text-[#55564E]">Preparando mapa de rutas...</p>
        </div>

        <div
          className={`lg:col-span-5 p-5 sm:p-6 bg-[#F9F8F4] ${
            compact ? "min-h-[380px] sm:min-h-[400px]" : "min-h-[400px] lg:min-h-[540px]"
          }`}
        />
      </div>
    </div>
  );
}

const LocationMap3D = dynamic(() => import("@/components/unit/LocationMap3D"), {
  ssr: false,
  loading: () => <MapShellFallback />,
});

export default function LocationMapLazy({ compact = false }) {
  const hostRef = useRef(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={hostRef}>
      {shouldMount ? <LocationMap3D compact={compact} /> : <MapShellFallback compact={compact} />}
    </div>
  );
}
