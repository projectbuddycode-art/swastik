"use client";

import { motion } from "@/lib/motion";

export default function AnimatedBrandLogo({ compact=false, className="" }: { compact?:boolean; className?:string }) {
  return (
    <svg className={`animated-brand-logo ${compact ? "compact" : ""} ${className}`} viewBox="0 0 360 180" role="img" aria-label="Swastik Constructions">
      <g className="logo-frame" fill="none" stroke={motion.colors.bronze} strokeWidth="1.2">
        <path d="M22 18H338V162H22Z" />
        <path d="M22 18L22 52M22 18L56 18M338 18V52M338 18H304M22 162V128M22 162H56M338 162V128M338 162H304" />
      </g>
      <g className="logo-monogram">
        <rect x="142" y="36" width="76" height="76" fill="none" stroke={motion.colors.ivory} strokeWidth="2" />
        <path d="M174 51C166 51 159 55 159 62C159 69 166 72 181 76C196 80 202 85 202 96C202 108 192 116 177 116C165 116 155 111 150 105" fill="none" stroke={motion.colors.ivory} strokeWidth="5" strokeLinecap="square" />
        <path className="logo-sweep" d="M142 112L218 36" stroke={motion.colors.bronze} strokeWidth="8" opacity=".28" />
      </g>
      <g className="logo-wordmark" fill={motion.colors.ivory} textAnchor="middle">
        <text x="180" y="132" fontFamily="Georgia, serif" fontSize="28" letterSpacing="5">SWASTIK</text>
        <text x="180" y="150" fontFamily="Manrope, sans-serif" fontSize="8" letterSpacing="7">CONSTRUCTIONS</text>
      </g>
    </svg>
  );
}
