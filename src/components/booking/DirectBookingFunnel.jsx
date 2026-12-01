"use client";

import { useMemo, useState } from "react";
import {
  PiArrowLeftLight,
  PiArrowRightLight,
  PiCalendarBlankLight,
  PiLockSimpleLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

const UNIT_PREFERENCES = [
  "Apartamento Balcón al Río",
  "Suite Equipada c/ Cocina",
  "Apart Familiar (3 a 4 pax)",
  "Múltiples unidades / Grupo",
];

const TRIP_MOTIVES = [
  "Descanso frente al río",
  "Pesca / Reserva del Isoró",
  "Viaje laboral / Corporativo",
  "Evento en Goya / Fin de semana",
];

const CONTACT_CHANNELS = ["WhatsApp", "Llamada telefónica", "Correo electrónico"];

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

export default function DirectBookingFunnel() {
  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2 huéspedes");
  const [unitPref, setUnitPref] = useState(UNIT_PREFERENCES[0]);
  const [guestName, setGuestName] = useState("");
  const [tripMotive, setTripMotive] = useState(TRIP_MOTIVES[0]);
  const [preferredChannel, setPreferredChannel] = useState(CONTACT_CHANNELS[0]);
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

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

  const handleNext = (e) => {
    e.preventDefault();
    if (!checkIn) {
      setErrorMsg("Seleccioná al menos una fecha tentativa de ingreso para consultar disponibilidad.");
      return;
    }
    setErrorMsg("");
    setStep(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg("Ingresá tu nombre y apellido para enviarte la tarifa directa.");
      return;
    }
    setErrorMsg("");

    const message = [
      `Hola ${SITE_CONFIG.brandName}, solicito cotización de tarifa directa oficial desde el sitio web.`,
      `---`,
      `Check-in: ${checkIn}`,
      checkOut ? `Check-out: ${checkOut}` : null,
      nights > 0 ? `Cantidad de noches: ${nights}` : null,
      `Huéspedes: ${guests}`,
      `Preferencia: ${unitPref}`,
      `Motivo del viaje: ${tripMotive}`,
      `Nombre: ${guestName}`,
      `Canal preferido: ${preferredChannel}`,
      notes ? `Comentarios: ${notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="rounded-2xl border border-[#E2E0D6] bg-white shadow-[0_12px_36px_rgba(20,21,18,0.06)] p-6 sm:p-7 md:p-9 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E2E0D6] pb-4">
        <div className="space-y-1 min-w-0">
          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--brand-accent)]">
            Tarifa directa oficial · Desayuno incluido
          </span>
          <h2 className="text-xl sm:text-2xl font-semibold text-[#141512]">
            {step === 1 ? "Fechas y apartamento deseado" : "Cómo preferís confirmar tu reserva"}
          </h2>
        </div>
        <span className="font-mono text-xs text-[#55564E] shrink-0">Paso {step} de 2</span>
      </div>

      {step === 1 ? (
        <form key="step-1" onSubmit={handleNext} className="og-swap-in space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5 min-w-0">
              <label htmlFor="funnel-checkin" className="block text-xs font-medium text-[#55564E]">
                Check-in
              </label>
              <div className="relative">
                <PiCalendarBlankLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55564E] pointer-events-none" />
                <input
                  id="funnel-checkin"
                  type="date"
                  min={todayIso}
                  value={checkIn}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="w-full min-w-0 appearance-none h-11 pl-10 pr-3 rounded-xl border border-[#E2E0D6] bg-transparent text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
            </div>

            <div className="space-y-1.5 min-w-0">
              <label htmlFor="funnel-checkout" className="block text-xs font-medium text-[#55564E]">
                Check-out
              </label>
              <div className="relative">
                <PiCalendarBlankLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55564E] pointer-events-none" />
                <input
                  id="funnel-checkout"
                  type="date"
                  min={checkIn || todayIso}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full min-w-0 appearance-none h-11 pl-10 pr-3 rounded-xl border border-[#E2E0D6] bg-transparent text-xs font-mono text-[#141512] focus:outline-none focus:border-[var(--brand-accent)]"
                />
              </div>
            </div>
          </div>

          <div
            className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between text-xs font-mono transition-colors duration-200 ${
              nights > 0
                ? "bg-[#F5F3DC] border-[#E7E3BC]"
                : "bg-[#F9F8F4] border-[#E2E0D6]"
            }`}
          >
            <span className="text-[#55564E]">
              {nights > 0 ? "Duración seleccionada" : "Tarifa directa oficial"}
            </span>
            <span className="font-semibold text-[#141512] tabular-nums">
              {nights > 0 ? `${nights} ${nights === 1 ? "noche" : "noches"}` : "Desayuno incluido"}
            </span>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="funnel-guests" className="block text-xs font-medium text-[#55564E]">
              Cantidad de huéspedes
            </label>
            <select
              id="funnel-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
            >
              <option value="1 huésped">1 huésped</option>
              <option value="2 huéspedes">2 huéspedes</option>
              <option value="3 huéspedes">3 huéspedes</option>
              <option value="4 huéspedes">4 huéspedes</option>
              <option value="5 o más huéspedes (grupo)">5 o más huéspedes (grupo)</option>
            </select>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#55564E]">
              Categoría de apartamento
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {UNIT_PREFERENCES.map((pref) => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => setUnitPref(pref)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all duration-200 active:scale-[0.98] cursor-pointer text-left ${
                    unitPref === pref
                      ? "bg-[#121310] text-white border-[#121310]"
                      : "bg-[#F9F8F4] text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && <p className="text-xs font-medium text-[var(--brand-accent)]">{errorMsg}</p>}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
          >
            <span>Continuar con la consulta</span>
            <PiArrowRightLight className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <form key="step-2" onSubmit={handleSubmit} className="og-swap-in space-y-5">
          <div className="p-3.5 rounded-xl bg-[#F9F8F4] border border-[#E2E0D6] flex items-center justify-between gap-3 text-xs">
            <span className="text-[#141512] font-medium truncate">
              {checkIn}
              {checkOut ? ` a ${checkOut}` : ""} · {guests} · {unitPref}
            </span>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1 text-[var(--brand-accent)] font-semibold hover:underline shrink-0 cursor-pointer"
            >
              <PiArrowLeftLight className="w-3.5 h-3.5" />
              <span>Editar</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="funnel-name" className="block text-xs font-medium text-[#55564E]">
              Nombre y apellido
            </label>
            <input
              id="funnel-name"
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Ej: Carolina Fernández"
              className="w-full h-11 px-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm text-[#141512] placeholder:text-[#55564E]/60 focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#55564E]">Motivo del viaje</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TRIP_MOTIVES.map((motive) => (
                <button
                  key={motive}
                  type="button"
                  onClick={() => setTripMotive(motive)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all duration-200 active:scale-[0.98] cursor-pointer text-left ${
                    tripMotive === motive
                      ? "bg-[#121310] text-white border-[#121310]"
                      : "bg-[#F9F8F4] text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
                  }`}
                >
                  {motive}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs font-medium text-[#55564E]">
              Canal de respuesta preferido
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CONTACT_CHANNELS.map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setPreferredChannel(channel)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all duration-200 active:scale-[0.98] cursor-pointer ${
                    preferredChannel === channel
                      ? "bg-[#121310] text-white border-[#121310]"
                      : "bg-[#F9F8F4] text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="funnel-notes" className="block text-xs font-medium text-[#55564E]">
              Notas adicionales (opcional)
            </label>
            <input
              id="funnel-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: Llegada después de las 18 hs, consulta por cena en el salón..."
              className="w-full h-11 px-3.5 rounded-xl border border-[#E2E0D6] bg-transparent text-sm text-[#141512] placeholder:text-[#55564E]/60 focus:outline-none focus:border-[var(--brand-accent)]"
            />
          </div>

          {errorMsg && <p className="text-xs font-medium text-[var(--brand-accent)]">{errorMsg}</p>}

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
          >
            <PiWhatsappLogoLight className="w-5 h-5" />
            <span>Consultar tarifa directa por WhatsApp</span>
          </button>
        </form>
      )}

      <p className="flex items-start gap-2 text-[11px] text-[#55564E] leading-relaxed pt-2 border-t border-[#E2E0D6]">
        <PiLockSimpleLight className="w-4 h-4 shrink-0 mt-0.5 text-[#141512]" />
        <span>
          Trato directo con Apart Ogaraity Hotel al 03777 74-4653. Confirmamos disponibilidad real y tarifas vigentes sin intermediarios.
        </span>
      </p>
    </div>
  );
}
