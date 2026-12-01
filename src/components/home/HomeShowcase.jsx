"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PiArrowUpRight, PiImagesLight, PiMapPinLight } from "react-icons/pi";
import Reveal from "@/components/ui/Reveal";
import { APARTMENTS, SITE_CONFIG } from "@/data/apartments";

const FILTER_TABS = [
  { id: "todos", label: "Todas las unidades (3)" },
  { id: "Con Balcón al Río", label: "Con Balcón al Río (2)" },
  { id: "3 a 4 Huéspedes", label: "Familiar 3 a 4 pax (1)" },
];

export default function HomeShowcase() {
  const [activeTab, setActiveTab] = useState("todos");

  const displayedItems = useMemo(() => {
    if (activeTab === "Con Balcón al Río") {
      return APARTMENTS.filter((item) => item.hasRiverBalcony);
    }
    if (activeTab === "3 a 4 Huéspedes") {
      return APARTMENTS.filter((item) => item.maxGuests >= 3);
    }
    return APARTMENTS;
  }, [activeTab]);

  const leadItem = displayedItems[0];
  const sideItems = displayedItems.slice(1);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 sm:py-20 lg:py-28 space-y-6 sm:space-y-10">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#141512] leading-[1.12] text-balance">
            {SITE_CONFIG.catalogTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#55564E] leading-relaxed max-w-[58ch]">
            {SITE_CONFIG.catalogSubtitle}
          </p>
        </div>

        <Link
          href="/apartamentos"
          className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[var(--brand-accent)] hover:underline whitespace-nowrap shrink-0"
        >
          <span>Ver catálogo completo</span>
          <PiArrowUpRight className="w-4 h-4 og-arrow-glide" />
        </Link>
      </Reveal>

      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5"
        role="tablist"
        aria-label="Filtrar unidades en portada"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? "bg-[#121310] text-white border-[#121310] shadow-sm"
                  : "bg-white text-[#55564E] border-[#E2E0D6] hover:border-[#121310] hover:text-[#141512]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Mobile compact horizontal carousel (avoids infinite vertical scroll) */}
      <div className="lg:hidden space-y-2">
        {displayedItems.length > 1 && (
          <p className="text-[11px] font-mono text-[#55564E]">
            Deslizá para ver los {displayedItems.length} apartamentos
          </p>
        )}
        <div
          key={`mob-${activeTab}`}
          className="og-swap-in flex gap-4 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 pb-2 no-scrollbar"
        >
          {displayedItems.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_8px_24px_rgba(20,21,18,0.05)] w-[84vw] max-w-[340px] shrink-0 snap-center"
            >
              <div>
                <Link
                  href={`/${item.slug}`}
                  className="block relative aspect-[16/10] overflow-hidden bg-[#F1EFE8]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={80}
                    className="object-cover"
                    sizes="84vw"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-[#121310]/85 text-white text-[11px] font-semibold">
                    {item.profileTag}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#121310]/85 text-white font-mono text-[10px]">
                    <PiImagesLight className="w-3 h-3" />
                    <span>{item.gallery.length} fotos</span>
                  </span>
                </Link>

                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#55564E]">
                    <span className="inline-flex items-center gap-1 truncate">
                      <PiMapPinLight className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
                      <span className="truncate">{item.moduleZone}</span>
                    </span>
                    <span className="font-mono font-semibold text-[#141512] shrink-0">
                      {item.code}
                    </span>
                  </div>

                  <Link href={`/${item.slug}`} className="block">
                    <h3 className="text-lg font-semibold tracking-tight text-[#141512] leading-snug">
                      {item.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-[#55564E] leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-[#E2E0D6] bg-[#F9F8F4]/80 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-[#141512] truncate">{item.primaryMetric}</span>
                <Link
                  href={`/${item.slug}`}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--brand-accent)] text-white font-semibold whitespace-nowrap shrink-0"
                >
                  <span>Ver unidad</span>
                  <PiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop asymmetric Bento grid */}
      <div className="hidden lg:block">
      {displayedItems.length === 3 ? (
        <div key={activeTab} className="og-swap-in grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex">
            <article className="group og-card-lift flex flex-col justify-between rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_10px_30px_rgba(20,21,18,0.05)] hover:border-[#141512]/40 w-full">
              <div>
                <Link
                  href={`/${leadItem.slug}`}
                  className="block relative aspect-[16/10] lg:aspect-[16/11] overflow-hidden bg-[#F1EFE8]"
                >
                  <Image
                    src={leadItem.image}
                    alt={leadItem.title}
                    fill
                    quality={85}
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121310]/75 to-transparent"
                  />
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-[#121310]/85 text-white text-xs font-semibold">
                      {leadItem.profileTag}
                    </span>
                  </div>
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-lg bg-white/95 text-[#141512] font-semibold">
                      {leadItem.promoBadge}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121310]/80 text-white font-mono text-[11px]">
                      <PiImagesLight className="w-3.5 h-3.5" />
                      <span>{leadItem.gallery.length} fotos + croquis</span>
                    </span>
                  </div>
                </Link>

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#55564E]">
                    <span className="inline-flex items-center gap-1.5">
                      <PiMapPinLight className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
                      <span>{leadItem.location}</span>
                    </span>
                    <span className="font-mono font-semibold text-[#141512]">{leadItem.code}</span>
                  </div>

                  <Link href={`/${leadItem.slug}`} className="block">
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141512] group-hover:text-[var(--brand-accent)] transition-colors">
                      {leadItem.title}
                    </h3>
                  </Link>

                  <p className="text-sm sm:text-base text-[#55564E] leading-relaxed max-w-[56ch]">
                    {leadItem.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 py-4 border-t border-[#E2E0D6] bg-[#F9F8F4]/70 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#141512] tabular-nums">
                  {leadItem.primaryMetric} · {leadItem.secondaryMetric} · {leadItem.tertiaryMetric}
                </span>
                <Link
                  href={`/${leadItem.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.97] text-white font-semibold transition-all duration-200 whitespace-nowrap"
                >
                  <span>{SITE_CONFIG.detailCtaLabel}</span>
                  <PiArrowUpRight className="w-3.5 h-3.5 og-arrow-glide" />
                </Link>
              </div>
            </article>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {sideItems.map((item) => (
              <div key={item.slug} className="flex-1 flex">
                <article className="group og-card-lift flex flex-col justify-between rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_10px_30px_rgba(20,21,18,0.05)] hover:border-[#141512]/40 w-full">
                  <div className="grid grid-cols-1 sm:grid-cols-12 lg:grid-cols-12 flex-1">
                    <Link
                      href={`/${item.slug}`}
                      className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[190px] overflow-hidden bg-[#F1EFE8] block"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        quality={85}
                        className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                        sizes="(max-width: 1024px) 100vw, 22vw"
                      />
                      <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#121310]/85 text-white font-mono text-[10px]">
                        {item.gallery.length} fotos
                      </span>
                    </Link>

                    <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                          <span className="px-2 py-0.5 rounded-md bg-[#F5F3DC] text-[#5E5503] font-semibold truncate">
                            {item.profileTag}
                          </span>
                          <span className="font-mono text-[#55564E] shrink-0">{item.code}</span>
                        </div>

                        <Link href={`/${item.slug}`} className="block">
                          <h3 className="text-lg font-semibold tracking-tight text-[#141512] leading-snug group-hover:text-[var(--brand-accent)] transition-colors">
                            {item.title}
                          </h3>
                        </Link>

                        <p className="text-xs text-[#55564E] leading-relaxed line-clamp-2">
                          {item.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#E2E0D6] flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#55564E] truncate">{item.primaryMetric}</span>
                        <Link
                          href={`/${item.slug}`}
                          className="font-semibold text-[var(--brand-accent)] inline-flex items-center gap-1 hover:underline shrink-0"
                        >
                          <span>Ver unidad</span>
                          <PiArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      ) : displayedItems.length === 2 ? (
        <div key={activeTab} className="og-swap-in grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedItems.map((item) => (
            <article
              key={item.slug}
              className="group og-card-lift flex flex-col justify-between rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_10px_30px_rgba(20,21,18,0.05)] hover:border-[#141512]/40"
            >
              <div>
                <Link
                  href={`/${item.slug}`}
                  className="block relative aspect-[16/10] overflow-hidden bg-[#F1EFE8]"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    quality={90}
                    className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#121310]/85 text-white text-xs font-semibold">
                    {item.profileTag}
                  </span>
                </Link>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#55564E]">
                    <span>{item.location}</span>
                    <span className="font-mono font-semibold text-[#141512]">{item.code}</span>
                  </div>
                  <Link href={`/${item.slug}`} className="block">
                    <h3 className="text-xl font-semibold tracking-tight text-[#141512] group-hover:text-[var(--brand-accent)] transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-sm text-[#55564E] leading-relaxed">{item.summary}</p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-[#E2E0D6] flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#141512]">
                  {item.primaryMetric} · {item.secondaryMetric}
                </span>
                <Link
                  href={`/${item.slug}`}
                  className="font-semibold text-[var(--brand-accent)] inline-flex items-center gap-1 hover:underline"
                >
                  <span>{SITE_CONFIG.detailCtaLabel}</span>
                  <PiArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div key={activeTab} className="og-swap-in space-y-6">
          {displayedItems.map((item) => (
            <article
              key={item.slug}
              className="group og-card-lift grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_10px_30px_rgba(20,21,18,0.05)] hover:border-[#141512]/40"
            >
            <Link
              href={`/${item.slug}`}
              className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden bg-[#F1EFE8] block"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                quality={95}
                className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Link>
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-[#F5F3DC] text-[#5E5503] font-semibold">
                    {item.profileTag}
                  </span>
                  <span className="font-mono text-[#55564E]">{item.code}</span>
                </div>
                <Link href={`/${item.slug}`} className="block">
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141512] group-hover:text-[var(--brand-accent)] transition-colors">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm sm:text-base text-[#55564E] leading-relaxed">{item.summary}</p>
              </div>
              <div className="pt-4 border-t border-[#E2E0D6] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#141512]">
                  {item.primaryMetric} · {item.secondaryMetric} · {item.tertiaryMetric}
                </span>
                <Link
                  href={`/${item.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.97] text-white font-semibold transition-all duration-200"
                >
                  <span>{SITE_CONFIG.detailCtaLabel}</span>
                  <PiArrowUpRight className="w-3.5 h-3.5 og-arrow-glide" />
                </Link>
              </div>
            </div>
          </article>
          ))}
        </div>
      )}
      </div>
    </section>
  );
}
