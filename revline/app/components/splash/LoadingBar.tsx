"use client";

import { motion } from "framer-motion";

export default function LoadingBar() {
  return (
    <div className="w-64 sm:w-72 h-1.5 bg-[#121212] rounded-full overflow-hidden relative border border-[#1f1f1f]">
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "0%" }}
        transition={{
          duration: 2.0,
          delay: 0.6,
          ease: [0.85, 0, 0.15, 1], // Ignition sweep curve
        }}
        className="absolute inset-0 h-full bg-[#ff1801] glow-red rounded-full"
      />
    </div>
  );
}