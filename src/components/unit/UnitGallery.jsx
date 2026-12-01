"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  PiArrowsOutSimpleLight,
  PiCaretLeftLight,
  PiCaretRightLight,
  PiRulerLight,
  PiXLight,
} from "react-icons/pi";
import UnitFloorplan, { UnitFloorplanPreview } from "@/components/unit/UnitFloorplan";

function isVerticalImage(url) {
  return typeof url === "string" && url.includes("_vertical_orig");
}

export default function UnitGallery({ item, title, gallery = [], primaryImage }) {
  const images = gallery.length > 0 ? gallery : [primaryImage].filter(Boolean);
  const captions = item?.galleryCaptions || [];
  const hasFloorplan = Boolean(item?.floorplan?.rooms?.length);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxMode, setLightboxMode] = useState(null);
  const [mounted, setMounted] = useState(false);
  const scrollTrackRef = useRef(null);
  const touchStartXRef = useRef(null);

  const visibleThumbs = images.slice(0, 4);
  const overflowCount = Math.max(0, images.length - 4);
  const activeImage = images[activeIndex] || images[0] || "";
  const activeCaption = captions[activeIndex] || "";

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollToSlide = (idx) => {
    const clamped = (idx + images.length) % images.length;
    setActiveIndex(clamped);
    const track = scrollTrackRef.current;
    if (track) {
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: "smooth",
      });
    }
  };

  const handleTrackScroll = () => {
    const track = scrollTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < images.length) {
      setActiveIndex(nextIdx);
    }
  };

  const handleLightboxTouchStart = (e) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleLightboxTouchEnd = (e) => {
    if (touchStartXRef.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(delta) > 42) {
      if (delta < 0) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    }
  };

  useEffect(() => {
    const openFloorplanHandler = () => {
      if (hasFloorplan) setLightboxMode("floorplan");
    };
    window.addEventListener("ogaraity:open-floorplan", openFloorplanHandler);
    return () => window.removeEventListener("ogaraity:open-floorplan", openFloorplanHandler);
  }, [hasFloorplan]);

  useEffect(() => {
    if (!lightboxMode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxMode(null);
      } else if (lightboxMode === "photo" && e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else if (lightboxMode === "photo" && e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxMode, images.length]);

  if (images.length === 0) return null;

  const modalContent =
    lightboxMode && mounted
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              lightboxMode === "floorplan"
                ? `Croquis interactivo de ${title}`
                : `Galería de ${title}`
            }
            className="og-modal-in fixed inset-0 z-[80] h-[100dvh] w-screen bg-[#121310] text-white flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between gap-2 px-3 sm:px-6 py-3 border-b border-white/15 bg-[#121310] shrink-0">
              <div className="flex items-center gap-2 text-xs min-w-0">
                <button
                  type="button"
                  onClick={() => setLightboxMode("photo")}
                  className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    lightboxMode === "photo"
                      ? "bg-white text-[#121310] border-white font-semibold"
                      : "border-white/25 text-white/85 hover:text-white"
                  }`}
                >
                  Fotos ({activeIndex + 1}/{images.length})
                </button>
                {hasFloorplan && (
                  <button
                    type="button"
                    onClick={() => setLightboxMode("floorplan")}
                    className={`px-3 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      lightboxMode === "floorplan"
                        ? "bg-white text-[#121310] border-white font-semibold"
                        : "border-white/25 text-white/85 hover:text-white"
                    }`}
                  >
                    Croquis
                  </button>
                )}
                <span className="hidden lg:inline text-white/75 truncate max-w-md ml-1">
                  {title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxMode(null)}
                aria-label="Cerrar visor"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/25 hover:bg-white hover:text-[#121310] transition-colors cursor-pointer shrink-0"
              >
                <PiXLight className="w-5 h-5" />
              </button>
            </div>

            {lightboxMode === "photo" ? (
              <div className="flex-1 min-h-0 flex flex-col">
                <div
                  onTouchStart={handleLightboxTouchStart}
                  onTouchEnd={handleLightboxTouchEnd}
                  className="relative flex-1 min-h-0 w-full flex items-center justify-center px-3 sm:px-14 py-3 sm:py-5 select-none"
                >
                  <div className="relative w-full h-full max-w-5xl">
                    <Image
                      key={activeImage}
                      src={activeImage}
                      alt={activeCaption || `${title} vista ampliada ${activeIndex + 1}`}
                      fill
                      quality={90}
                      className="object-contain"
                      sizes="100vw"
                    />
                  </div>

                  {images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                        }
                        aria-label="Imagen anterior"
                        className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-[#121310]/85 border border-white/25 hover:bg-white hover:text-[#121310] transition-colors cursor-pointer"
                      >
                        <PiCaretLeftLight className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                        aria-label="Siguiente imagen"
                        className="hidden sm:inline-flex items-center justify-center w-11 h-11 absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-[#121310]/85 border border-white/25 hover:bg-white hover:text-[#121310] transition-colors cursor-pointer"
                      >
                        <PiCaretRightLight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                </div>

                <div className="shrink-0 border-t border-white/15 bg-[#171814] px-3 sm:px-6 py-3 space-y-2.5">
                  {activeCaption && (
                    <p className="text-xs text-white/85 text-center max-w-2xl mx-auto leading-snug">
                      {activeCaption}
                    </p>
                  )}

                  {images.length > 1 && (
                    <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                        }
                        aria-label="Foto anterior"
                        className="sm:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/20 text-white active:scale-95 shrink-0"
                      >
                        <PiCaretLeftLight className="w-4 h-4" />
                      </button>

                      <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1">
                        {images.map((imgUrl, idx) => (
                          <button
                            key={imgUrl}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Ver fotografía ${idx + 1}`}
                            className={`relative w-14 h-10 sm:w-16 sm:h-11 rounded-lg overflow-hidden shrink-0 transition-all cursor-pointer bg-[#121310] ${
                              idx === activeIndex
                                ? "ring-2 ring-[#C2B117] opacity-100"
                                : "opacity-50 hover:opacity-85"
                            }`}
                          >
                            <Image
                              src={imgUrl}
                              alt=""
                              fill
                              quality={75}
                              className="object-cover"
                              sizes="64px"
                            />
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                        aria-label="Foto siguiente"
                        className="sm:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg border border-white/20 text-white active:scale-95 shrink-0"
                      >
                        <PiCaretRightLight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 sm:p-6">
                <UnitFloorplan
                  item={item}
                  onOpenPhoto={(idx) => {
                    setActiveIndex(idx);
                    setLightboxMode("photo");
                  }}
                />
              </div>
            )}
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <div className="mb-8 sm:mb-14 space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:items-stretch">
          <div className="lg:col-span-8 relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#121310] group">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 left-3 z-20 px-2.5 py-1 rounded-lg bg-[#121310]/85 border border-white/15 text-[#F5F3DC] text-[11px] font-semibold tracking-wide"
            >
              Tarifa directa oficial
            </div>

            <div
              ref={scrollTrackRef}
              onScroll={handleTrackScroll}
              className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
            >
              {images.map((imgUrl, idx) => {
                const vertical = isVerticalImage(imgUrl);
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setLightboxMode("photo");
                    }}
                    aria-label={`Ampliar fotografía ${idx + 1} de ${title}`}
                    className="relative w-full h-full shrink-0 snap-center cursor-zoom-in block overflow-hidden bg-[#121310]"
                  >
                    <Image
                      src={imgUrl}
                      alt={captions[idx] || `${title} vista ${idx + 1}`}
                      fill
                      priority={idx === 0}
                      quality={85}
                      className={vertical ? "object-contain relative z-10" : "object-cover"}
                      sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                  </button>
                );
              })}
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex - 1)}
                  aria-label="Foto anterior"
                  className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-xl bg-[#121310]/80 hover:bg-[#121310] text-white border border-white/20 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <PiCaretLeftLight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeIndex + 1)}
                  aria-label="Foto siguiente"
                  className="absolute right-2.5 sm:right-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-xl bg-[#121310]/80 hover:bg-[#121310] text-white border border-white/20 opacity-90 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <PiCaretRightLight className="w-4 h-4" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setLightboxMode("photo")}
              aria-label="Ampliar galería"
              className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#121310]/85 border border-white/15 text-white text-[11px] font-medium cursor-pointer"
            >
              <PiArrowsOutSimpleLight className="w-3.5 h-3.5" />
              <span className="font-mono tabular-nums">
                {activeIndex + 1} / {images.length}
              </span>
            </button>
          </div>

          {/* Mobile compact strip + floorplan button */}
          <div className="lg:hidden space-y-2.5">
            <div className="grid grid-cols-4 gap-2">
              {visibleThumbs.map((imgUrl, idx) => {
                const isLastWithOverflow = idx === 3 && overflowCount > 0;
                return (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => {
                      if (isLastWithOverflow) {
                        setActiveIndex(4);
                        setLightboxMode("photo");
                      } else {
                        scrollToSlide(idx);
                      }
                    }}
                    aria-label={`Ir a fotografía ${idx + 1}`}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-[#121310] transition-opacity cursor-pointer ${
                      activeIndex === idx && !isLastWithOverflow
                        ? "ring-2 ring-[var(--brand-accent)] opacity-100"
                        : "opacity-75"
                    }`}
                  >
                    <Image
                      src={imgUrl}
                      alt={`${title} miniatura ${idx + 1}`}
                      fill
                      quality={75}
                      className="object-cover"
                      sizes="24vw"
                    />
                    {isLastWithOverflow && (
                      <span className="absolute inset-0 bg-[#121310]/70 flex items-center justify-center font-mono text-sm font-semibold text-white">
                        +{overflowCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {hasFloorplan && (
              <button
                type="button"
                onClick={() => setLightboxMode("floorplan")}
                className="w-full py-2.5 px-3.5 rounded-xl border border-[#E2E0D6] bg-white flex items-center justify-between gap-3 text-xs font-semibold text-[#141512] active:scale-[0.99] transition-transform cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <PiRulerLight className="w-4 h-4 text-[var(--brand-accent)]" />
                  <span>Ver croquis interactivo ({item.floorplan.rooms.length} sectores)</span>
                </span>
                <PiArrowsOutSimpleLight className="w-3.5 h-3.5 text-[#55564E]" />
              </button>
            )}
          </div>

          {/* Desktop right collage + floorplan preview */}
          <div className="hidden lg:block lg:col-span-4 lg:relative">
            <div className="lg:absolute lg:inset-0 flex flex-col gap-3">
              <div
                className={`grid grid-cols-2 gap-2.5 lg:flex-[3] lg:min-h-0 ${
                  visibleThumbs.length <= 2 ? "grid-rows-1" : "grid-rows-2"
                }`}
              >
                {visibleThumbs.map((imgUrl, idx) => {
                  const isLastWithOverflow = idx === 3 && overflowCount > 0;
                  const isFullSpanThird = visibleThumbs.length === 3 && idx === 2;
                  const vertical = isVerticalImage(imgUrl);

                  return (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => {
                        if (isLastWithOverflow) {
                          setActiveIndex(4);
                          setLightboxMode("photo");
                        } else {
                          scrollToSlide(idx);
                        }
                      }}
                      aria-label={
                        isLastWithOverflow
                          ? `Ver ${overflowCount} fotografías más de ${title}`
                          : `Ir a fotografía ${idx + 1} de ${title}`
                      }
                      className={`relative w-full h-full overflow-hidden rounded-xl transition-opacity cursor-pointer ${
                        vertical ? "bg-[#121310]" : "bg-[#E2E0D6]"
                      } ${isFullSpanThird ? "col-span-2" : ""} ${
                        activeIndex === idx && !isLastWithOverflow
                          ? "ring-2 ring-[var(--brand-accent)] opacity-100"
                          : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${title} miniatura ${idx + 1}`}
                        fill
                        quality={75}
                        className={vertical ? "object-contain" : "object-cover"}
                        sizes="18vw"
                      />

                      {isLastWithOverflow && (
                        <span className="absolute inset-0 bg-[#121310]/65 flex items-center justify-center font-mono text-lg font-semibold text-white">
                          +{overflowCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {hasFloorplan && (
                <button
                  type="button"
                  onClick={() => setLightboxMode("floorplan")}
                  aria-label={`Abrir croquis interactivo de ${title}`}
                  className="lg:flex-[2] lg:min-h-0 w-full overflow-hidden rounded-xl border border-[#E2E0D6] hover:border-[#121310] transition-colors cursor-pointer bg-white"
                >
                  <UnitFloorplanPreview item={item} />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-[#55564E]">
          <span className="truncate max-w-2xl">
            {activeCaption || `Deslizá o usá las flechas (${images.length} fotos)`}
          </span>
          <div className="hidden sm:flex flex-wrap items-center gap-4 shrink-0 font-medium">
            {hasFloorplan && (
              <button
                type="button"
                onClick={() => setLightboxMode("floorplan")}
                className="inline-flex items-center gap-1.5 text-[#141512] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
              >
                <PiRulerLight className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                <span>Croquis interactivo</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setLightboxMode("photo")}
              className="inline-flex items-center gap-1.5 text-[#141512] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              <PiArrowsOutSimpleLight className="w-3.5 h-3.5" />
              <span>Ampliar</span>
            </button>
          </div>
        </div>
      </div>

      {modalContent}
    </>
  );
}
