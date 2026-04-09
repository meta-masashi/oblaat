"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type MascotState = "idle" | "loading" | "complete";

interface MascotProps {
  state?: MascotState;
  size?: number;
  className?: string;
}

const mascotImages: Record<MascotState, string> = {
  idle: "/mascot/mascot-idle.png",
  loading: "/mascot/mascot-loading.png",
  complete: "/mascot/mascot-complete.png",
};

export default function Mascot({
  state = "idle",
  size = 48,
  className = "",
}: MascotProps) {
  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            ...(state === "idle" && {
              y: [0, -3, 0, 3, 0],
              rotate: [0, -2, 0, 2, 0],
            }),
            ...(state === "loading" && {
              rotate: [0, 10, -10, 10, 0],
            }),
            ...(state === "complete" && {
              scale: [1, 1.2, 0.95, 1.05, 1],
            }),
          }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{
            opacity: { duration: 0.2 },
            scale: { duration: state === "complete" ? 0.6 : 0.2 },
            y: state === "idle" ? { duration: 4, repeat: Infinity, ease: "easeInOut" } : undefined,
            rotate: state === "idle"
              ? { duration: 4, repeat: Infinity, ease: "easeInOut" }
              : state === "loading"
                ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
                : undefined,
          }}
        >
          <Image
            src={mascotImages[state]}
            alt=""
            width={size}
            height={size}
            className="object-contain"
            priority
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
