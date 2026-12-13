import { motion, useScroll, useSpring } from "framer-motion";

const ScrollProgress = () => {
  // UI ENHANCEMENT: subtle scroll progress indicator (no content/text changes).
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.2,
  });

  return (
    <motion.div
      className="fixed left-0 top-15 h-[8px] w-full origin-left bg-accent/80 z-[1200]"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
