"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import TerminalWindow from "@/components/TerminalWindow";
import TypewriterScript from "@/components/TypewriterScript";
import { config } from "@/lib/config";

type Phase = "code" | "denied" | "script" | "proceed";

export default function HomePage() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("code");
  const [codeInput, setCodeInput] = useState("");
  const [checking, setChecking] = useState(false);

  const terminalLines = [
    `${config.myName}'s Valentine Assistant v1.0`,
    "Initializing romantic protocol...",
    "Authenticating love signature...",
    "█████████████████████ 100%",
    "",
    `Welcome Ms. ${config.gfName} 💕`,
    "",
    `My master ${config.myName} states...`,
    "",
    config.loveScript,
  ];

  const handleCodeSubmit = useCallback(async () => {
    if (!codeInput.trim() || checking) return;
    setChecking(true);

    try {
      const res = await fetch("/api/verify-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: codeInput.trim() }),
      });
      const data = await res.json();

      if (data.valid && data.token) {
        // Set cookie for middleware route protection
        document.cookie = `valentine_token=${data.token};path=/;max-age=86400;SameSite=Lax`;
        localStorage.setItem("valentine_token", data.token);
        setPhase("script");
      } else {
        setPhase("denied");
      }
    } catch {
      setPhase("denied");
    } finally {
      setChecking(false);
    }
  }, [codeInput, checking]);

  const handleCodeKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleCodeSubmit();
    },
    [handleCodeSubmit]
  );

  const handleScriptComplete = useCallback(() => {
    setTimeout(() => setPhase("proceed"), 800);
  }, []);

  const handleProceed = useCallback(() => {
    router.push("/valentine");
  }, [router]);

  useEffect(() => {
    if (phase !== "proceed") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter") handleProceed();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, handleProceed]);

  return (
    <main className="min-h-dvh flex items-center justify-center p-4 bg-black">
      <TerminalWindow>
        {/* ── Phase: Secret Code ───────────────────────── */}
        {phase === "code" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <p className="text-green-400">
              <span className="text-pink-400 mr-2">❯</span>
              {config.myName}&apos;s Valentine Assistant v1.0
            </p>
            <p className="text-green-400">
              <span className="text-pink-400 mr-2">❯</span>
              🔒 This system is protected.
            </p>
            <p className="text-pink-400 mt-2">
              Enter the secret code to continue:
            </p>
            <div className="flex items-center gap-2">
              <span className="text-pink-400">❯</span>
              <input
                type="password"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                onKeyDown={handleCodeKeyDown}
                placeholder="••••••••"
                autoFocus
                aria-label="Secret access code"
                className="flex-1 bg-transparent border-b border-green-500/40 text-green-400
                  outline-none py-1 px-2 font-mono text-sm
                  focus:border-pink-400 transition-colors placeholder:text-white/20"
              />
              <motion.button
                onClick={handleCodeSubmit}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={checking}
                className="px-4 py-1.5 rounded bg-pink-500/20 text-pink-400 text-sm
                  border border-pink-500/30 hover:bg-pink-500/30
                  transition-colors cursor-pointer disabled:opacity-50"
              >
                {checking ? "Verifying..." : "Unlock 🔓"}
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── Phase: Access Denied ─────────────────────── */}
        {phase === "denied" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <p className="text-red-400">
              <span className="mr-2">🚫</span>
              ACCESS DENIED
            </p>
            <p className="text-red-400/80 text-sm leading-relaxed">
              My master {config.myName} has only one lover.
              <br />
              Intruders are not welcome here. 💔
            </p>
            <p className="text-red-400/60 text-xs mt-2">
              This Valentine is exclusively reserved. If you believe this is a
              mistake, ask {config.myName} for the secret code.
            </p>
            <motion.button
              onClick={() => {
                setCodeInput("");
                setPhase("code");
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-4 px-4 py-1.5 rounded bg-white/5 text-white/40 text-sm
                border border-white/10 hover:bg-white/10
                transition-colors cursor-pointer"
            >
              Try again
            </motion.button>
          </motion.div>
        )}

        {/* ── Phase: Love Script ───────────────────────── */}
        {phase === "script" && (
          <TypewriterScript
            lines={terminalLines}
            typingSpeed={35}
            lineDelay={500}
            onComplete={handleScriptComplete}
          />
        )}

        {/* ── Phase: Proceed ───────────────────────────── */}
        {phase === "proceed" && (
          <>
            <TypewriterScript
              lines={terminalLines}
              typingSpeed={0}
              lineDelay={0}
              onComplete={() => {}}
            />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 space-y-3"
            >
              <p className="text-pink-400">
                Are you ready to see what awaits you?
              </p>
              <motion.button
                onClick={handleProceed}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                autoFocus
                className="px-6 py-2 rounded bg-pink-500/20 text-pink-400 text-sm
                  border border-pink-500/30 hover:bg-pink-500/30
                  transition-colors cursor-pointer font-mono"
              >
                Press Enter to proceed ↵
              </motion.button>
              <p className="text-white/20 text-xs">
                or press Enter on your keyboard
              </p>
            </motion.div>
          </>
        )}
      </TerminalWindow>
    </main>
  );
}
