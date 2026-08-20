"use client";

import { motion } from "framer-motion";
import Tachometer from "./Tachometer";
import LoadingBar from "./LoadingBar";

interface SplashScreenProps {
  /** Callback triggered when the splash animation sequence completes */
  onComplete?: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 3.2, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center p-4 carbon-pattern select-none"
    >
      <div className="relative flex flex-col items-center text-center">
        {/* Tachometer Ignition Visual */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="mb-8"
        >
          <Tachometer className="w-20 h-20 sm:w-28 sm:h-28" />
        </motion.div>

        {/* Brand Identity */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-2 mb-10"
        >
          {/* Main Logo Text */}
          <h1 className="text-4xl sm:text-6xl font-black tracking-tighter text-white uppercase">
            REVLINE <span className="text-[#ff1801] drop-shadow-[0_0_15px_rgba(255,24,1,0.6)]">IQ</span>
          </h1>

          {/* New Tagline */}
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] font-mono text-neutral-400">
            Find Your Limit. Master Every Mile.
          </p>
        </motion.div>

        {/* High-Velocity Loading Sweep */}
        <LoadingBar />
      </div>
    </motion.div>
  );
}