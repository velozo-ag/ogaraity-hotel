import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  PiArrowLeftLight,
  PiCheckLight,
  PiCompassLight,
  PiMapPinLight,
  PiShieldCheckLight,
} from "react-icons/pi";
import MobileStickyBar from "@/components/layout/MobileStickyBar";
import UnitGallery from "@/components/unit/UnitGallery";
import BookingInquiryForm from "@/components/unit/BookingInquiryForm";
import UnitActionsBar from "@/components/unit/UnitActionsBar";
import LocationMapLazy from "@/components/unit/LocationMapLazy";
import Reveal from "@/components/ui/Reveal";
import { APARTMENTS, SITE_CONFIG, getApartmentBySlug } from "@/data/apartments";

export function generateStaticParams() {
  return APARTMENTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getApartmentBySlug(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: item.summary,
    openGraph: {
      title: `${item.title} | ${SITE_CONFIG.brandName}`,
      description: item.summary,
      images: [{ url: item.image, alt: item.title }],
    },
  };
}

export default async function ApartmentDetailPage({ params }) {
  const { slug } = await params;
  const item = getApartmentBySlug(slug);

  if (!item) {
    notFound();
  }

  const relatedItems = APARTMENTS.filter((other) => other.slug !== item.slug).slice(0, 2);

  return (
    <>
      <main
        id="contenido-principal"
        className="flex-1 max-w-7xl w-full mx-auto px-4 pt-8 sm:pt-10 pb-16 sm:pb-24"
      >
        <div className="og-enter-1 flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E2E0D6]">
          <Link
            href="/apartamentos"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#55564E] hover:text-[#141512] hover:underline"
          >
            <PiArrowLeftLight className="w-4 h-4" />
            <span>Volver a {SITE_CONFIG.unitPlural.toLowerCase()}</span>
          </Link>

          <span className="text-xs font-mono text-[#55564E]">
            Ref. {item.code} · {item.category}
          </span>
        </div>

        <div className="mb-10 space-y-4">
          <div className="og-enter-1 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--brand-accent)]">
              <PiMapPinLight className="w-4 h-4 shrink-0" />
              <span>{item.location}</span>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55564E]">
              <PiShieldCheckLight className="w-4 h-4 text-[var(--brand-accent)]" />
              <span>{item.stayStatus}</span>
            </span>
          </div>

          <div className="og-enter-2 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl leading-[1.1] text-[#141512] text-balance">
              {item.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="text-xl md:text-2xl font-semibold text-[#141512]">
                {item.rateLabel}
              </span>
              {item.promoBadge && (
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#F5F3DC] text-[#5E5503]">
                  {item.promoBadge}
                </span>
              )}
            </div>
          </div>

          <div className="og-enter-3">
            <UnitActionsBar item={item} />
          </div>
        </div>

        <div id="unit-gallery-sentinel" aria-hidden="true" className="h-px w-full" />

        <div className="og-enter-4">
          <UnitGallery
            item={item}
            title={item.title}
            gallery={item.gallery}
            primaryImage={item.image}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-12">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-5 border-y border-[#E2E0D6] text-sm font-medium text-[#141512] tabular-nums">
              <span>{item.primaryMetric}</span>
              <span className="text-[#C7C4B8]">·</span>
              <span>{item.secondaryMetric}</span>
              <span className="text-[#C7C4B8]">·</span>
              <span>{item.tertiaryMetric}</span>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-[#141512]">
                Descripción de la unidad
              </h2>
              <p className="text-base text-[#55564E] leading-relaxed max-w-[60ch]">
                {item.summary}
              </p>
            </div>

            <div className="space-y-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#141512]">
                Especificaciones de estadía
              </h3>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {item.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#E2E0D6] bg-white p-4 space-y-1"
                  >
                    <dt className="text-xs font-medium text-[#55564E]">{spec.label}</dt>
                    <dd className="text-sm font-semibold text-[#141512]">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-5">
              <h3 className="text-2xl font-semibold tracking-tight text-[#141512]">
                Equipamiento y servicios incluidos
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-8">
                {item.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-start gap-2.5 text-sm text-[#141512]">
                    <PiCheckLight className="w-4 h-4 shrink-0 mt-1 text-[var(--brand-accent)]" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {item.nearbyHighlights?.length > 0 && (
              <div className="space-y-5 pt-6 border-t border-[#E2E0D6]">
                <div className="space-y-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-[#141512]">
                    Entorno y accesos desde Puerto Boca
                  </h3>
                  <p className="text-xs text-[#55564E]">
                    Referencia ribereña directa en {SITE_CONFIG.locationLabel}.
                  </p>
                </div>
                <ul className="space-y-3">
                  {item.nearbyHighlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#141512]">
                      <PiCompassLight className="w-4 h-4 shrink-0 mt-1 text-[var(--brand-accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="pt-6 border-t border-[#E2E0D6] text-xs text-[#55564E] flex flex-wrap items-center justify-between gap-3">
              <span>
                Horarios: <strong className="text-[#141512]">{SITE_CONFIG.checkInHours}</strong>
              </span>
              <span className="font-mono">{SITE_CONFIG.emailDisplay}</span>
            </div>
          </div>

          <BookingInquiryForm item={item} />
        </div>

        <section
          id="ubicacion-complejo"
          className="mt-20 pt-14 border-t border-[#E2E0D6] scroll-mt-24 space-y-5"
        >
          <div className="space-y-1">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#141512]">
              Cómo llegar a Apart Ogaraity Hotel
            </h2>
            <p className="text-sm text-[#55564E]">
              {SITE_CONFIG.addressDisplay} · Calculá la ruta vehicular real desde tu ubicación o desde los principales accesos a Goya.
            </p>
          </div>
          <LocationMapLazy compact />
        </section>

        {relatedItems.length > 0 && (
          <Reveal className="mt-16 sm:mt-24 pt-12 sm:pt-14 border-t border-[#E2E0D6]">
            <section>
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-8 sm:mb-10">
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#141512]">
                  Otras unidades en {SITE_CONFIG.brandName}
                </h2>
                <Link
                  href="/apartamentos"
                  className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-accent)] hover:underline whitespace-nowrap"
                >
                  Ver todas ({APARTMENTS.length})
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
                {relatedItems.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}`}
                    className="group og-card-lift p-3 -m-3 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center"
                  >
                    <div className="sm:col-span-5 relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F1EFE8]">
                      <Image
                        src={rel.image}
                        alt={rel.title}
                        fill
                        quality={75}
                        className="object-cover transition-transform duration-500 ease-editorial group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 240px"
                      />
                    </div>
                    <div className="sm:col-span-7 space-y-1.5">
                      <span className="text-xs font-mono font-semibold text-[var(--brand-accent)]">
                        {rel.code} · {rel.profileTag}
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-[#141512] group-hover:text-[var(--brand-accent)] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#55564E]">
                        {rel.primaryMetric} · {rel.secondaryMetric}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </Reveal>
        )}
      </main>

      <MobileStickyBar
        sentinelId="unit-gallery-sentinel"
        subtitle={`${item.code} · ${item.profileTag}`}
        whatsappMessage={`Hola ${SITE_CONFIG.brandName}, consulto disponibilidad y tarifa directa para: ${item.title} (${item.code}).`}
      />
    </>
  );
}
