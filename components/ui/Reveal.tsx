import type { ReactNode } from "react";
import * as motion from "motion/react-client";

type RevealDirection = "up" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
};

export default function Reveal({
  children,
  className = "",
  direction = "up",
}: RevealProps) {
  const initialPositions = {
    up: { x: 0, y: 20 },
    left: { x: -24, y: 0 },
    right: { x: 24, y: 0 },
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...initialPositions[direction],
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: direction === "up" ? 0.25 : 0.15,
        margin: "0px 0px -64px 0px",
      }}
      transition={{
        duration: 0.9,
        ease: "easeOut",
      }}
      className={`scroll-reveal ${className}`}
    >
      {children}
    </motion.div>
  );
}
