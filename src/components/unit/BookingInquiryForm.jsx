"use client";

import { useMemo, useState } from "react";
import {
  PiBriefcaseLight,
  PiCalendarBlankLight,
  PiLockSimpleLight,
  PiSunHorizonLight,
  PiUserLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function calcNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function BookingInquiryForm({ item }) {
  const { bookingFormConfig } = SITE_CONFIG;
  const [stayType, setStayType] = useState("Escapada / Turismo");
  const [guestName, setGuestName] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestsOption, setGuestsOption] = useState(
    item.maxGuests >= 3 ? bookingFormConfig.selectOptions[2] : bookingFormConfig.selectOptions[1]
  );
  const [notes, setNotes] = useState("");

  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const nights = useMemo(() => calcNights(checkIn, checkOut), [checkIn, checkOut]);

  const handleCheckInChange = (val) => {
    setCheckIn(val);
    if (val && checkOut && checkOut <= val) {
      const next = new Date(`${val}T00:00:00`);
      next.setDate(next.getDate() + 1);
      setCheckOut(toIsoDate(next));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hola ${SITE_CONFIG.brandName}, les escribo desde su sitio web para consultar tarifa directa.`,
      `Unidad de interés: *${item.title}* (Ref: ${item.code})`,
      `Motivo de estadía: ${stayType}`,
      `---`,
      guestName ? `Nombre: ${guestName}` : null,
      checkIn ? `${bookingFormConfig.date1Label}: ${checkIn}` : null,
      checkOut ? `${bookingFormConfig.date2Label}: ${checkOut}` : null,
      nights > 0 ? `Duración estimada: ${nights} ${nights === 1 ? "noche" : "noches"}` : null,
      `${bookingFormConfig.selectLabel}: ${guestsOption}`,
      notes ? `Comentario: ${notes}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <aside className="lg:col-span-5 lg:sticky lg:top-28">
      <form
        onSubmit={handleSubmit}
        className="p-6 sm:p-7 md:p-8 rounded-2xl border border-[#E2E0D6] bg-white shadow-[0_10px_30px_rgba(20,21,18,0.06)] space-y-5"
      >
        <div className="pb-4 border-b border-[#E2E0D6] space-y-1">
          <span className="text-xs font-semibold text-[var(--brand-accent)]">
            Canal oficial de atención directa
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-[#141512]">
            {bookingFormConfig.panelTitle}
          </h2>
          <p className="text-xs text-[#55564E]">{bookingFormConfig.panelSubtitle}</p>
        </div>

        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-[#55564E]">Tipo de estadía</span>
          <div
            className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2"
            role="group"
            aria-label="Tipo de estadía"
          >
            <button
              type="button"
              onClick={() => setStayType("Escapada / Turismo")}
              className={`py-2.5 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                stayType === "Escapada / Turismo"
                  ? "bg-[#121310] text-white border-[#121310]"
                  : "bg-[#F9F8F4] text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
              }`}
            >
              <PiSunHorizonLight className="w-4 h-4 shrink-0" />
              <span>Escapada / Río</span>
            </button>
            <button
              type="button"
              onClick={() => setStayType("Corporativo / Pesca / Grupo")}
              className={`py-2.5 px-3 rounded-xl text-xs font-semibold border inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                stayType === "Corporativo / Pesca / Grupo"
                  ? "bg-[#121310] text-white border-[#121310]"
                  : "bg-[#F9F8F4] text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
              }`}
            >
              <PiBriefcaseLight className="w-4 h-4 shrink-0" />
              <span>Corporativo / Pesca</span>
            </button>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="booking-name" className="block text-xs font-medium text-[#55564E]">
            Nombre y apellido
          </label>
          <div className="relative">
            <PiUserLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55564E]" />
            <input
              id="booking-name"
              type="text"
              required
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Ej: Martín González"
              className="w-full min-w-0 h-11 pl-10 pr-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm text-[#141512] placeholder:text-[#55564E]/60 focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5 min-w-0">
            <label htmlFor="booking-checkin" className="block text-xs font-medium text-slate-500">
              {bookingFormConfig.date1Label}
            </label>
            <div className="relative">
              <PiCalendarBlankLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              <input
                id="booking-checkin"
                type="date"
                min={todayIso}
                value={checkIn}
                onChange={(e) => handleCheckInChange(e.target.value)}
                className="w-full min-w-0 appearance-none h-11 pl-10 pr-3 rounded-xl border border-[#E2E0D6] bg-transparent text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
              />
            </div>
          </div>

          <div className="space-y-1.5 min-w-0">
            <label htmlFor="booking-checkout" className="block text-xs font-medium text-[#55564E]">
              {bookingFormConfig.date2Label}
            </label>
            <div className="relative">
              <PiCalendarBlankLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55564E] pointer-events-none" />
              <input
                id="booking-checkout"
                type="date"
                min={checkIn || todayIso}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-w-0 appearance-none h-11 pl-10 pr-3 rounded-xl border border-[#E2E0D6] bg-transparent text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
              />
            </div>
          </div>
        </div>

        {nights > 0 && (
          <div className="px-3.5 py-2.5 rounded-xl bg-[#F5F3DC] border border-[#E7E3BC] flex items-center justify-between text-xs font-mono">
            <span className="text-slate-600">Estadía seleccionada</span>
            <span className="font-semibold text-[#0B1120] tabular-nums">
              {nights} {nights === 1 ? "noche" : "noches"} · Desayuno incluido
            </span>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="booking-guests" className="block text-xs font-medium text-[#55564E]">
            {bookingFormConfig.selectLabel}
          </label>
          <select
            id="booking-guests"
            value={guestsOption}
            onChange={(e) => setGuestsOption(e.target.value)}
            className="w-full h-11 px-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
          >
            {bookingFormConfig.selectOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="booking-notes" className="block text-xs font-medium text-[#55564E]">
            Comentarios o consultas (opcional)
          </label>
          <textarea
            id="booking-notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Ej: Llegamos a la tarde, consultamos por cena en el salón o salidas al Isoró..."
            className="w-full p-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm text-[#141512] placeholder:text-[#55564E]/60 focus:outline-none focus:border-[var(--brand-accent)] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 px-6 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2.5 transition-all duration-200 cursor-pointer"
        >
          <PiWhatsappLogoLight className="w-5 h-5" />
          <span>{bookingFormConfig.submitLabel}</span>
        </button>

        <p className="flex items-start gap-2 text-[11px] text-[#55564E] leading-relaxed">
          <PiLockSimpleLight className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#141512]" />
          <span>
            Abre WhatsApp con la referencia {item.code}. Trato directo con los dueños de Apart Ogaraity Hotel en Goya.
          </span>
        </p>
      </form>
    </aside>
  );
}
