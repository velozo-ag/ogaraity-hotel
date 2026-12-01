import Link from "next/link";
import {
  PiArrowUpRight,
  PiClockLight,
  PiCoffeeLight,
  PiMapPinLight,
  PiStarFill,
} from "react-icons/pi";
import DirectBookingFunnel from "@/components/booking/DirectBookingFunnel";
import Reveal from "@/components/ui/Reveal";
import { FAQS, SITE_CONFIG, STAY_STAGES } from "@/data/apartments";

export const metadata = {
  title: "Reservas y Tarifa Directa Oficial",
  description:
    "Reservá directo en Apart Ogaraity Hotel en Goya, Corrientes. Departamentos frente al río Paraná con desayuno artesanal, piscina y atención por sus dueños.",
};

export default function ReservationsPage() {
  const reviewsLabel =
    SITE_CONFIG.googleReviewsCount === "1"
      ? "1 reseña"
      : `${SITE_CONFIG.googleReviewsCount} reseñas`;

  return (
    <main id="contenido-principal" className="flex-1">
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-14 lg:py-20 border-b border-[#E2E0D6]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="og-enter-1 flex items-center gap-2 text-xs font-medium text-[#55564E]">
              <Link href="/" className="hover:text-[#141512] hover:underline">
                Inicio
              </Link>
              <span>/</span>
              <span className="text-[#141512]">Tarifa directa</span>
            </div>

            <h1 className="og-enter-2 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08] text-balance text-[#141512]">
              Reservá tu estadía frente al Paraná con atención directa de sus dueños.
            </h1>

            <p className="og-enter-3 text-base text-[#55564E] leading-relaxed max-w-[52ch]">
              Consultá disponibilidad real y tarifa directa oficial para escapadas en pareja, familias, viajes corporativos o grupos de pesca en Goya. Todas las unidades incluyen desayuno artesanal y acceso libre a la piscina panorámica.
            </p>

            <div className="og-enter-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E0D6] text-xs">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#141512]">
                  <PiCoffeeLight className="w-4 h-4 text-[var(--brand-accent)]" />
                  Desayuno incluido
                </span>
                <p className="text-[#55564E]">
                  Café, jugo natural y panificados servidos cada mañana en tu apart o salón.
                </p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#141512]">
                  <PiClockLight className="w-4 h-4 text-[var(--brand-accent)]" />
                  Horarios claros
                </span>
                <p className="text-[#55564E]">{SITE_CONFIG.checkInHours}</p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#141512]">
                  <PiMapPinLight className="w-4 h-4 text-[var(--brand-accent)]" />
                  Ubicación ribereña
                </span>
                <p className="text-[#55564E]">{SITE_CONFIG.addressDisplay}</p>
              </div>
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#141512]">
                  <PiStarFill className="w-3.5 h-3.5 text-[#B0A008]" />
                  Calificación verificada
                </span>
                <p className="font-mono text-[#55564E]">
                  {SITE_CONFIG.googleRating} en Google Maps ({reviewsLabel})
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 og-enter-5">
            <DirectBookingFunnel />
          </div>
        </div>
      </section>

      <section className="bg-[#F1EFE8] border-b border-[#E2E0D6] py-14 sm:py-20 lg:py-24 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <Reveal className="space-y-3 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight text-balance text-[#141512]">
              Descanso moderno sobre el río Paraná a minutos de todo en Goya
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#DCD9CD] divide-y md:divide-y-0 md:divide-x divide-[#DCD9CD]">
            {STAY_STAGES.map((stage, idx) => (
              <Reveal
                key={stage.phase}
                delay={idx * 70}
                className="py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
                  {stage.phase}
                </span>
                <h3 className="text-xl font-semibold text-[#141512] leading-snug">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#55564E] leading-relaxed">{stage.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faq"
        className="max-w-7xl mx-auto px-4 py-14 sm:py-20 lg:py-24 space-y-10 scroll-mt-24"
      >
        <Reveal className="space-y-2 max-w-2xl">
          <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-[#141512]">
            Preguntas frecuentes de huéspedes
          </h2>
          <p className="text-sm md:text-base text-[#55564E] leading-relaxed">
            Información práctica sobre servicios incluidos, ubicación en Puerto Boca y confirmación directa.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 border-t border-[#E2E0D6] pt-10">
          {FAQS.map((faq, idx) => (
            <Reveal key={faq.question} delay={idx * 50} className="space-y-2">
              <h3 className="text-lg font-semibold text-[#141512]">{faq.question}</h3>
              <p className="text-sm text-[#55564E] leading-relaxed">{faq.answer}</p>
            </Reveal>
          ))}
        </div>

        <div className="pt-4">
          <Link
            href="/apartamentos"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)] hover:underline"
          >
            <span>Explorar todos los apartamentos</span>
            <PiArrowUpRight className="w-4 h-4 og-arrow-glide" />
          </Link>
        </div>
      </section>
    </main>
  );
}
