"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE_VIDEO_QUERY = "(max-width: 1024px), (hover: none) and (pointer: coarse)";

export default function Video({ src, mobileSrc, poster, className="", secondary=false, label="" }: { src:string; mobileSrc?:string; poster?:string; className?:string; secondary?:boolean; label?:string }) {
  const ref=useRef<HTMLVideoElement>(null);
  const [failed,setFailed]=useState(false);
  const [activeSrc,setActiveSrc]=useState("");

  useEffect(() => {
    const query=window.matchMedia(MOBILE_VIDEO_QUERY);
    const choose=()=>setActiveSrc(query.matches&&mobileSrc?mobileSrc:src);
    choose();
    query.addEventListener("change",choose);
    return ()=>query.removeEventListener("change",choose);
  }, [src,mobileSrc]);

  useEffect(() => {
    const video=ref.current;
    if (!video || !activeSrc) return;
    setFailed(false);
    video.pause();
    video.load();

    let isIntersecting=!secondary;
    const updatePlayback=()=>{
      if (document.visibilityState!=="visible" || (secondary && !isIntersecting)) {
        video.pause();
        return;
      }
      video.play().catch(()=>{});
    };
    const observer=secondary?new IntersectionObserver(([entry])=>{
      isIntersecting=entry.isIntersecting;
      updatePlayback();
    }):undefined;
    observer?.observe(video);
    video.addEventListener("canplay",updatePlayback);
    if (!secondary) updatePlayback();

    const onVisible=updatePlayback;
    document.addEventListener("visibilitychange",onVisible);

    return ()=>{ observer?.disconnect(); video.removeEventListener("canplay",updatePlayback); document.removeEventListener("visibilitychange",onVisible); video.pause(); };
  }, [activeSrc,secondary]);

  function handleError() {
    setFailed(true);
  }

  return <span className={`video-shell ${className}${failed?" video-shell-failed":""}`}><video ref={ref} key={activeSrc||"pending"} src={activeSrc||undefined} className="video-core" poster={poster} autoPlay={Boolean(activeSrc)&&!secondary} muted loop playsInline controls={false} preload={activeSrc?(secondary?"metadata":"auto"):"none"} aria-label={label || undefined} onError={handleError} onLoadedMetadata={()=>setFailed(false)} />{!failed&&<span className="video-watermark-mask" aria-hidden="true" />}</span>;
}
