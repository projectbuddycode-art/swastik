"use client";

import { useEffect, useRef, useState } from "react";

export default function Video({ src, mobileSrc, poster, className="", secondary=false, label="" }: { src:string; mobileSrc?:string; poster?:string; className?:string; secondary?:boolean; label?:string }) {
  const ref=useRef<HTMLVideoElement>(null);
  const [failed,setFailed]=useState(false);
  const [useDesktopFallback,setUseDesktopFallback]=useState(false);

  useEffect(() => {
    const video=ref.current;
    if (!video) return;
    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer=new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced) video.play().catch(()=>{});
      else video.pause();
    }, { threshold:.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, [src, mobileSrc]);

  function handleError() {
    if (mobileSrc && !useDesktopFallback) {
      setUseDesktopFallback(true);
      return;
    }
    setFailed(true);
  }

  return <span className={`video-shell ${className}${failed?" video-shell-failed":""}`}><video ref={ref} className="video-core" poster={poster} autoPlay muted loop playsInline preload={secondary?"metadata":"auto"} aria-label={label || undefined} onError={handleError} onLoadedData={()=>setFailed(false)}>{mobileSrc && !useDesktopFallback && <source src={mobileSrc} media="(max-width: 640px)" type="video/mp4" />}<source src={src} type="video/mp4"/></video>{!failed&&<span className="video-watermark-mask" aria-hidden="true" />}</span>;
}
