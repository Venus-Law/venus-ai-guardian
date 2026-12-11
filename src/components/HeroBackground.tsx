import { useEffect, useRef, useState } from "react";
import heroVideo from "@/assets/hero-brand-video.mp4.asset.json";
import shareImage from "@/assets/og-share.jpg.asset.json";

export function HeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const startWhenIdle = () => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setVideoReady(true), { timeout: 1500 });
      } else {
        timeoutId = setTimeout(() => setVideoReady(true), 250);
      }
    };

    if (document.readyState === "complete") {
      startWhenIdle();
    } else {
      window.addEventListener("load", startWhenIdle, { once: true });
    }

    return () => {
      window.removeEventListener("load", startWhenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!videoReady || !video) return;

    let inView = true;
    const syncPlayback = () => {
      if (!inView || document.hidden) {
        video.pause();
        return;
      }
      void video.play().catch(() => {
        // The poster remains visible if the browser declines playback.
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false;
        syncPlayback();
      },
      { rootMargin: "100px" },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [videoReady]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <img
        src={shareImage.url}
        alt=""
        fetchPriority="high"
        width={1200}
        height={630}
        className="absolute inset-0 size-full object-cover"
      />
      {videoReady && (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
          src={heroVideo.url}
          muted
          loop
          playsInline
          preload="metadata"
          poster={shareImage.url}
          aria-hidden="true"
        />
      )}
      <div className="absolute inset-0 bg-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-primary/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />
    </div>
  );
}
