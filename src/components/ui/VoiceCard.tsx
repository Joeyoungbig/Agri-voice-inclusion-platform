"use client";

import { motion } from "framer-motion";
import { Mic } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceCardProps {
  isListening: boolean;
  onClick: () => void;
  className?: string;
  label?: string;
}

export function VoiceCard({ isListening, onClick, className, label = "Tap to Speak" }: VoiceCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center p-8 rounded-[4rem] transition-colors",
        "w-56 h-56 focus:outline-none focus:ring-4 focus:ring-primary/50",
        isListening ? "bg-primary text-white shadow-lg" : "bg-white text-primary shadow-md hover:bg-gray-50",
        className
      )}
      aria-label={label}
      aria-pressed={isListening}
    >
      {/* Ripple effect when listening */}
      {isListening && (
        <motion.div
          className="absolute inset-0 rounded-[4rem] border-4 border-primary"
          initial={{ opacity: 0.8, scale: 1 }}
          animate={{ opacity: 0, scale: 1.3 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      )}
      <Mic className={cn("w-20 h-20 mb-4")} strokeWidth={1.5} />
      <span className="text-2xl font-bold tracking-tight text-center leading-tight">
        {isListening ? "Listening..." : label}
      </span>
    </button>
  );
}
