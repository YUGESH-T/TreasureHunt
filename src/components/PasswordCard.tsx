"use client";

import { motion } from "framer-motion";

export default function PasswordCard({ 
  children,
  isError 
}: { 
  children: React.ReactNode;
  isError: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={
        isError 
          ? { x: [-10, 10, -10, 10, -5, 5, 0], opacity: 1, scale: 1 } 
          : { opacity: 1, scale: 1, x: 0 }
      }
      transition={{ 
        duration: isError ? 0.4 : 0.8, 
        ease: "easeOut" 
      }}
      className="relative z-10 w-full max-w-md rounded-md border border-neutral-300 bg-white/95 p-10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-xl"
    >
      {/* Subtle red underglow when error occurs */}
      {isError && (
        <div className="pointer-events-none absolute -inset-1 -z-10 rounded-lg bg-[var(--color-accent-red)] opacity-20 blur-xl transition-opacity duration-300" />
      )}
      {children}
    </motion.div>
  );
}
