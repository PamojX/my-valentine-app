"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface ValentineButtonsProps {
  onYes: () => void;
  yesScale?: number;
}

export default function ValentineButtons({
  onYes,
  yesScale: initialYesScale = 1,
}: ValentineButtonsProps) {
  const [yesScale, setYesScale] = useState(initialYesScale);
  const noRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const noX = useMotionValue(0);
  const noY = useMotionValue(0);
  const springX = useSpring(noX, { stiffness: 300, damping: 20 });
  const springY = useSpring(noY, { stiffness: 300, damping: 20 });

  const moveNoButton = useCallback(() => {
    if (!containerRef.current || !noRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const btn = noRef.current.getBoundingClientRect();

    const maxX = container.width - btn.width - 20;
    const maxY = container.height - btn.height - 20;

    const randomX = Math.random() * maxX - maxX / 2;
    const randomY = Math.random() * maxY - maxY / 2;

    noX.set(randomX);
    noY.set(randomY);

    setYesScale((prev) => Math.min(prev + 0.15, 2.2));
  }, [noX, noY]);

  /* Mobile drift: slowly move away on touch */
  useEffect(() => {
    const btn = noRef.current;
    if (!btn) return;

    const handleTouch = (e: TouchEvent) => {
      e.preventDefault();
      moveNoButton();
    };

    btn.addEventListener("touchstart", handleTouch, { passive: false });
    return () => btn.removeEventListener("touchstart", handleTouch);
  }, [moveNoButton]);

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center gap-6 py-8 min-h-[250px] w-full"
    >
      {/* YES button */}
      <motion.button
        onClick={onYes}
        animate={{ scale: yesScale }}
        whileHover={{ scale: yesScale + 0.1 }}
        whileTap={{ scale: yesScale - 0.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="relative z-10 px-10 py-4 rounded-full font-bold text-lg text-white cursor-pointer
          bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600
          shadow-lg shadow-pink-500/40
          hover:shadow-xl hover:shadow-pink-500/60
          transition-shadow duration-300"
      >
        💖 YES 💖
      </motion.button>

      {/* NO button — runs away */}
      <motion.button
        ref={noRef}
        onMouseEnter={moveNoButton}
        style={{ x: springX, y: springY }}
        className="relative z-10 px-8 py-3 rounded-full font-semibold text-white/70
          bg-white/10 border border-white/20 hover:bg-white/20
          transition-colors duration-200 cursor-pointer select-none"
      >
        No 😢
      </motion.button>
    </div>
  );
}
