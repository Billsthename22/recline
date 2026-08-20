"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import SplashScreen from "@/app/components/splash/SplashScreen";
import { 
  Trophy, 
  Gauge, 
  Flame, 
  Car, 
  Zap, 
  Sparkles, 
  Play, 
  Download, 
  Swords, 
  Eye, 
  Volume2, 
  ChevronRight,
  ShieldAlert
} from "lucide-react";

export default function MobilePWAPage() {
  const [showSplash, setShowSplash] = useState(true);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isStandalone, setIsStandalone] = useState(false);

  // Handle native PWA install prompt logic
  useEffect(() => {
    // Check if app is running as standalone PWA
    if (window.matchMedia("(display-mode: standalone)").matches) {
      setIsStandalone(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(() => setDeferredPrompt(null));
    }
  };

  return (
    <>
      {/* 1. Ignition Splash Sequence */}
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      {/* 2. Main Native PWA Home Screen */}
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="min-h-screen bg-[#050505] text-white select-none pb-28 carbon-pattern font-sans overflow-x-hidden"
        >
          {/* Native PWA Top Bar */}
          <header className="sticky top-0 z-40 bg-[#080808]/90 backdrop-blur-lg border-b border-[#1f1f1f] px-5 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-black text-xl tracking-tighter text-white uppercase">
                REVLINE <span className="text-[#ff1801] drop-shadow-[0_0_8px_rgba(255,24,1,0.6)]">IQ</span>
              </span>
            </div>

            {/* Quick Profile / Streak Indicator */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[#170505] border border-[#ff1801]/30 px-2.5 py-1 rounded-full text-[#ff1801]">
                <Flame className="w-3.5 h-3.5 fill-[#ff1801]" />
                <span className="text-xs font-mono font-bold">14d</span>
              </div>
            </div>
          </header>

          <main className="p-4 space-y-6 max-w-md mx-auto">
            {/* PWA Install Banner Callout (Shows if installable) */}
            {deferredPrompt && !isStandalone && (
              <motion.div
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-gradient-to-r from-[#170505] to-[#0d0d0d] border border-[#ff1801]/40 rounded-xl p-3.5 flex items-center justify-between gap-3 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#ff1801]/20 rounded-lg text-[#ff1801]">
                    <Download className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white uppercase">Install REVLINE IQ</p>
                    <p className="text-[10px] text-neutral-400">Add to home screen for full offline play</p>
                  </div>
                </div>
                <button
                  onClick={handleInstallClick}
                  className="bg-[#ff1801] hover:bg-[#ff1801]/90 text-white text-[10px] font-mono font-black uppercase px-3 py-2 rounded-md glow-red shrink-0"
                >
                  Install
                </button>
              </motion.div>
            )}

            {/* Main Hero Driver Status Banner */}
            <section className="relative overflow-hidden rounded-2xl border border-[#222222] bg-gradient-to-br from-[#121212] via-[#0a0a0a] to-[#050505] p-5 shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff1801]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Current Career</span>
                    <h1 className="text-2xl font-black text-white uppercase tracking-tight">PRO DIVISION</h1>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-[#ff1801]/20 text-[#ff1801] border border-[#ff1801]/40 text-[10px] font-mono font-bold uppercase">
                    LVL 23
                  </span>
                </div>

                {/* Level XP Progress Meter */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span className="text-neutral-400">Engine Architect</span>
                    <span className="text-[#ff1801] font-bold">18,450 / 22,000 XP</span>
                  </div>
                  <div className="w-full h-2 bg-[#1a1a1a] rounded-full overflow-hidden p-0.5 border border-[#262626]">
                    <div className="h-full bg-[#ff1801] rounded-full w-[83%] glow-red" />
                  </div>
                </div>

                {/* Main Action Launcher */}
                <Link
                  href="/quiz"
                  className="w-full h-14 bg-[#ff1801] active:bg-[#ff1801]/80 rounded-xl flex items-center justify-center gap-3 font-black text-sm uppercase tracking-wider text-white shadow-[0_0_20px_rgba(255,24,1,0.4)] transition-transform active:scale-[0.98]"
                >
                  <Play className="w-5 h-5 fill-white" />
                  Launch Quick Quiz (+100 XP)
                </Link>
              </div>
            </section>

            {/* Game Modes Quick-Select Grid */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h2 className="text-xs font-mono font-extrabold uppercase text-neutral-400 tracking-wider">
                  Arcade Game Modes
                </h2>
                <span className="text-[10px] font-mono text-[#ff1801]">5 MODES READY</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Spec Showdown */}
                <Link
                  href="/games/spec-showdown"
                  className="bg-[#0d0d0d] active:bg-[#151515] border border-[#1f1f1f] active:border-[#ff1801] p-4 rounded-xl space-y-2 flex flex-col justify-between h-28 transition-all"
                >
                  <div className="p-2 w-fit bg-[#170505] text-[#ff1801] rounded-lg border border-[#ff1801]/20">
                    <Swords className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase text-white">Spec Showdown</h3>
                    <p className="text-[10px] text-neutral-500 font-mono">0-60 & Top Speed Battles</p>
                  </div>
                </Link>

                {/* Audio Exhaust IQ */}
                <Link
                  href="/games/sound-quiz"
                  className="bg-[#0d0d0d] active:bg-[#151515] border border-[#1f1f1f] active:border-[#ff1801] p-4 rounded-xl space-y-2 flex flex-col justify-between h-28 transition-all"
                >
                  <div className="p-2 w-fit bg-[#170505] text-[#ff1801] rounded-lg border border-[#ff1801]/20">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase text-white">Audio IQ</h3>
                    <p className="text-[10px] text-neutral-500 font-mono">Exhaust & Rev Telemetry</p>
                  </div>
                </Link>

                {/* Detail Spotter */}
                <Link
                  href="/games/detail-spotter"
                  className="bg-[#0d0d0d] active:bg-[#151515] border border-[#1f1f1f] active:border-[#ff1801] p-4 rounded-xl space-y-2 flex flex-col justify-between h-28 transition-all"
                >
                  <div className="p-2 w-fit bg-[#170505] text-[#ff1801] rounded-lg border border-[#ff1801]/20">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase text-white">Detail Spotter</h3>
                    <p className="text-[10px] text-neutral-500 font-mono">Timed Visual Unblur</p>
                  </div>
                </Link>

                {/* Daily Challenge Card */}
                <Link
                  href="/daily-challenge"
                  className="bg-gradient-to-b from-[#1a0808] to-[#0d0d0d] border border-[#ff1801]/50 p-4 rounded-xl space-y-2 flex flex-col justify-between h-28 transition-all"
                >
                  <div className="flex justify-between items-center">
                    <div className="p-2 w-fit bg-[#ff1801] text-white rounded-lg">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-[9px] font-mono bg-[#ff1801]/30 text-[#ff1801] px-1.5 py-0.5 rounded font-bold">24H</span>
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold uppercase text-white">Daily Challenge</h3>
                    <p className="text-[10px] text-[#ff1801] font-mono font-bold">+500 XP Reward</p>
                  </div>
                </Link>
              </div>
            </section>

            {/* Garage Trophy Snapshot */}
            <section className="bg-[#0d0d0d] border border-[#1f1f1f] rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-[#151515] border border-[#262626] rounded-xl text-amber-500">
                  <Car className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase text-white">Your Garage</h4>
                  <p className="text-xs font-mono text-neutral-400">18 / 120 Cars Unlocked</p>
                </div>
              </div>
              <Link
                href="/garage"
                className="p-2.5 bg-[#171717] hover:bg-[#222222] rounded-lg text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </Link>
            </section>
          </main>

          {/* Sticky Mobile PWA Dock Navigation (Native App Feel) */}
          <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#080808]/95 backdrop-blur-xl border-t border-[#1f1f1f] flex items-center justify-around px-2 z-50 max-w-md mx-auto">
            {[
              { label: "Home", href: "/", icon: Gauge, active: true },
              { label: "Leagues", href: "/levels", icon: Trophy },
              { label: "Garage", href: "/garage", icon: Car },
              { label: "Ranks", href: "/leaderboard", icon: Zap },
            ].map((tab, i) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={i}
                  href={tab.href}
                  className={`flex flex-col items-center justify-center w-16 h-full gap-1 transition-colors ${
                    tab.active ? "text-[#ff1801]" : "text-neutral-500 active:text-neutral-200"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[9px] font-mono uppercase font-bold tracking-wider">{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </motion.div>
      )}
    </>
  );
}