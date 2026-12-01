"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PiPauseLight, PiPlayLight } from "react-icons/pi";

export default function HeroMedia({ poster, desktopSrc = "", mobileSrc = "", alt }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const userPausedRef = useRef(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const hasVideo = Boolean(desktopSrc || mobileSrc);

  useEffect(() => {
    if (!hasVideo) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    if (prefersReducedMotion || saveData) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    setVideoSrc(isMobile ? mobileSrc || desktopSrc : desktopSrc || mobileSrc);
  }, [hasVideo, desktopSrc, mobileSrc]);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !videoSrc || !container) return;

    video.muted = true;
    const playSafe = () => {
      if (userPausedRef.current) return;
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {});
      }
    };

    playSafe();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          playSafe();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [videoSrc]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      userPausedRef.current = true;
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#121310]">
      <Image
        src={poster}
        alt={alt}
        fill
        priority
        quality={85}
        className="object-cover object-center"
        sizes="100vw"
      />

      {videoSrc && (
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setIsReady(true)}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-editorial ${
            isReady ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      <button
        type="button"
        onClick={togglePlayback}
        title={isPaused ? "Reproducir video" : "Pausar video"}
        aria-label={isPaused ? "Reproducir video de portada" : "Pausar video de portada"}
        aria-hidden={!videoSrc || !isReady}
        tabIndex={videoSrc && isReady ? 0 : -1}
        className={`hidden md:inline-flex items-center justify-center w-9 h-9 rounded-xl absolute bottom-5 right-5 z-20 bg-[#121310]/65 hover:bg-[#121310]/90 border border-white/20 text-white transition-opacity duration-500 cursor-pointer ${
          videoSrc && isReady ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {isPaused ? <PiPlayLight className="w-4 h-4" /> : <PiPauseLight className="w-4 h-4" />}
      </button>
    </div>
  );
}
