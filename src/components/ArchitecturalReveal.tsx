"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function ArchitecturalReveal() {
  const root=useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const nodes=[...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const observer=new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el=entry.target as HTMLElement;
        gsap.fromTo(el,{y:32,opacity:0},{y:0,opacity:1,duration:.85,ease:"power2.out",clearProps:"transform,opacity"});
        observer.unobserve(el);
      });
    },{threshold:.12,rootMargin:"0px 0px -8% 0px"});
    nodes.forEach((node)=>observer.observe(node));
    return () => observer.disconnect();
  },[]);
  return <div ref={root} className="architectural-reveal-root" aria-hidden="true" />;
}
