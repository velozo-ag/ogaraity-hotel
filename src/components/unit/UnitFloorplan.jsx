"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  PiArmchairLight,
  PiArrowsOutSimpleLight,
  PiCompassLight,
  PiMagnifyingGlassMinusLight,
  PiMagnifyingGlassPlusLight,
  PiPaletteLight,
  PiSunLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

const KIND_STYLES = {
  social: { fill: "#F1EFE8", label: "Área social" },
  private: { fill: "#E7E4D8", label: "Descanso" },
  service: { fill: "#ECE9DF", label: "Servicios" },
  exterior: { fill: "#E2EDE5", label: "Río y Exterior" },
};

function RoomFurniture({ room, stroke }) {
  const { x, y, w, h, furniture } = room;
  const cx = x + w / 2;
  const cy = y + h / 2;

  if (furniture === "living") {
    const sw = Math.min(w * 0.42, 46);
    const sh = Math.min(h * 0.24, 16);
    return (
      <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.4" pointerEvents="none">
        <rect x={x + 10} y={y + 10} width={sw} height={sh} />
        <rect x={x + 10} y={y + 10 + sh + 6} width={sw * 0.65} height={10} />
        <circle cx={x + w - 22} cy={cy + 8} r={Math.min(11, h * 0.18)} />
      </g>
    );
  }

  if (furniture === "bed") {
    const bw = Math.min(w * 0.46, 36);
    const bh = Math.min(h * 0.52, 34);
    const bx = x + w - bw - 10;
    const by = y + 8;
    return (
      <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.4" pointerEvents="none">
        <rect x={bx} y={by} width={bw} height={bh} />
        <rect x={bx + 3} y={by + 3} width={bw / 2 - 4} height={7} />
        <rect x={bx + bw / 2 + 1} y={by + 3} width={bw / 2 - 4} height={7} />
        <line x1={bx} y1={by + 14} x2={bx + bw} y2={by + 14} />
      </g>
    );
  }

  if (furniture === "kitchen") {
    return (
      <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.4" pointerEvents="none">
        <rect x={x + 5} y={y + 5} width={w - 10} height={12} />
        <circle cx={x + 15} cy={y + 11} r="2.2" />
        <circle cx={x + 23} cy={y + 11} r="2.2" />
        <rect x={x + w - 24} y={y + 7} width={14} height={8} />
      </g>
    );
  }

  if (furniture === "bath") {
    return (
      <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.4" pointerEvents="none">
        <rect x={x + 5} y={y + 5} width={Math.min(20, w * 0.35)} height={Math.min(20, h * 0.35)} />
        <ellipse cx={x + w - 12} cy={y + h - 12} rx="5" ry="7" />
      </g>
    );
  }

  if (furniture === "pool") {
    return (
      <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.42" pointerEvents="none">
        <rect x={x + 10} y={y + 8} width={w - 20} height={h - 16} />
        <path d={`M ${x + 18} ${cy - 4} Q ${cx} ${cy - 9} ${x + w - 18} ${cy - 4}`} />
        <path d={`M ${x + 18} ${cy + 5} Q ${cx} ${cy} ${x + w - 18} ${cy + 5}`} />
      </g>
    );
  }

  if (furniture === "balcony") {
    return (
      <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.35" pointerEvents="none">
        <line x1={x + 6} y1={y + 6} x2={x + w - 6} y2={y + 6} />
        <line x1={x + 6} y1={y + h - 6} x2={x + w - 6} y2={y + h - 6} />
      </g>
    );
  }

  return null;
}

