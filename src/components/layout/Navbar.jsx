"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PiListLight,
  PiStarFill,
  PiWhatsappLogoLight,
  PiXLight,
} from "react-icons/pi";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/apartments";

const TRACKED_SECTIONS = ["predio", "ubicacion"];

function getNavLinks(pathname, activeHash) {
  const isHome = pathname === "/";
  const isBooking = pathname.startsWith("/reservas");
  const isCatalogPath = pathname.startsWith("/apartamentos");
  const isUnitDetail = !isHome && !isBooking && !isCatalogPath;

  return [
    {
      label: "Apartamentos",
      href: "/apartamentos",
      hash: "",
      active: isCatalogPath || isUnitDetail,
    },
    {
      label: "El predio",
      href: "/#predio",
      hash: "predio",
      active: isHome && activeHash === "predio",
    },
    {
      label: "Cómo llegar",
      href: "/#ubicacion",
      hash: "ubicacion",
      active: isHome && activeHash === "ubicacion",
    },
    {
      label: "Tarifa directa",
      href: "/reservas",
      hash: "",
      active: isBooking,
    },
  ];
}

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");
  const [routeTick, setRouteTick] = useState(0);
  const pendingHashRef = useRef("");
  const lockSpyUntilRef = useRef(0);

  useEffect(() => {
    setMenuOpen(false);
    setRouteTick((prev) => prev + 1);

    if (pathname !== "/") {
      pendingHashRef.current = "";
      setActiveHash("");
      return;
    }

    const fromUrl = window.location.hash.replace(/^#/, "");
    const resolvedHash = pendingHashRef.current || fromUrl;
    pendingHashRef.current = "";

    if (TRACKED_SECTIONS.includes(resolvedHash)) {
      lockSpyUntilRef.current = Date.now() + 900;
      setActiveHash(resolvedHash);
      requestAnimationFrame(() => {
        const el = document.getElementById(resolvedHash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      setActiveHash("");
    }
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const syncFromHash = () => {
      const h = window.location.hash.replace(/^#/, "");
      if (TRACKED_SECTIONS.includes(h)) {
        lockSpyUntilRef.current = Date.now() + 750;
        setActiveHash(h);
      } else {
        setActiveHash("");
      }
    };

    window.addEventListener("hashchange", syncFromHash);

    const visibleMap = new Map();
    const sectionNodes = TRACKED_SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const heroSentinel = document.getElementById("hero-end-sentinel");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        if (Date.now() < lockSpyUntilRef.current) return;

        const current = TRACKED_SECTIONS.find((id) => visibleMap.get(id));
        if (current) {
          setActiveHash(current);
        } else if (heroSentinel && heroSentinel.getBoundingClientRect().top > 0) {
          setActiveHash("");
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );

    sectionNodes.forEach((node) => observer.observe(node));
    if (heroSentinel) observer.observe(heroSentinel);

    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      observer.disconnect();
    };
  }, [pathname]);

  const navLinks = getNavLinks(pathname, activeHash);

  const whatsappUrl = buildWhatsAppUrl(
    `Hola ${SITE_CONFIG.brandName}, quisiera consultar disponibilidad y tarifa directa frente al Paraná.`
  );

  const handleNavClick = (e, link) => {
    setMenuOpen(false);
    if (link.hash) {
      lockSpyUntilRef.current = Date.now() + 900;
      if (pathname === "/") {
        const target = document.getElementById(link.hash);
        if (target) {
          e.preventDefault();
          setActiveHash(link.hash);
          setRouteTick((prev) => prev + 1);
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `/#${link.hash}`);
        }
      } else {
        pendingHashRef.current = link.hash;
        setActiveHash(link.hash);
      }
    } else {
      pendingHashRef.current = "";
      setActiveHash("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121310]/[0.97] text-white border-b border-white/10">
      <nav
        aria-label="Navegación principal"
        className="max-w-7xl mx-auto px-4 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-4"
      >
        <Link
          href="/"
          onClick={(e) => {
            setMenuOpen(false);
            pendingHashRef.current = "";
            setActiveHash("");
            if (pathname === "/") {
              e.preventDefault();
              lockSpyUntilRef.current = Date.now() + 750;
              window.history.replaceState(null, "", "/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-3 min-w-0 shrink-0 group"
        >
          <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 ease-editorial group-hover:scale-105">
            <Image
              src={SITE_CONFIG.logoUrl}
              alt={SITE_CONFIG.brandName}
              fill
              priority
              quality={80}
              className="object-contain"
              sizes="44px"
            />
          </div>
          <div className="min-w-0">
            <span className="font-semibold tracking-tight text-sm md:text-base block leading-none text-white truncate transition-colors duration-200 group-hover:text-[#F5F3DC]">
              {SITE_CONFIG.brandName}
            </span>
            <span className="text-[11px] sm:text-xs text-[#D5D3C8] flex items-center gap-1 mt-1 whitespace-nowrap">
              <PiStarFill className="w-3 h-3 text-[#C2B117] shrink-0" />
              <span>{SITE_CONFIG.googleRating} en Maps · Reserva Directa</span>
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm shrink-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={`relative whitespace-nowrap py-1.5 transition-colors duration-200 active:scale-[0.97] after:content-[''] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:bg-[#C2B117] after:origin-left after:transition-transform after:duration-300 after:ease-editorial ${
                link.active
                  ? "text-white font-semibold after:scale-x-100"
                  : "text-[#D5D3C8] hover:text-white after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] active:scale-[0.97] text-white text-xs font-semibold transition-all duration-200 whitespace-nowrap"
          >
            <PiWhatsappLogoLight className="w-4 h-4 shrink-0" />
            <span className="hidden min-[380px]:inline">{SITE_CONFIG.primaryCtaLabel}</span>
            <span className="min-[380px]:hidden">Reservar</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 active:scale-[0.95] text-white transition-all duration-200 cursor-pointer"
          >
            {menuOpen ? <PiXLight className="w-5 h-5" /> : <PiListLight className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-editorial ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/10 bg-[#171814] px-4 py-3 space-y-1">
            <Link
              href="/"
              onClick={() => {
                setMenuOpen(false);
                pendingHashRef.current = "";
                setActiveHash("");
              }}
              className={`block px-3 py-2.5 rounded-xl text-sm transition-colors ${
                pathname === "/" && !activeHash
                  ? "bg-white/10 text-white font-semibold"
                  : "text-[#D5D3C8] hover:text-white"
              }`}
            >
              Portada
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link)}
                className={`block px-3 py-2.5 rounded-xl text-sm transition-colors ${
                  link.active
                    ? "bg-white/10 text-white font-semibold"
                    : "text-[#D5D3C8] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {routeTick > 1 && (
        <div
          key={routeTick}
          aria-hidden="true"
          className="og-route-bar absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#7D7105] via-[#C2B117] to-[#F5F3DC] pointer-events-none"
        />
      )}
    </header>
  );
}
