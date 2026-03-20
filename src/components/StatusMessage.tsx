"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AppStatus } from "@/types";
import { cn } from "@/lib/utils";

interface StatusMessageProps {
  status: AppStatus;
}

const statusConfig: Record<AppStatus, { text: string; colorClass: string }> = {
  idle: { text: "ENTER PASSCODE TO ACCESS SYSTEM", colorClass: "text-neutral-500" },
  typing: { text: "SIGNAL DETECTED...", colorClass: "text-neutral-400" },
  validating: { text: "CHECKING DATABASE...", colorClass: "text-[var(--color-foreground)] animate-pulse" },
  success: { text: "WELCOME TO THE UPSIDE DOWN", colorClass: "text-[#aa0000] drop-shadow-[0_0_20px_rgba(255,0,0,0.9)] font-bold tracking-[0.3em] sm:tracking-[0.5em] text-lg sm:text-2xl" },
  error: { text: "BREACH DETECTED - UNAUTHORIZED ENTITY", colorClass: "text-[var(--color-accent-red)] font-bold tracking-[0.2em] animate-pulse drop-shadow-[0_0_8px_rgba(211,47,47,0.8)]" },
};

export default function StatusMessage({ status }: StatusMessageProps) {
  const { text, colorClass } = statusConfig[status];
  const isSuccess = status === "success";

  return (
    <div className="mt-8 flex min-h-[4rem] w-full items-center justify-center overflow-visible">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success-message"
            initial={{ opacity: 0, scale: 0.5, filter: "blur(15px)", y: 20 }}
            animate={{
              opacity: 1,
              scale: 1,
              rotateX: 180, // Literally flips the text into the Upside Down
              filter: "blur(0px)",
              y: 0
            }}
            transition={{ duration: 2.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn("relative z-20 font-[family-name:var(--font-cinzel)] uppercase text-center", colorClass)}
          >
            {/* The glitchy, bloody text effect */}
            <motion.span
              animate={{ opacity: [0.8, 1, 0.8, 1, 0.9], textShadow: ["0 0 10px red", "0 0 30px red", "0 0 15px darkred"] }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="relative inline-block"
            >
              {text}
            </motion.span>
          </motion.div>
        ) : (
          <motion.p
            key={status}
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.3 }}
            className={cn("text-xs tracking-[0.3em] font-mono", colorClass)}
          >
            {text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
