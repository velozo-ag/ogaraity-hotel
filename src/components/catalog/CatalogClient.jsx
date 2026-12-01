"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PiArrowCounterClockwiseLight,
  PiArrowUpRight,
  PiImagesLight,
  PiMagnifyingGlassLight,
  PiMapPinLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { APARTMENTS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

function matchesFilter(value, selected) {
  if (!selected || selected === "Todas") return true;
  const val = String(value || "").toLowerCase();
  const sel = selected.toLowerCase();
  if (val === sel) return true;
  return val.split(/\s*[\/·,|]\s*/).some((part) => part.trim() === sel);
}

export default function CatalogClient({ initialFilters = {} }) {
  const { searchLabels } = SITE_CONFIG.hero;
  const [selectedCategory, setSelectedCategory] = useState(initialFilters.categoria || "Todas");
  const [selectedZone, setSelectedZone] = useState(initialFilters.zona || "Todas");
  const [selectedCapacity, setSelectedCapacity] = useState(initialFilters.capacidad || "Todas");
  const [onlyRiverBalcony, setOnlyRiverBalcony] = useState(Boolean(initialFilters.balcon));
  const [onlyKitchen, setOnlyKitchen] = useState(false);
  const [onlyFamily, setOnlyFamily] = useState(Boolean(initialFilters.familiar));
  const [sortOrder, setSortOrder] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [stayWish, setStayWish] = useState("");

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = APARTMENTS.filter((item) => {
      const matchCat = matchesFilter(item.category, selectedCategory);
      const matchZone = matchesFilter(item.zoneFilter, selectedZone);
      const matchCap = matchesFilter(item.capacityFilter, selectedCapacity);
      const matchBalcony = !onlyRiverBalcony || item.hasRiverBalcony;
      const matchKitchen = !onlyKitchen || item.hasKitchen;
      const matchFamily = !onlyFamily || item.maxGuests >= 3;
      const matchQuery =
        !query ||
        item.code.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query);

      return (
        matchCat &&
        matchZone &&
        matchCap &&
        matchBalcony &&
        matchKitchen &&
        matchFamily &&
        matchQuery
      );
    });

    if (sortOrder === "guests-desc") {
      return [...list].sort((a, b) => b.maxGuests - a.maxGuests);
    }
    if (sortOrder === "guests-asc") {
      return [...list].sort((a, b) => a.maxGuests - b.maxGuests);
    }
    return list;
  }, [
    selectedCategory,
    selectedZone,
    selectedCapacity,
    onlyRiverBalcony,
    onlyKitchen,
    onlyFamily,
    sortOrder,
    searchQuery,
  ]);

  const handleReset = () => {
    setSelectedCategory("Todas");
    setSelectedZone("Todas");
    setSelectedCapacity("Todas");
    setOnlyRiverBalcony(false);
    setOnlyKitchen(false);
    setOnlyFamily(false);
    setSortOrder("featured");
    setSearchQuery("");
  };

  const handleGroupInquirySubmit = (e) => {
    e.preventDefault();
    const text = [
      `Hola ${SITE_CONFIG.brandName}, quiero consultar disponibilidad y tarifa directa para una estadía en Goya.`,
      stayWish.trim()
        ? `Detalle de mi viaje: ${stayWish.trim()}`
        : `Preferencia seleccionada: ${selectedCategory}, orientación ${selectedZone}, capacidad ${selectedCapacity}.`,
    ].join("\n");
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  };

  const gridClass =
    filteredItems.length === 1
      ? "grid grid-cols-1 gap-8"
      : filteredItems.length === 2
        ? "grid grid-cols-1 md:grid-cols-2 gap-8"
        : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7";

  return (
    <main id="contenido-principal" className="flex-1 max-w-7xl w-full mx-auto px-4 pt-10 pb-24">
      <div className="og-enter-2 pb-7 mb-12 border-b border-[#E2E0D6] space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
          <div className="sm:col-span-2 lg:col-span-4 space-y-1.5">
            <label htmlFor="catalog-search" className="block text-xs font-medium text-[#55564E]">
              Buscar por vista, código o equipamiento
            </label>
            <div className="relative">
              <PiMagnifyingGlassLight className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#55564E]" />
              <input
                id="catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ej: OG-01, balcón, cocina, piscina..."
                className="w-full h-11 pl-10 pr-3.5 rounded-xl border border-[#E2E0D6] bg-white text-sm text-[#141512] placeholder:text-[#55564E]/70 focus:outline-none focus:border-[var(--brand-accent)]"
              />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="catalog-category" className="block text-xs font-medium text-[#55564E]">
              {searchLabels.field1Label}
            </label>
            <select
              id="catalog-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E2E0D6] bg-white text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
            >
              {searchLabels.field1Options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="catalog-zone" className="block text-xs font-medium text-[#55564E]">
              {searchLabels.field2Label}
            </label>
            <select
              id="catalog-zone"
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E2E0D6] bg-white text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
            >
              {searchLabels.field2Options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="catalog-capacity" className="block text-xs font-medium text-[#55564E]">
              {searchLabels.field3Label}
            </label>
            <select
              id="catalog-capacity"
              value={selectedCapacity}
              onChange={(e) => setSelectedCapacity(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E2E0D6] bg-white text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
            >
              {searchLabels.field3Options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 space-y-1.5">
            <label htmlFor="catalog-sort" className="block text-xs font-medium text-[#55564E]">
              Ordenar
            </label>
            <select
              id="catalog-sort"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E2E0D6] bg-white text-sm font-medium text-[#141512] focus:outline-none focus:border-[var(--brand-accent)] cursor-pointer"
            >
              <option value="featured">Destacados</option>
              <option value="guests-desc">Mayor capacidad</option>
              <option value="guests-asc">Parejas / 1 a 2 pax</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setOnlyRiverBalcony((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full border font-medium transition-colors cursor-pointer ${
                onlyRiverBalcony
                  ? "bg-[var(--brand-accent)] text-white border-[var(--brand-accent)]"
                  : "bg-white text-[#55564E] border-[#E2E0D6] hover:border-[#141512] hover:text-[#141512]"
              }`}
            >
              Balcón al río
            </button>
            <button
              type="button"
              onClick={() => setOnlyKitchen((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full border font-medium transition-colors cursor-pointer ${
                onlyKitchen
                  ? "bg-[var(--brand-accent)] text-white border-[var(--brand-accent)]"
                  : "bg-white text-[#55564E] border-[#E2E0D6] hover:border-[#141512] hover:text-[#141512]"
              }`}
            >
              Cocina equipada
            </button>
            <button
              type="button"
              onClick={() => setOnlyFamily((prev) => !prev)}
              className={`px-3.5 py-1.5 rounded-full border font-medium transition-colors cursor-pointer ${
                onlyFamily
                  ? "bg-[var(--brand-accent)] text-white border-[var(--brand-accent)]"
                  : "bg-white text-[#55564E] border-[#E2E0D6] hover:border-[#141512] hover:text-[#141512]"
              }`}
            >
              Familiar hasta 4 pax
            </button>
            {(selectedCategory !== "Todas" ||
              selectedZone !== "Todas" ||
              selectedCapacity !== "Todas" ||
              onlyRiverBalcony ||
              onlyKitchen ||
              onlyFamily ||
              searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2 py-1.5 font-semibold text-[var(--brand-accent)] hover:underline cursor-pointer"
              >
                <PiArrowCounterClockwiseLight className="w-3.5 h-3.5" />
                <span>Restablecer</span>
              </button>
            )}
          </div>

          <span className="text-xs text-[#55564E]">
            Mostrando <strong className="text-[#141512]">{filteredItems.length}</strong> de{" "}
            {APARTMENTS.length} {SITE_CONFIG.unitPlural.toLowerCase()}
          </span>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="py-16 text-center space-y-4 border-b border-[#E2E0D6]">
          <p className="text-xl font-semibold text-[#141512]">
            No hay {SITE_CONFIG.unitPlural.toLowerCase()} que coincidan con esa combinación
          </p>
          <p className="text-sm text-[#55564E] max-w-md mx-auto">
            Pruebe quitando alguno de los filtros o consúltenos abajo para combinar unidades contiguas en su viaje.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-3 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-white text-xs font-semibold cursor-pointer transition-colors"
          >
            Ver todas las unidades
          </button>
        </div>
      ) : (
        <div className={gridClass}>
          {filteredItems.map((item, idx) => {
            const itemWaUrl = buildWhatsAppUrl(
              `Hola ${SITE_CONFIG.brandName}, consulto disponibilidad y tarifa directa para: ${item.title} (${item.code}).`
            );

            return (
              <article
                key={item.slug}
                style={{ animationDelay: `${idx * 65}ms` }}
                className="group og-swap-in og-card-lift flex flex-col justify-between rounded-2xl border border-[#E2E0D6] bg-white overflow-hidden shadow-[0_10px_30px_rgba(20,21,18,0.05)] hover:border-[#141512]/40"
              >
                <div>
                  <Link
                    href={`/${item.slug}`}
                    className="relative aspect-[16/10] overflow-hidden block bg-[#F1EFE8]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      priority={idx < 2}
                      quality={95}
                      className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-[#121310]/85 text-white text-xs font-semibold">
                        {item.profileTag}
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#121310]/80 text-white font-mono text-[11px]">
                      <PiImagesLight className="w-3.5 h-3.5" />
                      <span>{item.gallery.length} fotos</span>
                    </span>
                  </Link>

                  <div className="p-5 sm:p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-[#55564E]">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <PiMapPinLight className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
                        <span className="truncate">{item.moduleZone}</span>
                      </span>
                      <span className="font-mono font-semibold text-[#141512] shrink-0">
                        {item.code}
                      </span>
                    </div>

                    <Link href={`/${item.slug}`} className="block">
                      <h2 className="text-xl font-semibold tracking-tight text-[#141512] group-hover:text-[var(--brand-accent)] transition-colors leading-snug">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="text-sm text-[#55564E] leading-relaxed">{item.summary}</p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 py-4 border-t border-[#E2E0D6] bg-[#F9F8F4]/70 space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#141512] tabular-nums">
                    <span>{item.primaryMetric}</span>
                    <span className="text-[#C7C4B8]">·</span>
                    <span>{item.secondaryMetric}</span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={itemWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#55564E] hover:text-[#141512] hover:underline"
                    >
                      <PiWhatsappLogoLight className="w-4 h-4 shrink-0" />
                      <span>WhatsApp</span>
                    </a>

                    <Link
                      href={`/${item.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.97] text-white text-xs font-semibold transition-all duration-200 whitespace-nowrap"
                    >
                      <span>{SITE_CONFIG.detailCtaLabel}</span>
                      <PiArrowUpRight className="w-3.5 h-3.5 shrink-0 og-arrow-glide" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <section className="mt-16 sm:mt-20 rounded-2xl border border-[#E2E0D6] bg-[#F1EFE8] p-6 sm:p-8 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-[#141512]">
              Viajás en grupo, por pesca o fin de semana largo
            </h2>
            <p className="text-sm text-[#55564E] leading-relaxed">
              Contanos fechas aproximadas y cuántas personas viajan para cotizarte tarifa directa combinando departamentos contiguos frente al Paraná.
            </p>
          </div>

          <form
            onSubmit={handleGroupInquirySubmit}
            className="lg:col-span-7 flex flex-col sm:flex-row gap-3"
          >
            <label htmlFor="custom-stay-input" className="sr-only">
              Describí fechas y cantidad de personas
            </label>
            <input
              id="custom-stay-input"
              type="text"
              value={stayWish}
              onChange={(e) => setStayWish(e.target.value)}
              placeholder="Ej: 4 personas del 15 al 18 de mayo, 2 departamentos con vista al río"
              className="flex-1 min-w-0 h-12 px-4 rounded-xl border border-[#E2E0D6] bg-white text-sm text-[#141512] placeholder:text-[#55564E]/70 focus:outline-none focus:border-[var(--brand-accent)]"
            />
            <button
              type="submit"
              className="h-12 px-6 w-full sm:w-auto rounded-xl bg-[#121310] hover:bg-[var(--brand-accent)] active:scale-[0.98] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <PiWhatsappLogoLight className="w-4 h-4 shrink-0" />
              <span>Consultar tarifa directa</span>
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
