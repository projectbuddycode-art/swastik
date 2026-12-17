"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE_VIDEO_QUERY = "(max-width: 1024px), (hover: none) and (pointer: coarse)";

export default function Video({ src, mobileSrc, poster, className="", secondary=false, label="" }: { src:string; mobileSrc?:string; poster?:string; className?:string; secondary?:boolean; label?:string }) {
  const ref=useRef<HTMLVideoElement>(null);
  const [failed,setFailed]=useState(false);
  const [activeSrc,setActiveSrc]=useState(()=>typeof window!=="undefined"&&window.matchMedia(MOBILE_VIDEO_QUERY).matches&&mobileSrc?mobileSrc:src);

  useEffect(() => {
    const query=window.matchMedia(MOBILE_VIDEO_QUERY);
    const choose=()=>setActiveSrc(query.matches&&mobileSrc?mobileSrc:src);
    choose();
    query.addEventListener("change",choose);
    return ()=>query.removeEventListener("change",choose);
  }, [src,mobileSrc]);

  useEffect(() => {
    const video=ref.current;
    if (!video) return;
    setFailed(false);
    video.pause();
    video.load();

    const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tryPlay=()=>{ if (!reduced) video.play().catch(()=>{}); };
    video.addEventListener("canplay",tryPlay);

    const observer=new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
      tryPlay();
      window.requestAnimationFrame(tryPlay);
    } else video.pause();
    }, { threshold:.25 });
    observer.observe(video);

    const retries=[500,1500,3000].map((delay)=>window.setTimeout(tryPlay,delay));
    const onVisible=()=>{ if (document.visibilityState==="visible") tryPlay(); };
    document.addEventListener("visibilitychange",onVisible);

    return ()=>{ retries.forEach(window.clearTimeout); observer.disconnect(); video.removeEventListener("canplay",tryPlay); document.removeEventListener("visibilitychange",onVisible); video.pause(); };
  }, [activeSrc]);

  function handleError() {
    if (activeSrc!==src) {
      setActiveSrc(src);
      return;
    }
    setFailed(true);
  }

  return <span className={`video-shell ${className}${failed?" video-shell-failed":""}`}><video ref={ref} key={activeSrc} src={activeSrc} className="video-core" poster={poster} autoPlay muted loop playsInline preload={secondary?"metadata":"auto"} aria-label={label || undefined} onError={handleError} onLoadedMetadata={()=>setFailed(false)} onCanPlay={(event)=>{if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) event.currentTarget.play().catch(()=>{});}} onEnded={(event)=>{event.currentTarget.currentTime=0;event.currentTarget.play().catch(()=>{});}} />{!failed&&<span className="video-watermark-mask" aria-hidden="true" />}</span>;
}
