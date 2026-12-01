"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  PiArrowUpRight,
  PiCalendarBlankLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(baseDate, days) {
  const copy = new Date(baseDate.getTime());
  copy.setDate(copy.getDate() + days);
  return copy;
}

function getNextFridayOffset(dayOfWeek) {
  const diff = (5 - dayOfWeek + 7) % 7;
  return diff === 0 ? 7 : diff;
}

function calcNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function HeroBookingCard() {
  const { searchLabels } = SITE_CONFIG.hero;
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [activePreset, setActivePreset] = useState("");
  const [unitType, setUnitType] = useState("Todas");
  const [capacity, setCapacity] = useState("1 a 2 Huéspedes");

  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  const filterHref = useMemo(() => {
    const params = new URLSearchParams();
    if (unitType && unitType !== "Todas") params.set("categoria", unitType);
    if (capacity && capacity !== "Todas") params.set("capacidad", capacity);
    const qs = params.toString();
    return qs ? `/apartamentos?${qs}` : "/apartamentos";
  }, [unitType, capacity]);

  const applyPreset = (presetId) => {
    const now = new Date();
    const friOffset = getNextFridayOffset(now.getDay());
    let start;
    let end;

    if (presetId === "this-weekend") {
      start = addDays(now, friOffset);
      end = addDays(start, 2);
    } else if (presetId === "next-weekend") {
      start = addDays(now, friOffset + 7);
      end = addDays(start, 2);
    } else {
      start = addDays(now, 1);
      end = addDays(start, 2);
    }

    setCheckIn(toIsoDate(start));
    setCheckOut(toIsoDate(end));
    setActivePreset(presetId);
  };

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    setActivePreset("");
    if (val && checkOut && checkOut <= val) {
      const nextDay = addDays(new Date(`${val}T00:00:00`), 1);
      setCheckOut(toIsoDate(nextDay));
    }
  };

  const handleDirectQuote = (e) => {
    e.preventDefault();
    const lines = [
      `Hola ${SITE_CONFIG.brandName}, consulto disponibilidad y tarifa directa oficial desde su sitio web.`,
      `---`,
      checkIn ? `Check-in: ${checkIn}` : "Fechas: a definir",
      checkOut ? `Check-out: ${checkOut}` : null,
      nights > 0 ? `Estadía: ${nights} ${nights === 1 ? "noche" : "noches"}` : null,
      `Unidad de interés: ${unitType === "Todas" ? "Cualquier departamento disponible" : unitType}`,
      `Huéspedes: ${capacity}`,
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleDirectQuote}
      className="bg-white/[0.98] text-[#141512] border border-[#E2E0D6] lg:border-white/70 p-4 sm:p-6 md:p-7 rounded-2xl shadow-[0_18px_48px_rgba(18,19,16,0.14)] lg:shadow-[0_24px_60px_rgba(18,19,16,0.34)] space-y-3 sm:space-y-4"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#E2E0D6] pb-3">
        <div>
          <span className="text-[11px] sm:text-xs font-semibold text-[var(--brand-accent)] block">
            Reserva directa oficial
          </span>
          <span className="text-sm sm:text-base font-semibold text-[#141512]">
            Consultá disponibilidad hoy
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-[#F5F3DC] text-[#5E5503] text-[11px] sm:text-xs font-semibold whitespace-nowrap">
          Tarifa Web
        </span>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {[
          { id: "this-weekend", label: "Este finde" },
          { id: "next-weekend", label: "Próximo finde" },
          { id: "two-nights", label: "Escapada 2 noches" },
        ].map((preset) => (
          <button
            key={preset.id}
            type="button"
            onClick={() => applyPreset(preset.id)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activePreset === preset.id
                ? "bg-[#121310] text-white border-[#121310]"
                : "bg-[#F9F8F4] text-[#55564E] border-[#E2E0D6] hover:border-[#121310] hover:text-[#141512]"
            }`}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="min-w-0">
          <label htmlFor="hero-checkin" className="block text-[11px] sm:text-xs font-medium text-[#55564E] mb-1">
            Check-in
          </label>
          <div className="relative">
            <PiCalendarBlankLight className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-[#55564E] pointer-events-none" />
            <input
              id="hero-checkin"
              type="date"
              min={todayIso}
              value={checkIn}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="w-full min-w-0 appearance-none h-10 sm:h-11 pl-8 sm:pl-9 pr-2 sm:pr-2.5 rounded-xl border border-[#E2E0D6] bg-white text-[11px] sm:text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>
        </div>

        <div className="min-w-0">
          <label htmlFor="hero-checkout" className="block text-[11px] sm:text-xs font-medium text-[#55564E] mb-1">
            Check-out
          </label>
          <div className="relative">
            <PiCalendarBlankLight className="w-3.5 h-3.5 sm:w-4 sm:h-4 absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 text-[#55564E] pointer-events-none" />
            <input
              id="hero-checkout"
              type="date"
              min={checkIn || todayIso}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setActivePreset("");
              }}
              className="w-full min-w-0 appearance-none h-10 sm:h-11 pl-8 sm:pl-9 pr-2 sm:pr-2.5 rounded-xl border border-[#E2E0D6] bg-white text-[11px] sm:text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>
        </div>
      </div>

      <div
        className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl border flex items-center justify-between gap-2 text-[11px] sm:text-xs transition-colors duration-200 ${
          nights > 0
            ? "bg-[#F5F3DC] border-[#E5E0B4]"
            : "bg-[#F9F8F4] border-[#E2E0D6]"
        }`}
      >
        <span className="text-[#55564E] truncate">
          {nights > 0 ? "Estadía elegida" : "Tarifa directa"}
        </span>
        <span className="font-mono font-semibold text-[#141512] tabular-nums whitespace-nowrap">
          {nights > 0
            ? `${nights} ${nights === 1 ? "noche" : "noches"} · Desayuno incl.`
            : "Desayuno incluido"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="min-w-0">
          <label htmlFor="hero-unit" className="block text-[11px] sm:text-xs font-medium text-[#55564E] mb-1">
            {searchLabels.field1Label}
          </label>
          <select
            id="hero-unit"
            value={unitType}
            onChange={(e) => setUnitType(e.target.value)}
            className="w-full h-10 sm:h-11 px-2.5 sm:px-3 rounded-xl border border-[#E2E0D6] bg-white text-xs sm:text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
          >
            {searchLabels.field1Options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-0">
          <label htmlFor="hero-guests" className="block text-[11px] sm:text-xs font-medium text-[#55564E] mb-1">
            {searchLabels.field3Label}
          </label>
          <select
            id="hero-guests"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full h-10 sm:h-11 px-2.5 sm:px-3 rounded-xl border border-[#E2E0D6] bg-white text-xs sm:text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
          >
            {searchLabels.field3Options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="submit"
        className="w-full h-11 sm:h-12 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
      >
        <PiWhatsappLogoLight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>{searchLabels.submitLabel}</span>
      </button>

      <div className="flex items-center justify-between pt-0.5 text-[11px] sm:text-xs text-[#55564E]">
        <span>Respuesta directa de sus dueños</span>
        <Link
          href={filterHref}
          className="inline-flex items-center gap-1 font-semibold text-[#141512] hover:text-[var(--brand-accent)] transition-colors"
        >
          <span>Ver unidades</span>
          <PiArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </form>
  );
}
