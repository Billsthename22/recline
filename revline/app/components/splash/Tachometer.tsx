"use client";

import { motion } from "framer-motion";
import { Gauge } from "lucide-react";

interface TachometerProps {
  className?: string;
}

export default function Tachometer({ className = "" }: TachometerProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Dial Glow Ring */}
      <div className="absolute inset-0 rounded-full bg-[#ff1801]/10 blur-xl animate-pulse" />

      {/* Base Gauge Structure */}
      <Gauge 
        className="w-full h-full text-neutral-800 relative z-10" 
        strokeWidth={1}
      />

      {/* Redline Indicator Overlay */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="absolute inset-0 w-full h-full text-[#ff1801] rotate-[55deg] z-10 filter drop-shadow-[0_0_8px_rgba(255,24,1,0.8)]"
      >
        <path d="M19 12a7 7 0 0 0-7-7" />
      </svg>

      {/* Tachometer Needle Sweep */}
      <motion.div
        initial={{ rotate: -120 }}
        animate={{ rotate: [-120, 115, 60] }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="absolute top-1/2 left-1/2 w-1 h-12 bg-gradient-to-t from-[#ff1801] to-white origin-bottom -translate-x-1/2 -translate-y-full rounded-full z-20 shadow-[0_0_12px_#ff1801]"
      />

      {/* Center Hub */}
      <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-[#111111] border-2 border-[#ff1801] rounded-full -translate-x-1/2 -translate-y-1/2 z-30" />
    </div>
  );
}