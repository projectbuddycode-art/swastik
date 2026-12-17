"use client";

import { useEffect, useRef } from "react";

export default function Video({ src, poster, className="", secondary=false, portrait=false, label="" }: { src:string; poster?:string; className?:string; secondary?:boolean; portrait?:boolean; label?:string }) {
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
  return <video ref={ref} className={className} src={src} poster={poster} autoPlay muted loop playsInline preload={secondary?"metadata":"auto"} aria-label={label || undefined}><track kind="captions" /></video>;
}
