"use client";

import { useEffect, useState } from "react";
import { PiWhatsappLogoLight } from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

export default function MobileStickyBar({
  sentinelId = "hero-end-sentinel",
  subtitle = "Tarifa directa · Desayuno incluido",
  whatsappMessage = "",
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId);
    if (!sentinel) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinelId]);

  const href = buildWhatsAppUrl(
    whatsappMessage ||
      `Hola ${SITE_CONFIG.brandName}, consulto disponibilidad y tarifa directa frente al Paraná.`
  );

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 bg-[#121310]/[0.98] border-t border-white/10 px-4 py-3 transition-transform duration-300 ease-editorial ${
        visible ? "translate-y-0" : "translate-y-full pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">{SITE_CONFIG.brandName}</p>
          <p className="text-[11px] text-[#D5D3C8] truncate">{subtitle}</p>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--brand-accent)] active:scale-[0.98] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-transform"
        >
          <PiWhatsappLogoLight className="w-4 h-4 shrink-0" />
          <span>{SITE_CONFIG.primaryCtaLabel}</span>
        </a>
      </div>
    </div>
  );
}
