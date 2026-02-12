"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface TerminalWindowProps {
  children: ReactNode;
}

export default function TerminalWindow({ children }: TerminalWindowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="rounded-xl overflow-hidden shadow-2xl shadow-pink-500/10 border border-white/10 backdrop-blur-sm">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="ml-3 text-xs text-white/40 font-mono tracking-wide">
            love-terminal
          </span>
        </div>

        {/* Body */}
        <div className="bg-black/80 backdrop-blur-md p-6 min-h-[340px] font-mono text-sm leading-relaxed text-green-400 overflow-y-auto max-h-[70vh]">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
