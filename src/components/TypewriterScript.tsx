"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TypewriterScriptProps {
  lines: string[];
  typingSpeed?: number;
  lineDelay?: number;
  onComplete?: () => void;
}

export default function TypewriterScript({
  lines,
  typingSpeed = 40,
  lineDelay = 600,
  onComplete,
}: TypewriterScriptProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [activeLine, setActiveLine] = useState<string | null>("");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedRef = useRef(false);

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;

    function tick() {
      if (lineIdx >= lines.length) {
        setActiveLine(null);
        if (!completedRef.current) {
          completedRef.current = true;
          onComplete?.();
        }
        return;
      }

      const line = lines[lineIdx];

      if (charIdx <= line.length) {
        // Still typing this line — show partial text
        setActiveLine(line.slice(0, charIdx));
        charIdx++;
        timerRef.current = setTimeout(tick, charIdx <= line.length ? typingSpeed : lineDelay / 2);
      } else {
        // Line finished — push to displayed, move on
        setDisplayedLines((prev) => [...prev, line]);
        setActiveLine("");
        lineIdx++;
        charIdx = 0;
        timerRef.current = setTimeout(tick, lineDelay);
      }
    }

    tick();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // Only run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-1">
      <AnimatePresence>
        {displayedLines.map((line, i) => (
          <motion.div
            key={`done-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-400"
          >
            <span className="text-pink-400 mr-2">❯</span>
            {line}
          </motion.div>
        ))}
      </AnimatePresence>

      {activeLine !== null && (
        <div className="text-green-400">
          <span className="text-pink-400 mr-2">❯</span>
          {activeLine}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.7 }}
            className="inline-block w-2 h-4 bg-green-400 ml-0.5 align-middle"
          />
        </div>
      )}
    </div>
  );
}
