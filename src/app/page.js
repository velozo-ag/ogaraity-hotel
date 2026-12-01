import Image from "next/image";
import Link from "next/link";
import {
  PiArrowUpRight,
  PiCarLight,
  PiCaretDownLight,
  PiClockLight,
  PiCoffeeLight,
  PiCompassLight,
  PiStarFill,
  PiSwimmingPoolLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import MobileStickyBar from "@/components/layout/MobileStickyBar";
import HeroMedia from "@/components/home/HeroMedia";
import HeroBookingCard from "@/components/home/HeroBookingCard";
import HomeShowcase from "@/components/home/HomeShowcase";
import LocationMapLazy from "@/components/unit/LocationMapLazy";
import Reveal from "@/components/ui/Reveal";
import { FAQS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

const STRIP_ICONS = {
  coffee: PiCoffeeLight,
  pool: PiSwimmingPoolLight,
  clock: PiClockLight,
  car: PiCarLight,
};

const HIGHLIGHT_ICONS = {
  compass: PiCompassLight,
  pool: PiSwimmingPoolLight,
  coffee: PiCoffeeLight,
};

export default function HomePage() {
  const { hero, complexGallery, highlightsSection, reviews, ctaBanner } = SITE_CONFIG;

  const whatsappDirectUrl = buildWhatsAppUrl(
    `Hola ${SITE_CONFIG.brandName}, me contacto desde su web para consultar disponibilidad y tarifa directa en Goya.`
  );

  return (
    <>
      <main id="contenido-principal" className="flex-1 overflow-x-clip">
        <section className="relative bg-[#F9F8F4] lg:bg-[#121310] lg:min-h-[calc(100svh-5rem)] lg:flex lg:items-center lg:py-20 overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-[56svh] sm:h-[60svh] lg:inset-0 lg:h-full overflow-hidden bg-[#121310]">
            <HeroMedia
              poster={hero.image}
              desktopSrc={hero.videoDesktopUrl}
              mobileSrc={hero.videoMobileUrl}
              alt={hero.featuredCaption}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#121310]/85 via-[#121310]/45 to-[#121310]/25 lg:bg-gradient-to-r lg:from-[#121310]/85 lg:via-[#121310]/50 lg:to-[#121310]/25"
            />
          </div>

          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 lg:gap-12 lg:items-center">
            <div className="lg:col-span-7 h-[56svh] sm:h-[60svh] lg:h-auto flex flex-col justify-end lg:justify-center pb-10 sm:pb-12 lg:pb-0 space-y-3.5 sm:space-y-5 text-white">
              <div className="og-enter-1 inline-flex items-center gap-2 w-fit max-w-full px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-[#121310]/85 border border-white/20 text-white text-[11px] sm:text-xs font-medium">
                <PiStarFill className="w-3.5 h-3.5 text-[#C2B117] shrink-0" />
                <span className="truncate">{hero.eyebrow}</span>
              </div>

              <h1 className="og-enter-2 text-3xl sm:text-5xl lg:text-[3.6rem] font-semibold tracking-tight leading-[1.06] text-balance [text-shadow:0_2px_18px_rgba(0,0,0,0.4)]">
                {hero.titleMain}{" "}
                <span className="font-normal text-[#F5F3DC]">{hero.titleItalic}</span>
              </h1>

              <p className="og-enter-3 text-sm sm:text-base md:text-lg text-white/90 max-w-[44ch] leading-relaxed [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">
                {hero.subtitle}
              </p>

              <div className="og-enter-4 pt-1 flex flex-wrap items-center gap-4">
                <Link
                  href="/apartamentos"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F5F3DC] hover:text-white transition-colors"
                >
                  <span>Explorar los apartamentos</span>
                  <PiArrowUpRight className="w-4 h-4 og-arrow-glide" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 -mt-5 pb-6 lg:mt-0 lg:pb-0 og-enter-5">
              <HeroBookingCard />
            </div>
          </div>
        </section>

        <div id="hero-end-sentinel" aria-hidden="true" className="h-px w-full" />

        <section className="bg-[#F1EFE8] border-y border-[#E2E0D6] py-4 sm:py-6 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {hero.trustStrip.map((item) => {
              const Icon = STRIP_ICONS[item.iconKey] || PiCoffeeLight;
              return (
                <div key={item.title} className="flex items-start gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border border-[#E2E0D6] flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-[var(--brand-accent)]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs font-semibold text-[#141512] leading-snug">
                      {item.title}
                    </p>
                    <p className="hidden sm:block text-[11px] text-[#55564E] mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <HomeShowcase />

        <section
          id="predio"
          className="bg-[#F1EFE8] border-y border-[#E2E0D6] py-12 sm:py-20 lg:py-28 px-4 scroll-mt-20"
        >
          <div className="max-w-7xl mx-auto space-y-8 sm:space-y-14">
            <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
              <div className="space-y-2 sm:space-y-3 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-semibold tracking-tight leading-[1.12] text-[#141512] text-balance">
                  {highlightsSection.title}
                </h2>
                <p className="text-sm md:text-base text-[#55564E] leading-relaxed max-w-[56ch]">
                  {highlightsSection.subtitle}
                </p>
              </div>

              <Link
                href="/reservas"
                className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 rounded-xl bg-[#121310] hover:bg-[var(--brand-accent)] active:scale-[0.98] text-white text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 self-start lg:self-auto"
              >
                <span>{highlightsSection.reservationCtaLabel}</span>
                <PiArrowUpRight className="w-4 h-4 shrink-0 og-arrow-glide" />
              </Link>
            </Reveal>

            <div className="space-y-2">
              <p className="sm:hidden text-[11px] font-mono text-[#55564E]">
                Deslizá para recorrer el predio ({complexGallery.length} fotos)
              </p>
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto sm:overflow-visible snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 pb-1 sm:pb-0 no-scrollbar">
                {complexGallery.map((card, idx) => (
                  <Reveal
                    key={card.title}
                    delay={idx * 45}
                    className="w-[70vw] max-w-[260px] sm:w-auto sm:max-w-none shrink-0 snap-center"
                  >
                    <figure className="group space-y-2.5">
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#121310] border border-[#E2E0D6]">
                        <Image
                          src={card.image}
                          alt={card.title}
                          fill
                          quality={80}
                          className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                          sizes="(max-width: 640px) 70vw, (max-width: 1024px) 50vw, 25vw"
                        />
                      </div>
                      <figcaption className="space-y-0.5 px-0.5">
                        <h3 className="text-sm sm:text-base font-semibold text-[#141512]">
                          {card.title}
                        </h3>
                        <p className="text-xs text-[#55564E] leading-relaxed">{card.caption}</p>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 pt-6 sm:pt-10 border-t border-[#DCD9CD]">
              {highlightsSection.items.map((item) => {
                const IconComponent = HIGHLIGHT_ICONS[item.iconKey] || PiCompassLight;
                return (
                  <div key={item.title} className="flex items-start gap-3.5 sm:gap-4">
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-0.5 text-[var(--brand-accent)]" />
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-semibold tracking-tight text-[#141512]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#55564E] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="ubicacion"
          className="max-w-7xl mx-auto px-4 py-12 sm:py-20 lg:py-28 scroll-mt-20 space-y-6 sm:space-y-8"
        >
          <Reveal className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#141512] leading-tight text-balance">
              Cómo llegar a Apart Ogaraity Hotel en Goya
            </h2>
            <p className="text-sm md:text-base text-[#55564E] leading-relaxed">
              Calculá la ruta vehicular real por calles y avenidas hasta Av. Millán Medina 7410 desde tu ubicación actual o los principales accesos a Goya.
            </p>
          </Reveal>

          <LocationMapLazy />
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12 sm:py-20 border-t border-[#E2E0D6]">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-10">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#141512] text-balance">
                Lo que destacan quienes ya despertaron frente al Paraná
              </h2>
              <p className="text-xs sm:text-sm text-[#55564E]">
                Opiniones reales verificadas en Google Maps.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white border border-[#E2E0D6] text-xs font-mono shrink-0 self-start md:self-auto">
              <PiStarFill className="w-4 h-4 text-[#B0A008] shrink-0" />
              <span className="font-semibold text-[#141512] tabular-nums">
                {SITE_CONFIG.googleRating} / 5.0
              </span>
              <span className="text-[#55564E]">({SITE_CONFIG.googleReviewsCount} reseñas)</span>
            </div>
          </Reveal>

          <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 pb-1 md:pb-0 no-scrollbar">
            {reviews.map((review, idx) => (
              <Reveal
                key={review.author}
                delay={idx * 65}
                className="flex w-[84vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-center"
              >
                <blockquote className="og-card-lift rounded-2xl border border-[#E2E0D6] bg-white p-5 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5 w-full shadow-[0_8px_24px_rgba(20,21,18,0.04)]">
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-0.5 text-[#B0A008]" aria-label="5 de 5 estrellas">
                      <PiStarFill className="w-3.5 h-3.5" />
                      <PiStarFill className="w-3.5 h-3.5" />
                      <PiStarFill className="w-3.5 h-3.5" />
                      <PiStarFill className="w-3.5 h-3.5" />
                      <PiStarFill className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-sm sm:text-[15px] text-[#141512] leading-relaxed">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <footer className="pt-3 border-t border-[#E2E0D6]">
                    <p className="text-sm font-semibold text-[#141512]">{review.author}</p>
                    <p className="text-xs text-[#55564E]">{review.context}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 py-12 sm:py-18 border-t border-[#E2E0D6] space-y-6 sm:space-y-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
            <div className="space-y-1.5 max-w-xl">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#141512]">
                Información práctica antes de tu llegada
              </h2>
              <p className="text-xs sm:text-sm text-[#55564E]">
                Todo lo que incluyen las reservas directas en Apart Ogaraity Hotel.
              </p>
            </div>
            <Link
              href="/reservas"
              className="group text-xs font-semibold text-[var(--brand-accent)] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Ir a cotizador completo</span>
              <PiArrowUpRight className="w-3.5 h-3.5 og-arrow-glide" />
            </Link>
          </Reveal>

          <div className="divide-y divide-[#E2E0D6] border-y border-[#E2E0D6] md:border-y-0 md:divide-y-0 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-4">
            {FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx === 0}
                className="group py-3.5 md:rounded-2xl md:border md:border-[#E2E0D6] md:bg-white md:px-5 md:py-4"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm sm:text-base font-semibold text-[#141512] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <PiCaretDownLight className="w-4 h-4 shrink-0 text-[#55564E] transition-transform duration-300 ease-editorial group-open:rotate-180" />
                </summary>
                <p className="pt-2.5 text-xs sm:text-sm text-[#55564E] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#121310] text-white py-14 sm:py-24 px-4 mt-4">
          <Image
            src={ctaBanner.image}
            alt={ctaBanner.title}
            fill
            quality={80}
            className="object-cover opacity-45"
            sizes="100vw"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[#121310]/65" />

          <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F3DC] block">
                {ctaBanner.badge}
              </span>
              <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight text-balance">
                {ctaBanner.title}
              </h2>
              <p className="text-sm md:text-base text-[#E2E0D6] leading-relaxed">
                {ctaBanner.description}
              </p>
            </div>

            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-white text-[#121310] text-sm font-semibold hover:bg-[#F5F3DC] active:scale-[0.98] transition-all duration-200 shrink-0 whitespace-nowrap"
            >
              <PiWhatsappLogoLight className="w-5 h-5" />
              <span>{SITE_CONFIG.primaryCtaLabel}</span>
              <PiArrowUpRight className="w-4 h-4 og-arrow-glide" />
            </a>
          </div>
        </section>
      </main>

      <MobileStickyBar />
    </>
  );
}
