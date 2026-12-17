"use client";

import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import AnimatedBrandLogo from "./AnimatedBrandLogo";
import { motion } from "@/lib/motion";

const taglines: Record<string, string> = {
  en: "BUILDING FOUNDATIONS. DELIVERING TRUST.",
  hi: "मज़बूत नींव। भरोसेमंद निर्माण।",
  te: "బలమైన పునాదులు. నమ్మకమైన విశ్వాసం.",
};

export default function CinematicLogoIntro({ locale="en" }: { locale?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eligible = !window.sessionStorage.getItem("swastik-brand-intro") || window.location.hash === "#replay-brand";
    if (eligible && locale) {
      setVisible(true);
      window.sessionStorage.setItem("swastik-brand-intro", "seen");
    }

    const replay = () => setVisible(true);
    window.addEventListener("swastik:replay-brand", replay);
    return () => window.removeEventListener("swastik:replay-brand", replay);
  }, [locale]);

  useEffect(() => {
    if (!visible || !root.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = root.current;
    if (reduce) {
      el.dataset.reduced = "true";
      const timeout = window.setTimeout(() => setVisible(false), 700);
      return () => window.clearTimeout(timeout);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setVisible(false),
        defaults: { ease: motion.easing.cinematic },
      });
      tl.set(el, { autoAlpha: 1 })
        .fromTo(".intro-grid-line", { scaleX: 0, transformOrigin: "left" }, { scaleX: 1, stagger: 0.08, duration: motion.duration.slow })
        .fromTo(".intro-vertical-line", { scaleY: 0, transformOrigin: "top" }, { scaleY: 1, stagger: 0.06, duration: motion.duration.slow }, "-=0.9")
        .fromTo(".logo-frame path", { strokeDasharray: 400, strokeDashoffset: 400 }, { strokeDashoffset: 0, stagger: 0.09, duration: 1.1 }, "-=0.7")
        .fromTo(".logo-monogram", { scale: 0.92, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: motion.duration.slow, ease: motion.easing.entrance }, "-=0.45")
        .fromTo(".logo-sweep", { x: -90, autoAlpha: 0 }, { x: 90, autoAlpha: 0.45, duration: 0.9, ease: motion.easing.entrance }, "-=0.2")
        .fromTo(".logo-wordmark", { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motion.duration.medium, ease: motion.easing.entrance }, "-=0.35")
        .fromTo(".intro-tagline", { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: motion.duration.medium }, "-=0.25")
        .to(".intro-vignette", { autoAlpha: 0.18, duration: 0.8 }, "-=0.25")
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.7, ease: motion.easing.cinematic }, "+=0.25")
        .set(el, { autoAlpha: 0, clipPath: "inset(0)" });
    }, el);
    return () => ctx.revert();
  }, [visible]);

  if (!visible) return null;

  return (
    <div ref={root} className="cinematic-logo-intro" role="dialog" aria-label="Swastik Constructions brand introduction">
      <div className="intro-vignette" />
      <svg className="intro-architecture" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[18, 38, 62, 82].map((x) => <line key={`v${x}`} className="intro-vertical-line" x1={x} y1="8" x2={x} y2="92" />)}
        {[18, 38, 62, 82].map((y) => <line key={`h${y}`} className="intro-grid-line" x1="8" y1={y} x2="92" y2={y} />)}
      </svg>
      <div className="intro-brand-lockup"><AnimatedBrandLogo /><p className="intro-tagline">{taglines[locale] || taglines.en}</p></div>
      <button className="intro-skip" type="button" onClick={() => setVisible(false)}>Skip <span>×</span></button>
    </div>
  );
}
