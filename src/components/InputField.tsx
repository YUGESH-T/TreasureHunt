"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AppStatus } from "@/types";
import { cn } from "@/lib/utils";

interface InputFieldProps {
  teamNum: string;
  onNumChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  teamName: string;
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  status: AppStatus;
  onSubmit: (e: React.FormEvent) => void;
  disabled?: boolean;
}

const GLITCH_PLACEHOLDERS = [
  "Enter Team ID...",
  "T e a m   I D . .",
  "I D _ # # # _ .",
];

const NAME_PLACEHOLDERS = [
  "Enter Passcode...",
  "P a s s w o r d . .",
  "A c c e s s _ K e y",
];

export default function InputField({ 
  teamNum, onNumChange, 
  teamName, onNameChange, 
  status, onSubmit, disabled 
}: InputFieldProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  // Radio signal placeholder effect
  useEffect(() => {
    if (status !== "idle" && status !== "error") return;
    
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % GLITCH_PLACEHOLDERS.length);
    }, 2000);
    
    return () => clearInterval(interval);
  }, [status]);

  const isError = status === "error";
  const isValidating = status === "validating";
  const isSuccess = status === "success";

  const inputClasses = cn(
    "w-full rounded-md border bg-white px-6 py-4 text-center font-mono text-xl tracking-[0.2em] text-[var(--color-foreground)] outline-none transition-all duration-300 placeholder:text-neutral-400 placeholder:text-sm placeholder:tracking-widest",
    "border-neutral-300 focus:border-[var(--color-accent-red)] focus:bg-neutral-50 focus:shadow-[0_0_15px_rgba(211,47,47,0.2)]",
    isError && "border-[var(--color-accent-red)] bg-red-50 text-[var(--color-accent-red)] shadow-[0_0_20px_rgba(211,47,47,0.2)]",
    isSuccess && "border-green-600 shadow-[0_0_20px_rgba(76,175,80,0.2)] text-green-700"
  );

  return (
    <form onSubmit={onSubmit} className="relative w-full flex flex-col gap-4">
      <motion.div animate={{ scale: isValidating ? 0.98 : 1 }} transition={{ duration: 0.2 }} className="group relative">
        <input
          type="number"
          value={teamNum}
          onChange={onNumChange}
          disabled={disabled || isValidating || isSuccess}
          autoComplete="off"
          placeholder={GLITCH_PLACEHOLDERS[placeholderIndex]}
          className={inputClasses}
        />
        <div className={cn(
          "absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[var(--color-accent-red)] transition-all duration-500 group-focus-within:w-[80%]",
          isError && "w-[90%] bg-[var(--color-accent-red)]",
          isValidating && "animate-pulse w-full bg-[var(--color-foreground)]",
          isSuccess && "w-full bg-green-500"
        )} />
      </motion.div>

      <motion.div animate={{ scale: isValidating ? 0.98 : 1 }} transition={{ duration: 0.2 }} className="group relative">
        <input
          type="text"
          value={teamName}
          onChange={onNameChange}
          disabled={disabled || isValidating || isSuccess}
          autoComplete="off"
          spellCheck="false"
          placeholder={NAME_PLACEHOLDERS[placeholderIndex]}
          className={inputClasses}
        />
        <div className={cn(
          "absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[var(--color-accent-red)] transition-all duration-500 group-focus-within:w-[80%]",
          isError && "w-[90%] bg-[var(--color-accent-red)]",
          isValidating && "animate-pulse w-full bg-[var(--color-foreground)]",
          isSuccess && "w-full bg-green-500"
        )} />
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={disabled || isValidating || isSuccess || !teamNum || !teamName}
        className={cn(
          "mt-4 w-full rounded-md border border-[var(--color-accent-red)] bg-white py-4 text-sm font-semibold tracking-widest text-[var(--color-accent-red)] transition-all hover:bg-[var(--color-accent-red)] hover:text-white hover:shadow-[0_4px_14px_rgba(211,47,47,0.4)]",
          (disabled || isValidating || isSuccess || !teamNum || !teamName) && "opacity-50 cursor-not-allowed hover:bg-white hover:shadow-none hover:text-[var(--color-accent-red)]"
        )}
      >
        {isValidating ? "TRANSMITTING..." : "ENTER"}
      </motion.button>
    </form>
  );
}
