"use client";

import { useState, FormEvent } from "react";
import { AppStatus } from "@/types";
import { validatePass } from "@/lib/validatePass";
import NoiseBackground from "@/components/NoiseBackground";
import PasswordCard from "@/components/PasswordCard";
import InputField from "@/components/InputField";
import StatusMessage from "@/components/StatusMessage";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const [status, setStatus] = useState<AppStatus>("idle");
  const [teamNum, setTeamNum] = useState("");
  const [teamName, setTeamName] = useState("");

  const handleNumChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTeamNum(e.target.value);
    updateStatus(e.target.value, teamName);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTeamName(e.target.value);
    updateStatus(teamNum, e.target.value);
  };

  const updateStatus = (num: string, name: string) => {
    if (num === "" && name === "") {
      setStatus("idle");
    } else if (status === "error" || status === "idle") {
      setStatus("typing");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!teamNum || !teamName || status === "validating" || status === "success") return;

    setStatus("validating");

    const isValid = await validatePass(teamNum, teamName);

    if (isValid) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-background)]">
      <NoiseBackground />

      {/* Theme Transition Overlay on Success */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-0 bg-red-900/20 mix-blend-color-burn"
          />
        )}
      </AnimatePresence>

      <div className="z-10 flex w-full flex-col items-center justify-center gap-12 px-4">
        {/* Stranger Things Title Style */}
        <h1 className="font-[family-name:var(--font-cinzel)] text-center text-4xl font-bold tracking-[0.15em] text-[var(--color-accent-red)] md:text-5xl lg:text-6xl select-none">
          HAWKINS NAT'L LAB
        </h1>

        <PasswordCard isError={status === "error"}>
          <InputField
            teamNum={teamNum}
            onNumChange={handleNumChange}
            teamName={teamName}
            onNameChange={handleNameChange}
            status={status}
            onSubmit={handleSubmit}
          />
          <StatusMessage status={status} />
        </PasswordCard>
      </div>
    </main>
  );
}
