"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import ValentineButtons from "@/components/ValentineButtons";
import FloatingHearts from "@/components/FloatingHearts";
import RomanticBackground from "@/components/RomanticBackground";
import SuccessCelebration from "@/components/SuccessCelebration";
import { config } from "@/lib/config";

function ValentineContent() {
  const searchParams = useSearchParams();
  const [said, setSaid] = useState(false);
  const [sending, setSending] = useState(false);

  const fromParam = searchParams.get("from");
  const displayName = fromParam || config.myName;

  const handleYes = useCallback(async () => {
    setSaid(true);
    setSending(true);

    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("valentine_token")
          : null;

      await fetch("/api/send-notification", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
    } catch {
      // Silently handle — celebration continues regardless
    } finally {
      setSending(false);
    }
  }, []);

  /* Preload hearts on mount */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <>
      <RomanticBackground />
      <FloatingHearts />

      <main className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-lg mx-auto"
        >
          {/* Main Question */}
          <motion.h1
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8
              bg-gradient-to-r from-pink-300 via-rose-400 to-pink-400
              bg-clip-text text-transparent leading-tight"
          >
            Will you be my Valentine, {config.gfNickname}?
          </motion.h1>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mb-10 space-y-2"
          >
            <p className="text-white/60 text-lg">
              <span className="text-pink-400">📍</span> {config.meetingVenue}
            </p>
            <p className="text-white/60 text-lg">
              <span className="text-pink-400">🕖</span> {config.meetingTime}
            </p>
            {fromParam && (
              <p className="text-white/40 text-sm mt-4">
                With love from {displayName} 💕
              </p>
            )}
          </motion.div>

          {/* Buttons */}
          {!said && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <ValentineButtons onYes={handleYes} />
            </motion.div>
          )}

          {/* Sending indicator */}
          {said && sending && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-pink-300/60 text-sm mt-4"
            >
              Sending love through the wires...
            </motion.p>
          )}
        </motion.div>
      </main>

      {/* Success overlay */}
      {said && <SuccessCelebration gfNickname={config.gfNickname} />}
    </>
  );
}

export default function ValentinePage() {
  return (
    <Suspense fallback={null}>
      <ValentineContent />
    </Suspense>
  );
}