function BlueprintSvg({
  rooms,
  activeRoomId,
  onSelect,
  compact = false,
  showFurniture = true,
  showZones = true,
  showSunlight = false,
  orientation = "O",
}) {
  const sunAngle =
    orientation === "O" ? -120 : orientation === "NO" ? -145 : orientation === "E" ? 18 : -90;

  return (
    <svg
      viewBox="0 -18 320 246"
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-full select-none"
      role="img"
      aria-label="Croquis esquemático de distribución del apartamento"
    >
      {showSunlight && !compact && (
        <g opacity="0.82" pointerEvents="none">
          <path
            d="M 18 10 Q 160 -10 302 10"
            fill="none"
            stroke="#7D7105"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <g transform={`translate(160, 8) rotate(${sunAngle + 90})`}>
            <circle cx="0" cy="-6" r="4" fill="#7D7105" />
            <line x1="0" y1="0" x2="0" y2="14" stroke="#7D7105" strokeWidth="1.2" />
            <polyline points="-3,10 0,14 3,10" fill="none" stroke="#7D7105" strokeWidth="1.2" />
          </g>
          <text
            x="160"
            y="-4"
            textAnchor="middle"
            fontSize="7"
            fontFamily="monospace"
            fill="#7D7105"
          >
            ATARDECER SOBRE EL PARANÁ ({orientation})
          </text>
        </g>
      )}

      <g>
        {rooms.map((room) => {
          const isSelected = !compact && activeRoomId === room.id;
          const isExterior = room.kind === "exterior";
          const zoneFill = showZones ? KIND_STYLES[room.kind]?.fill || "#F9F8F4" : "#F9F8F4";
          const fill = isSelected ? "#7D7105" : zoneFill;
          const stroke = isSelected ? "#FFFFFF" : "#121310";
          const cx = room.x + room.w / 2;
          const cy = room.y + room.h / 2;

          return (
            <g
              key={room.id}
              role={onSelect ? "button" : undefined}
              tabIndex={onSelect ? 0 : undefined}
              aria-label={onSelect ? `Seleccionar ${room.label}` : undefined}
              aria-pressed={onSelect ? isSelected : undefined}
              onClick={
                onSelect
                  ? (e) => {
                      e.stopPropagation();
                      onSelect(room.id);
                    }
                  : undefined
              }
              onPointerEnter={
                onSelect
                  ? (e) => {
                      if (e.pointerType === "mouse") onSelect(room.id);
                    }
                  : undefined
              }
              onKeyDown={
                onSelect
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onSelect(room.id);
                      }
                    }
                  : undefined
              }
              className={onSelect ? "cursor-pointer touch-manipulation outline-none" : undefined}
            >
              <rect
                x={room.x}
                y={room.y}
                width={room.w}
                height={room.h}
                fill={fill}
                stroke="#121310"
                strokeWidth={isExterior ? 1.4 : 2.1}
                strokeDasharray={isExterior ? "4 3" : undefined}
                pointerEvents="all"
              />

              {showFurniture && <RoomFurniture room={room} stroke={stroke} />}

              {!compact && (
                <text
                  x={cx}
                  y={cy + 3}
                  textAnchor="middle"
                  fontSize={room.w < 74 ? "7" : "8.2"}
                  fontFamily="monospace"
                  fontWeight={isSelected ? "700" : "600"}
                  fill={isSelected ? "#FFFFFF" : "#141512"}
                  pointerEvents="none"
                >
                  {room.label}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function UnitFloorplanPreview({ item }) {
  const rooms = item?.floorplan?.rooms || [];
  if (rooms.length === 0) return null;

  return (
    <div className="w-full h-full bg-white p-3 flex flex-col justify-between gap-1.5 text-left">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#55564E]">
        <span className="uppercase tracking-wider text-[#141512] font-semibold">
          Croquis · {rooms.length} sectores
        </span>
        <span>Río {item.floorplan.orientation}</span>
      </div>

      <div className="flex-1 min-h-0 overflow-hidden flex items-center justify-center py-0.5">
        <BlueprintSvg rooms={rooms} compact showFurniture showZones />
      </div>

      <div className="flex items-center justify-between pt-1.5 border-t border-[#E2E0D6] text-[10px] font-mono">
        <span className="text-[#55564E] truncate">{item.primaryMetric}</span>
        <span className="text-[var(--brand-accent)] font-semibold shrink-0 inline-flex items-center gap-1">
          <span>Ampliar</span>
          <PiArrowsOutSimpleLight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}

export default function UnitFloorplan({ item, onOpenPhoto }) {
  const floorplan = item?.floorplan;
  const rooms = floorplan?.rooms || [];
  const gallery = item?.gallery?.length ? item.gallery : [item?.image].filter(Boolean);

  const [activeRoomId, setActiveRoomId] = useState(rooms[0]?.id || "");
  const [showFurniture, setShowFurniture] = useState(true);
  const [showZones, setShowZones] = useState(true);
  const [showSunlight, setShowSunlight] = useState(true);
  const [zoom, setZoom] = useState(1);
  const chipRefs = useRef({});

  useEffect(() => {
    const activeChip = chipRefs.current[activeRoomId];
    if (
      activeChip &&
      activeChip.offsetParent !== null &&
      typeof activeChip.scrollIntoView === "function"
    ) {
      activeChip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeRoomId]);

  if (!floorplan || rooms.length === 0) return null;

  const activeRoom = rooms.find((room) => room.id === activeRoomId) || rooms[0];
  const photoIdx =
    typeof activeRoom?.photoIndex === "number" && gallery[activeRoom.photoIndex]
      ? activeRoom.photoIndex
      : 0;
  const activePhoto = gallery[photoIdx] || gallery[0];
  const isVerticalPhoto = activePhoto?.includes("_vertical_orig");

  const roomInquiryUrl = buildWhatsAppUrl(
    `Hola ${SITE_CONFIG.brandName}, estaba viendo la distribución de ${item.title} (${item.code}) y quisiera consultar detalles sobre: ${activeRoom.label}.`
  );

  return (
    <div className="bg-white border border-[#E2E0D6] rounded-2xl overflow-hidden w-full max-w-5xl mx-auto text-[#141512]">
      <div className="px-3.5 py-3 sm:px-5 sm:py-4 border-b border-[#E2E0D6] space-y-2.5 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-3 bg-[#F9F8F4]">
        <div className="flex flex-wrap items-center justify-between lg:justify-start gap-2 text-xs text-[#55564E]">
          <span className="font-semibold text-[#141512]">{floorplan.scaleLabel}</span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded-md bg-white border border-[#E2E0D6]">
            <PiCompassLight className="w-3.5 h-3.5 text-[var(--brand-accent)] shrink-0" />
            <span>Paraná {floorplan.orientation}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 text-xs overflow-x-auto no-scrollbar pb-0.5 lg:pb-0">
          <button
            type="button"
            onClick={() => setShowFurniture((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showFurniture
                ? "bg-[#121310] text-white border-[#121310]"
                : "bg-white text-[#55564E] border-[#E2E0D6] hover:text-[#141512]"
            }`}
          >
            <PiArmchairLight className="w-3.5 h-3.5 shrink-0" />
            <span>Mobiliario</span>
          </button>

          <button
            type="button"
            onClick={() => setShowZones((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showZones
                ? "bg-[#121310] text-white border-[#121310]"
                : "bg-white text-[#55564E] border-[#E2E0D6] hover:text-[#141512]"
            }`}
          >
            <PiPaletteLight className="w-3.5 h-3.5 shrink-0" />
            <span>Sectores</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSunlight((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              showSunlight
                ? "bg-[#121310] text-white border-[#121310]"
                : "bg-white text-[#55564E] border-[#E2E0D6] hover:text-[#141512]"
            }`}
          >
            <PiSunLight className="w-3.5 h-3.5 shrink-0" />
            <span>Atardecer</span>
          </button>

          <div className="hidden sm:inline-flex rounded-lg overflow-hidden border border-[#E2E0D6] bg-white shrink-0">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              aria-label="Alejar croquis"
              className="p-1.5 hover:bg-[#F9F8F4] text-[#141512] cursor-pointer"
            >
              <PiMagnifyingGlassMinusLight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="px-2 py-1 text-[11px] font-mono border-x border-[#E2E0D6] hover:bg-[#F9F8F4] cursor-pointer tabular-nums"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
              aria-label="Acercar croquis"
              className="p-1.5 hover:bg-[#F9F8F4] text-[#141512] cursor-pointer"
            >
              <PiMagnifyingGlassPlusLight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E0D6]">
        <div className="lg:col-span-8 flex flex-col bg-white">
          <div
            className={`flex-1 min-h-[210px] sm:min-h-[340px] flex items-center justify-center p-3 sm:p-7 ${
              zoom > 1 ? "overflow-auto" : "overflow-hidden"
            }`}
          >
            <div
              className="relative aspect-[320/246] mx-auto shrink-0 transition-[width,max-width] duration-300 ease-editorial"
              style={{
                width: `${Math.round(zoom * 100)}%`,
                maxWidth: `${Math.round(540 * zoom)}px`,
              }}
            >
              <BlueprintSvg
                rooms={rooms}
                activeRoomId={activeRoom?.id}
                onSelect={setActiveRoomId}
                showFurniture={showFurniture}
                showZones={showZones}
                showSunlight={showSunlight}
                orientation={floorplan.orientation}
              />
            </div>
          </div>

          <div className="lg:hidden px-3 py-2.5 border-t border-[#E2E0D6] bg-[#F9F8F4] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {rooms.map((room) => {
              const active = activeRoom?.id === room.id;
              return (
                <button
                  key={room.id}
                  ref={(el) => {
                    chipRefs.current[room.id] = el;
                  }}
                  type="button"
                  onClick={() => setActiveRoomId(room.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer touch-manipulation ${
                    active
                      ? "bg-[#121310] text-white border-[#121310]"
                      : "bg-white text-[#141512] border-[#E2E0D6]"
                  }`}
                >
                  {room.label}
                </button>
              );
            })}
          </div>

          <p className="hidden lg:block px-4 py-2.5 border-t border-[#E2E0D6] bg-[#F9F8F4] text-[11px] text-[#55564E] leading-relaxed">
            Croquis esquemático orientativo de distribución. Seleccioná cualquier sector para ver su fotografía real y consultar detalles.
          </p>
        </div>

        <div className="lg:col-span-4 p-4 sm:p-5 md:p-6 flex flex-col justify-between gap-4 sm:gap-5 bg-[#F9F8F4]">
          <div className="space-y-4">
            {activePhoto && (
              <div className="grid grid-cols-12 lg:grid-cols-1 gap-3.5 items-center lg:items-stretch">
                <div
                  className={`col-span-5 lg:col-span-1 relative aspect-[4/3] lg:aspect-[16/10] rounded-xl overflow-hidden ${
                    isVerticalPhoto ? "bg-[#121310]" : "bg-[#E2E0D6]"
                  }`}
                >
                  <Image
                    src={activePhoto}
                    alt={`${item.title} - ${activeRoom.label}`}
                    fill
                    quality={80}
                    className={isVerticalPhoto ? "object-contain" : "object-cover"}
                    sizes="(max-width: 1024px) 40vw, 320px"
                  />
                  {onOpenPhoto && (
                    <button
                      type="button"
                      onClick={() => onOpenPhoto(photoIdx)}
                      className="absolute bottom-1.5 right-1.5 px-2 py-1 rounded-lg bg-[#121310]/85 hover:bg-[var(--brand-accent)] text-white text-[10px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      <PiArrowsOutSimpleLight className="w-3 h-3" />
                      <span>Ver</span>
                    </button>
                  )}
                </div>

                <div className="col-span-7 lg:col-span-1 space-y-1">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-[var(--brand-accent)] font-semibold">
                    {KIND_STYLES[activeRoom.kind]?.label || "Sector"}
                  </span>
                  <h4 className="text-base lg:text-lg font-semibold text-[#141512] leading-snug">
                    {activeRoom.label}
                  </h4>
                  <p className="text-xs text-[#55564E] leading-relaxed">{activeRoom.detail}</p>
                </div>
              </div>
            )}

            <div className="hidden lg:block divide-y divide-[#E2E0D6] border border-[#E2E0D6] rounded-xl overflow-hidden max-h-44 overflow-y-auto bg-white">
              {rooms.map((room) => {
                const active = activeRoom?.id === room.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveRoomId(room.id)}
                    className={`w-full py-2 px-3 flex items-center justify-between gap-2 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? "bg-[#121310] text-white font-semibold"
                        : "text-[#141512] hover:bg-[#F9F8F4]"
                    }`}
                  >
                    <span className="truncate">{room.label}</span>
                    <span
                      className={`font-mono text-[10px] shrink-0 ${
                        active ? "text-white/80" : "text-[#55564E]"
                      }`}
                    >
                      {KIND_STYLES[room.kind]?.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <a
              href={roomInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.98] text-white text-xs font-semibold text-center inline-flex items-center justify-center gap-2 transition-all"
            >
              <PiWhatsappLogoLight className="w-4 h-4 shrink-0" />
              <span className="truncate">Consultar por {activeRoom.label}</span>
            </a>
            <p className="hidden sm:block text-[11px] text-[#55564E] leading-relaxed">
              Atención directa por sus dueños en {SITE_CONFIG.addressDisplay}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
