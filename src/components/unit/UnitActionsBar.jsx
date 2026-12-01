"use client";

import { useState } from "react";
import {
  PiCheckLight,
  PiCopySimpleLight,
  PiMapPinLight,
  PiRulerLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

export default function UnitActionsBar({ item }) {
  const [copied, setCopied] = useState(false);

  const openFloorplanModal = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("ogaraity:open-floorplan"));
  };

  const scrollToMap = () => {
    if (typeof window === "undefined") return;
    const target = document.getElementById("ubicacion-complejo");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleWhatsAppDirect = () => {
    const currentUrl = typeof window !== "undefined" ? window.location.href : "";
    const text = [
      `Hola ${SITE_CONFIG.brandName}, consulto disponibilidad y tarifa directa para:`,
      `${item.title} (${item.code})`,
      `${item.primaryMetric} · ${item.secondaryMetric}`,
      currentUrl,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    if (typeof window === "undefined" || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 pt-3.5 border-t border-[#E2E0D6]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
        <button
          type="button"
          onClick={openFloorplanModal}
          className="inline-flex items-center gap-1.5 text-[#141512] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
        >
          <PiRulerLight className="w-4 h-4 text-[var(--brand-accent)]" />
          <span>Croquis interactivo</span>
        </button>

        <button
          type="button"
          onClick={scrollToMap}
          className="inline-flex items-center gap-1.5 text-[#141512] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
        >
          <PiMapPinLight className="w-4 h-4 text-[var(--brand-accent)]" />
          <span>Cómo llegar</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-xs text-[#55564E]">
        <button
          type="button"
          onClick={handleWhatsAppDirect}
          className="inline-flex items-center gap-1.5 hover:text-[#141512] transition-colors cursor-pointer"
        >
          <PiWhatsappLogoLight className="w-4 h-4 text-[var(--brand-accent)]" />
          <span>WhatsApp</span>
        </button>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 hover:text-[#141512] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <PiCheckLight className="w-4 h-4 text-[var(--brand-accent)]" />
              <span className="text-[#141512] font-medium">Copiado</span>
            </>
          ) : (
            <>
              <PiCopySimpleLight className="w-4 h-4" />
              <span>Copiar enlace</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
