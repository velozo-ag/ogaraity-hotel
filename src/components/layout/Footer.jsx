import Image from "next/image";
import Link from "next/link";
import {
  PiClockLight,
  PiEnvelopeSimpleLight,
  PiMapPinLight,
  PiPhoneLight,
  PiStarFill,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hola ${SITE_CONFIG.brandName}, quisiera recibir información y tarifa directa para alojarme en Goya.`
  );
  const reviewsLabel =
    SITE_CONFIG.googleReviewsCount === "1"
      ? "1 reseña"
      : `${SITE_CONFIG.googleReviewsCount} reseñas`;

  return (
    <footer className="border-t border-[#E2E0D6] bg-white pt-14 pb-24 md:pb-14 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E2E0D6]">
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 shrink-0">
              <Image
                src={SITE_CONFIG.logoUrl}
                alt={SITE_CONFIG.brandName}
                fill
                className="object-contain"
                sizes="44px"
              />
            </div>
            <span className="font-semibold tracking-tight text-base text-[#141512]">
              {SITE_CONFIG.brandName}
            </span>
          </div>
          <p className="text-sm text-[#55564E] max-w-sm leading-relaxed">
            {SITE_CONFIG.brandTagline}. Atención directa por sus dueños en {SITE_CONFIG.locationLabel}.
          </p>
          <div className="pt-1 inline-flex flex-wrap items-center gap-2 text-xs font-mono px-3.5 py-1.5 rounded-full bg-[#F9F8F4] border border-[#E2E0D6] max-w-full">
            <PiStarFill className="w-3.5 h-3.5 text-[#B0A008] shrink-0" />
            <span className="text-[#141512]">
              {SITE_CONFIG.googleRating} en Google Maps ({reviewsLabel})
            </span>
          </div>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <p className="font-mono text-xs uppercase tracking-wider text-[#55564E]">
            Alojamiento y Estadía
          </p>
          <ul className="space-y-2">
            <li>
              <Link href="/apartamentos" className="text-[#141512] hover:underline">
                Apartamentos equipados
              </Link>
            </li>
            <li>
              <Link href="/#predio" className="text-[#141512] hover:underline">
                El predio, piscina y desayuno
              </Link>
            </li>
            <li>
              <Link href="/#ubicacion" className="text-[#141512] hover:underline">
                Ubicación y cómo llegar
              </Link>
            </li>
            <li>
              <Link
                href="/reservas"
                className="text-[var(--brand-accent)] font-medium hover:underline"
              >
                Tarifa directa y preguntas frecuentes
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <p className="font-mono text-xs uppercase tracking-wider text-[#55564E]">
            Ubicación y Contacto Directo
          </p>
          <div className="space-y-2 text-[#55564E]">
            <p className="flex items-center gap-2">
              <PiMapPinLight className="w-4 h-4 shrink-0 text-[#141512]" />
              <span>{SITE_CONFIG.addressDisplay}</span>
            </p>
            <p className="flex items-center gap-2 font-mono">
              <PiPhoneLight className="w-4 h-4 shrink-0 text-[#141512]" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </p>
            <p className="flex items-center gap-2 text-xs font-mono">
              <PiEnvelopeSimpleLight className="w-4 h-4 shrink-0 text-[#141512]" />
              <span>{SITE_CONFIG.emailDisplay}</span>
            </p>
            <p className="flex items-center gap-2 text-xs">
              <PiClockLight className="w-4 h-4 shrink-0 text-[#141512]" />
              <span>{SITE_CONFIG.checkInHours}</span>
            </p>
          </div>
          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-xs font-semibold transition-all duration-200"
            >
              <PiWhatsappLogoLight className="w-4 h-4" />
              <span>{SITE_CONFIG.primaryCtaLabel}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#55564E]">
        <span>
          {SITE_CONFIG.brandName}. Canal oficial de reservas directas · Políticas de estadía en{" "}
          <Link href="/reservas#faq" className="underline hover:text-[#141512]">
            preguntas frecuentes
          </Link>
          .
        </span>
        <span className="font-mono">{SITE_CONFIG.locationLabel}, Argentina</span>
      </div>
    </footer>
  );
}
