import Image from "next/image";
import Link from "next/link";
import CatalogClient from "@/components/catalog/CatalogClient";
import { SITE_CONFIG } from "@/data/apartments";

export const metadata = {
  title: SITE_CONFIG.catalogTitle,
  description: SITE_CONFIG.catalogSubtitle,
};

export default async function ApartmentsPage({ searchParams }) {
  const resolvedSearch = await searchParams;
  const initialFilters = {
    categoria: resolvedSearch?.categoria || "Todas",
    zona: resolvedSearch?.zona || "Todas",
    capacidad: resolvedSearch?.capacidad || "Todas",
    balcon: resolvedSearch?.balcon === "1",
    familiar: resolvedSearch?.familiar === "1",
  };

  const catalogKey = [
    initialFilters.categoria,
    initialFilters.zona,
    initialFilters.capacidad,
    initialFilters.balcon ? "1" : "0",
    initialFilters.familiar ? "1" : "0",
  ].join("|");

  return (
    <>
      <section className="relative overflow-hidden bg-[#121310] text-white py-16 md:py-20 px-4">
        <Image
          src={SITE_CONFIG.catalogBannerImage || SITE_CONFIG.hero.image}
          alt={SITE_CONFIG.catalogTitle}
          fill
          priority
          quality={85}
          className="object-cover opacity-75"
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121310]/85 via-[#121310]/45 to-[#121310]/20"
        />

        <div className="relative z-10 max-w-7xl mx-auto space-y-3">
          <div className="og-enter-1 flex items-center gap-2 text-xs font-medium text-white/85">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-white">{SITE_CONFIG.unitPlural}</span>
          </div>
          <h1 className="og-enter-2 text-3xl md:text-5xl font-semibold tracking-tight leading-tight [text-shadow:0_2px_16px_rgba(0,0,0,0.45)]">
            {SITE_CONFIG.catalogTitle}
          </h1>
          <p className="og-enter-3 text-sm md:text-base text-white/90 max-w-2xl leading-relaxed [text-shadow:0_1px_10px_rgba(0,0,0,0.45)]">
            {SITE_CONFIG.catalogSubtitle}
          </p>
        </div>
      </section>

      <CatalogClient key={catalogKey} initialFilters={initialFilters} />
    </>
  );
}
