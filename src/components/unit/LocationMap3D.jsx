"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  PiArrowUpRight,
  PiCarLight,
  PiCheckLight,
  PiCopySimpleLight,
  PiCrosshairLight,
  PiCubeLight,
  PiMapPinLight,
  PiNavigationArrowLight,
  PiSpinnerGapLight,
  PiSquareLight,
  PiWhatsappLogoLight,
} from "react-icons/pi";
import {
  ARRIVAL_ORIGINS,
  SITE_CONFIG,
  buildDirectionsUrl,
  buildWazeUrl,
  buildWhatsAppUrl,
} from "@/data/apartments";

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
const HOTEL_LNG_LAT = [SITE_CONFIG.complexCoords.lng, SITE_CONFIG.complexCoords.lat];
const ROUTE_SOURCE_ID = "ogaraity-real-route";
const ROUTE_CASING_LAYER_ID = "ogaraity-real-route-casing";
const ROUTE_LINE_LAYER_ID = "ogaraity-real-route-line";

function formatDuration(seconds) {
  const totalMin = Math.max(1, Math.round(seconds / 60));
  if (totalMin < 60) return `${totalMin} min`;
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  return mins > 0 ? `${hrs} h ${mins} min` : `${hrs} h`;
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters / 10) * 10} m`;
  return `${(meters / 1000).toFixed(1)} km`;
}

function translateStep(step) {
  const type = step?.maneuver?.type || "";
  const mod = step?.maneuver?.modifier || "";
  const road = step?.name ? step.name.trim() : "";

  if (type === "arrive") {
    return "Llegada a Apart Ogaraity Hotel (Av. Millán Medina 7410)";
  }
  if (type === "depart") {
    return road ? `Salir por ${road}` : "Iniciar recorrido hacia Goya";
  }
  if (type === "roundabout" || type === "rotary") {
    return road ? `En la rotonda, tomar ${road}` : "Cruzar la rotonda";
  }
  if (type === "exit roundabout" || type === "exit rotary") {
    return null;
  }

  const dirMap = {
    left: "Girar a la izquierda",
    "slight left": "Mantenerse a la izquierda",
    "sharp left": "Girar cerrado a la izquierda",
    right: "Girar a la derecha",
    "slight right": "Mantenerse a la derecha",
    "sharp right": "Girar cerrado a la derecha",
    straight: "Continuar derecho",
    uturn: "Retomar en U",
  };

  if (type === "new name" || type === "continue") {
    return road ? `Continuar por ${road}` : null;
  }

  const action = dirMap[mod] || "Seguir";
  if (road) return `${action} hacia ${road}`;
  return type === "turn" ? `${action} siguiendo el acceso costero` : null;
}

function parseOsrmSteps(steps = []) {
  const list = [];
  for (const step of steps) {
    const label = translateStep(step);
    if (!label) continue;
    const prev = list[list.length - 1];
    if (prev && prev.label === label) {
      prev.distanceMeters += step.distance || 0;
      continue;
    }
    list.push({
      label,
      distanceMeters: step.distance || 0,
      isArrive: step?.maneuver?.type === "arrive",
    });
  }
  return list;
}

function createDestinationMarkerEl() {
  const wrap = document.createElement("button");
  wrap.type = "button";
  wrap.title = "Apart Ogaraity Hotel - Av. Millán Medina 7410";
  wrap.setAttribute("aria-label", "Ubicación de Apart Ogaraity Hotel");
  wrap.style.cursor = "pointer";
  wrap.style.background = "transparent";
  wrap.style.border = "0";
  wrap.style.padding = "0";
  wrap.style.position = "relative";
  wrap.style.width = "32px";
  wrap.style.height = "32px";
  wrap.style.display = "flex";
  wrap.style.alignItems = "center";
  wrap.style.justifyContent = "center";

  const halo = document.createElement("span");
  halo.style.position = "absolute";
  halo.style.inset = "-4px";
  halo.style.borderRadius = "9999px";
  halo.style.background = "rgba(176, 160, 8, 0.28)";

  const circle = document.createElement("span");
  circle.style.position = "relative";
  circle.style.width = "26px";
  circle.style.height = "26px";
  circle.style.borderRadius = "9999px";
  circle.style.background = "#7D7105";
  circle.style.border = "3px solid #FFFFFF";
  circle.style.boxShadow = "0 4px 12px rgba(11, 17, 32, 0.35)";
  circle.style.display = "flex";
  circle.style.alignItems = "center";
  circle.style.justifyContent = "center";

  const dot = document.createElement("span");
  dot.style.width = "7px";
  dot.style.height = "7px";
  dot.style.borderRadius = "9999px";
  dot.style.background = "#FFFFFF";

  circle.appendChild(dot);
  wrap.appendChild(halo);
  wrap.appendChild(circle);
  return wrap;
}

function createOriginMarkerEl() {
  const el = document.createElement("div");
  el.title = "Punto de partida seleccionado";
  el.style.width = "24px";
  el.style.height = "24px";
  el.style.borderRadius = "9999px";
  el.style.background = "#121310";
  el.style.color = "#FFFFFF";
  el.style.border = "2.5px solid #FFFFFF";
  el.style.boxShadow = "0 3px 10px rgba(18, 19, 16, 0.32)";
  el.style.display = "flex";
  el.style.alignItems = "center";
  el.style.justifyContent = "center";
  el.style.fontFamily = "var(--font-jetbrains), monospace";
  el.style.fontSize = "11px";
  el.style.fontWeight = "700";
  el.textContent = "A";
  return el;
}

export default function LocationMap3D({ compact = false }) {
  const [activeOrigin, setActiveOrigin] = useState(ARRIVAL_ORIGINS[0]);
  const [routeData, setRouteData] = useState(null);
  const [routeLoading, setRouteLoading] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState("");
  const [is3D, setIs3D] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const maplibreglRef = useRef(null);
  const originMarkerRef = useRef(null);
  const routeCacheRef = useRef(new Map());
  const latestRouteRef = useRef(null);

  const applyRouteToMap = useCallback((route, originCoords, instant = false) => {
    const map = mapRef.current;
    const ml = maplibreglRef.current;
    if (!map || !ml) return;

    if (originCoords) {
      if (!originMarkerRef.current) {
        originMarkerRef.current = new ml.Marker({
          element: createOriginMarkerEl(),
          anchor: "center",
        })
          .setLngLat([originCoords.lng, originCoords.lat])
          .addTo(map);
      } else {
        originMarkerRef.current.setLngLat([originCoords.lng, originCoords.lat]);
      }
    }

    const source = map.getSource(ROUTE_SOURCE_ID);
    if (source && route?.geometry) {
      source.setData({
        type: "FeatureCollection",
        features: [{ type: "Feature", geometry: route.geometry, properties: {} }],
      });
    }

    const coords = route?.geometry?.coordinates;
    if (coords && coords.length > 1) {
      const bounds = new ml.LngLatBounds();
      coords.forEach((pt) => bounds.extend(pt));
      const pad = (containerRef.current?.clientWidth || 720) < 500 ? 44 : 64;
      map.fitBounds(bounds, {
        padding: { top: pad, right: pad, bottom: pad, left: pad },
        maxZoom: 14.5,
        duration: instant ? 0 : 750,
      });
    }
  }, []);

  const fetchRealRoute = useCallback(
    async (origin, instantFit = false) => {
      if (!origin?.coords) return;
      const cacheKey = `${origin.coords.lng.toFixed(5)},${origin.coords.lat.toFixed(5)}`;

      if (routeCacheRef.current.has(cacheKey)) {
        const cached = routeCacheRef.current.get(cacheKey);
        latestRouteRef.current = { route: cached, origin };
        setRouteData(cached);
        applyRouteToMap(cached, origin.coords, instantFit);
        return;
      }

      setRouteLoading(true);
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${origin.coords.lng},${origin.coords.lat};${SITE_CONFIG.complexCoords.lng},${SITE_CONFIG.complexCoords.lat}?overview=full&geometries=geojson&steps=true`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("OSRM error");
        const json = await res.json();
        const first = json?.routes?.[0];
        if (!first?.geometry) throw new Error("No route");

        const parsed = {
          geometry: first.geometry,
          distanceMeters: first.distance,
          durationSeconds: first.duration,
          steps: parseOsrmSteps(first.legs?.[0]?.steps || []),
        };

        routeCacheRef.current.set(cacheKey, parsed);
        latestRouteRef.current = { route: parsed, origin };
        setRouteData(parsed);
        applyRouteToMap(parsed, origin.coords, instantFit);
      } catch {
        setRouteData(null);
      } finally {
        setRouteLoading(false);
      }
    },
    [applyRouteToMap]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let map = null;
    let resizeObserver = null;
    let rafId = 0;

    import("maplibre-gl")
      .then((maplibregl) => {
        if (cancelled) return;
        maplibreglRef.current = maplibregl;

        if (typeof maplibregl.setWorkerUrl === "function") {
          maplibregl.setWorkerUrl(`${window.location.origin}/maplibre-gl-worker.js`);
        }

        map = new maplibregl.Map({
          container,
          style: MAP_STYLE_URL,
          center: HOTEL_LNG_LAT,
          zoom: 12.4,
          pitch: 0,
          bearing: 0,
          maxPitch: 55,
          cooperativeGestures: true,
          scrollZoom: true,
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": "Usá Ctrl + rueda para hacer zoom",
            "CooperativeGesturesHandler.MacHelpText": "Usá Cmd + rueda para hacer zoom",
            "CooperativeGesturesHandler.MobileHelpText": "Usá dos dedos para mover el mapa",
          },
        });

        mapRef.current = map;
        map.addControl(new maplibregl.NavigationControl({ visualizePitch: false }), "top-right");

        const markLoaded = () => {
          if (cancelled || !map) return;
          map.resize();
          setMapReady(true);
        };

        map.on("style.load", () => {
          if (cancelled || !map) return;
          if (map.getLayer("building-3d")) {
            map.setLayoutProperty("building-3d", "visibility", "none");
          }

          if (!map.getSource(ROUTE_SOURCE_ID)) {
            map.addSource(ROUTE_SOURCE_ID, {
              type: "geojson",
              data: { type: "FeatureCollection", features: [] },
            });
          }

          if (!map.getLayer(ROUTE_CASING_LAYER_ID)) {
            map.addLayer({
              id: ROUTE_CASING_LAYER_ID,
              type: "line",
              source: ROUTE_SOURCE_ID,
              layout: { "line-join": "round", "line-cap": "round" },
              paint: {
                "line-color": "#FFFFFF",
                "line-width": 8,
                "line-opacity": 0.92,
              },
            });
          }

          if (!map.getLayer(ROUTE_LINE_LAYER_ID)) {
            map.addLayer({
              id: ROUTE_LINE_LAYER_ID,
              type: "line",
              source: ROUTE_SOURCE_ID,
              layout: { "line-join": "round", "line-cap": "round" },
              paint: {
                "line-color": "#7D7105",
                "line-width": 4.5,
                "line-opacity": 0.96,
              },
            });
          }

          map.resize();

          if (latestRouteRef.current?.route) {
            applyRouteToMap(
              latestRouteRef.current.route,
              latestRouteRef.current.origin.coords,
              true
            );
          }
        });

        map.on("load", markLoaded);
        map.once("idle", markLoaded);

        rafId = requestAnimationFrame(() => {
          if (map) map.resize();
        });

        const destEl = createDestinationMarkerEl();
        destEl.addEventListener("click", () => {
          map.flyTo({ center: HOTEL_LNG_LAT, zoom: 15.4, duration: 750, essential: true });
        });

        new maplibregl.Marker({ element: destEl, anchor: "center" })
          .setLngLat(HOTEL_LNG_LAT)
          .addTo(map);

        resizeObserver = new ResizeObserver(() => {
          if (map) map.resize();
        });
        resizeObserver.observe(container);
      })
      .catch(() => {
        if (!cancelled) setMapError(true);
      });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      if (originMarkerRef.current) {
        originMarkerRef.current.remove();
        originMarkerRef.current = null;
      }
      if (map) map.remove();
      mapRef.current = null;
    };
  }, [applyRouteToMap]);

  const mapReadyRef = useRef(false);

  useEffect(() => {
    mapReadyRef.current = mapReady;
  }, [mapReady]);

  useEffect(() => {
    fetchRealRoute(activeOrigin, !mapReadyRef.current);
  }, [activeOrigin, fetchRealRoute]);

  const handleUseMyLocation = () => {
    setGpsError("");
    if (typeof window === "undefined" || !navigator?.geolocation) {
      setGpsError("Tu navegador no permite obtener la ubicación automática.");
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsLoading(false);
        const userOrigin = {
          id: "gps",
          label: "Mi ubicación",
          fullName: "Tu ubicación actual (GPS)",
          hint: "Ruta vehicular calculada en vivo por rutas y calles reales hasta Puerto Boca.",
          coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
        };
        setActiveOrigin(userOrigin);
      },
      () => {
        setGpsLoading(false);
        setGpsError("No se pudo acceder al GPS. Podés elegir uno de los accesos de Goya abajo.");
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 60000 }
    );
  };

  const handleToggle3D = () => {
    const next3D = !is3D;
    setIs3D(next3D);
    const map = mapRef.current;
    if (!map) return;

    if (map.getLayer("building-3d")) {
      map.setLayoutProperty("building-3d", "visibility", next3D ? "visible" : "none");
    }

    map.easeTo({
      pitch: next3D ? 44 : 0,
      bearing: next3D ? -12 : 0,
      duration: 550,
    });
  };

  const handleFocusHotel = () => {
    const map = mapRef.current;
    if (!map) return;
    map.flyTo({ center: HOTEL_LNG_LAT, zoom: 15.4, pitch: is3D ? 44 : 0, duration: 750 });
  };

  const handleFitRoute = () => {
    if (latestRouteRef.current?.route) {
      applyRouteToMap(latestRouteRef.current.route, activeOrigin.coords, false);
    } else {
      handleFocusHotel();
    }
  };

  const handleCopyAddress = async () => {
    if (typeof window === "undefined" || !navigator?.clipboard) return;
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.addressDisplay);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  const googleMapsDirectionsUrl =
    activeOrigin.id === "gps"
      ? buildDirectionsUrl()
      : buildDirectionsUrl(activeOrigin.coords);
  const wazeUrl = buildWazeUrl();
  const whatsappPinUrl = buildWhatsAppUrl(
    `Hola ${SITE_CONFIG.brandName}, me podrían compartir la ubicación de Google Maps para llegar a Av. Millán Medina 7410?`
  );

  const displayTime = routeData
    ? formatDuration(routeData.durationSeconds)
    : activeOrigin.fallbackMin
      ? `${activeOrigin.fallbackMin} min`
      : "...";
  const displayDist = routeData
    ? formatDistance(routeData.distanceMeters)
    : activeOrigin.fallbackKm
      ? `${activeOrigin.fallbackKm} km`
      : "";

  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2E0D6] bg-white shadow-[0_10px_30px_rgba(20,21,18,0.06)]">
      <div className="px-4 py-3 sm:px-5 border-b border-[#E2E0D6] flex flex-wrap items-center justify-between gap-3 bg-[#F9F8F4]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#141512]">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--brand-accent)] inline-block shrink-0" />
            <span>{SITE_CONFIG.addressDisplay}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#55564E]">
            <span className="w-4 h-4 rounded-full bg-[#121310] text-white font-mono text-[9px] font-bold inline-flex items-center justify-center">
              A
            </span>
            <span>Punto de partida</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFitRoute}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E0D6] bg-white hover:border-[#121310] text-xs font-medium text-[#141512] transition-colors cursor-pointer"
          >
            <PiCarLight className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
            <span>Ver ruta</span>
          </button>

          <button
            type="button"
            onClick={handleFocusHotel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E2E0D6] bg-white hover:border-[#121310] text-xs font-medium text-[#141512] transition-colors cursor-pointer"
          >
            <PiMapPinLight className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
            <span>Ver apart</span>
          </button>

          <button
            type="button"
            onClick={handleToggle3D}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-colors cursor-pointer ${
              is3D
                ? "bg-[#121310] text-white border-[#121310]"
                : "bg-white text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
            }`}
          >
            {is3D ? (
              <>
                <PiSquareLight className="w-3.5 h-3.5" />
                <span>2D</span>
              </>
            ) : (
              <>
                <PiCubeLight className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                <span>3D</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#E2E0D6]">
        <div
          className={`lg:col-span-7 relative w-full bg-[#F1EFE8] overflow-hidden ${
            compact ? "h-[260px] sm:h-[400px]" : "h-[280px] sm:h-[420px] lg:h-[540px]"
          }`}
        >
          {mapError ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-3">
              <p className="text-sm text-[#141512]">
                No se pudo iniciar el mapa interactivo en este navegador.
              </p>
              <a
                href={buildDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#121310] text-white text-xs font-semibold"
              >
                Abrir indicaciones en Google Maps
              </a>
            </div>
          ) : (
            <>
              <div ref={containerRef} className="w-full h-full" />

              <div
                aria-live="polite"
                aria-hidden={mapReady}
                className={`absolute inset-0 z-20 flex flex-col items-center justify-center gap-2.5 bg-[#F1EFE8] transition-opacity duration-500 ease-editorial ${
                  mapReady ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
              >
                <PiSpinnerGapLight className="w-6 h-6 text-[var(--brand-accent)] animate-spin" />
                <p className="text-xs font-medium text-[#141512]">Cargando mapa de rutas...</p>
              </div>

              <div
                className={`pointer-events-none absolute bottom-3 left-3 z-10 px-3 py-2 rounded-xl bg-white/[0.96] border border-[#E2E0D6] shadow-sm flex items-center gap-2.5 text-xs transition-opacity duration-300 ${
                  mapReady ? "opacity-100" : "opacity-0"
                }`}
              >
                {routeLoading ? (
                  <PiSpinnerGapLight className="w-4 h-4 text-[var(--brand-accent)] animate-spin shrink-0" />
                ) : (
                  <PiCarLight className="w-4 h-4 text-[var(--brand-accent)] shrink-0" />
                )}
                <span className="font-semibold text-[#141512] tabular-nums">{displayTime}</span>
                {displayDist && (
                  <>
                    <span className="text-[#C7C4B8]">·</span>
                    <span className="font-mono text-[#55564E] tabular-nums">{displayDist}</span>
                  </>
                )}
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5 bg-[#F9F8F4]">
          <div className="space-y-4">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#141512]">¿Desde dónde venís?</p>
                <span className="text-[11px] font-mono text-[#55564E]">Ruta vehicular real</span>
              </div>

              <button
                type="button"
                onClick={handleUseMyLocation}
                disabled={gpsLoading}
                className={`w-full py-2.5 px-3.5 rounded-xl border text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  activeOrigin.id === "gps"
                    ? "bg-[#121310] text-white border-[#121310]"
                    : "bg-white text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
                }`}
              >
                {gpsLoading ? (
                  <PiSpinnerGapLight className="w-4 h-4 animate-spin" />
                ) : (
                  <PiCrosshairLight className="w-4 h-4 text-[var(--brand-accent)]" />
                )}
                <span>
                  {gpsLoading
                    ? "Buscando tu ubicación..."
                    : activeOrigin.id === "gps"
                      ? "Usando tu ubicación actual (GPS)"
                      : "Calcular ruta desde mi ubicación"}
                </span>
              </button>

              {gpsError && <p className="text-[11px] text-amber-800">{gpsError}</p>}

              <div className="grid grid-cols-2 gap-2">
                {ARRIVAL_ORIGINS.map((origin) => {
                  const selected = activeOrigin.id === origin.id;
                  return (
                    <button
                      key={origin.id}
                      type="button"
                      onClick={() => {
                        setGpsError("");
                        setActiveOrigin(origin);
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border text-left transition-colors cursor-pointer truncate ${
                        selected
                          ? "bg-[#121310] text-white border-[#121310]"
                          : "bg-white text-[#141512] border-[#E2E0D6] hover:border-[#121310]"
                      }`}
                    >
                      {origin.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E0D6] bg-white p-4 space-y-3">
              <div className="flex items-start justify-between gap-3 border-b border-[#E2E0D6]/70 pb-3">
                <div className="min-w-0">
                  <span className="text-[11px] text-[#55564E] block">Recorrido seleccionado</span>
                  <h3 className="text-sm font-semibold text-[#141512] leading-snug">
                    {activeOrigin.fullName}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-base font-semibold text-[#141512] block leading-none tabular-nums">
                    {displayTime}
                  </span>
                  {displayDist && (
                    <span className="text-[11px] font-mono text-[#55564E] tabular-nums">
                      {displayDist}
                    </span>
                  )}
                </div>
              </div>

              <div className="h-[116px] sm:h-[152px] overflow-y-auto pr-1">
                {routeData?.steps?.length > 0 ? (
                  <ol className="space-y-2 text-xs text-[#55564E]">
                    {routeData.steps.map((step, idx) => (
                      <li
                        key={`${step.label}-${idx}`}
                        className="flex items-start justify-between gap-3"
                      >
                        <span className="flex items-start gap-2 min-w-0">
                          <span
                            className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${
                              step.isArrive ? "bg-[var(--brand-accent)]" : "bg-[#B5B2A6]"
                            }`}
                          />
                          <span className={step.isArrive ? "font-semibold text-[#141512]" : ""}>
                            {step.label}
                          </span>
                        </span>
                        {!step.isArrive && step.distanceMeters >= 80 && (
                          <span className="font-mono text-[10px] text-[#55564E]/80 shrink-0 tabular-nums">
                            {formatDistance(step.distanceMeters)}
                          </span>
                        )}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="text-xs text-[#55564E] leading-relaxed">{activeOrigin.hint}</p>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-[#E2E0D6]">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3.5 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <PiNavigationArrowLight className="w-4 h-4 shrink-0" />
                <span>Google Maps</span>
                <PiArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href={wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3.5 rounded-xl bg-[#121310] hover:bg-[#242621] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <PiCarLight className="w-4 h-4 shrink-0" />
                <span>Abrir en Waze</span>
                <PiArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 text-[#55564E] hover:text-[#141512] font-medium cursor-pointer transition-colors"
              >
                {copiedAddress ? (
                  <>
                    <PiCheckLight className="w-3.5 h-3.5 text-[var(--brand-accent)]" />
                    <span className="text-[#141512]">Dirección copiada</span>
                  </>
                ) : (
                  <>
                    <PiCopySimpleLight className="w-3.5 h-3.5" />
                    <span>Copiar dirección</span>
                  </>
                )}
              </button>

              <a
                href={whatsappPinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--brand-accent)] font-semibold hover:underline"
              >
                <PiWhatsappLogoLight className="w-3.5 h-3.5" />
                <span>Pedir ubicación por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
