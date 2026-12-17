"use client";

import { useEffect, useRef } from "react";

export default function Video({ src, mobileSrc, poster, className="", secondary=false, label="" }: { src:string; mobileSrc?:string; poster?:string; className?:string; secondary?:boolean; label?:string }) {
  const ref=useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video=ref.current;
    if (!video) return;
    const observer=new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(()=>{}); else video.pause();
    }, { threshold:.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return <span className={`video-shell ${className}`}><video ref={ref} className="video-core" poster={poster} autoPlay muted loop playsInline preload={secondary?"metadata":"auto"} aria-label={label || undefined}>{mobileSrc && <source src={mobileSrc} media="(max-width: 640px)" type="video/mp4" />}<source src={src} type="video/mp4"/><track kind="captions" /></video><span className="video-watermark-mask" aria-hidden="true" /></span>;
}
