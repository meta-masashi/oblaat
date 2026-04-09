"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type MascotState = "idle" | "loading" | "complete";

interface LoadingOverlayProps {
  isVisible: boolean;
  mascotState: MascotState;
}

const mascotImages: Record<MascotState, string> = {
  idle: "/mascot/mascot-idle.png",
  loading: "/mascot/mascot-loading.png",
  complete: "/mascot/mascot-complete.png",
};

const stateMessages: Record<MascotState, string> = {
  idle: "",
  loading: "感情をオブラートに包んでいます…",
  complete: "変換完了！",
};

export default function LoadingOverlay({
  isVisible,
  mascotState,
}: LoadingOverlayProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg-primary/80 backdrop-blur-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mascotState}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{
                opacity: 1,
                scale: 1,
                ...(mascotState === "loading" && {
                  y: [0, -8, 0, 8, 0],
                  rotate: [0, 5, -5, 5, 0],
                }),
                ...(mascotState === "complete" && {
                  scale: [0.5, 1.3, 0.9, 1.1, 1],
                }),
              }}
              exit={{ opacity: 0, scale: 0.3 }}
              transition={{
                opacity: { duration: 0.3 },
                scale: { duration: mascotState === "complete" ? 0.8 : 0.4, ease: "easeOut" },
                y: mascotState === "loading"
                  ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  : undefined,
                rotate: mascotState === "loading"
                  ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  : undefined,
              }}
              className="flex flex-col items-center"
            >
              <Image
                src={mascotImages[mascotState]}
                alt=""
                width={200}
                height={200}
                className="object-contain"
                priority
              />
            </motion.div>
          </AnimatePresence>

          <motion.p
            key={`msg-${mascotState}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.3 }}
            className="mt-6 text-[16px] font-medium text-text-secondary"
          >
            {stateMessages[mascotState]}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
