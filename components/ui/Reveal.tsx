import type { ReactNode } from "react";
import * as motion from "motion/react-client";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

export default function Reveal({
  children,
  className="",
}: RevealProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.25,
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
