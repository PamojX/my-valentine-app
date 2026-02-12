"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import FloatingHearts from "./FloatingHearts";

interface SuccessCelebrationProps {
  gfNickname: string;
}

export default function SuccessCelebration({
  gfNickname,
}: SuccessCelebrationProps) {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
    >
      <FloatingHearts />

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="relative z-10 text-center px-8 py-12 max-w-lg mx-4"
      >
        {/* Big heart animation */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.2,
            ease: "easeInOut",
          }}
          className="text-8xl mb-6"
        >
          💖
        </motion.div>

        {showMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-400 via-rose-400 to-pink-500 bg-clip-text text-transparent mb-4">
              You said YES!
            </h2>
            <p className="text-xl text-white/80 mb-2">
              {gfNickname}, you just made someone the happiest person alive!
            </p>
            <p className="text-lg text-pink-300/70 mt-4">
              ✨ A confirmation is on its way ✨
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-8 text-white/40 text-sm"
            >
              This moment will be remembered forever 💕
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
