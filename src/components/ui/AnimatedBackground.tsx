import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-grid opacity-30" />

      <motion.div
        className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full blur-[120px] opacity-25"
        style={{ background: "radial-gradient(circle, rgb(230 172 172), transparent 70%)" }}
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] rounded-full blur-[140px] opacity-20"
        style={{ background: "radial-gradient(circle, rgb(153 194 255), transparent 70%)" }}
        animate={{
          x: [0, -50, 40, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.9, 1.05, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-[40%] right-[30%] w-[300px] h-[300px] rounded-full blur-[100px] opacity-15"
        style={{ background: "radial-gradient(circle, rgb(69 17 17), transparent 70%)" }}
        animate={{
          x: [0, 40, -20, 0],
          y: [0, 20, -30, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(255,248,247,.15) 0%, rgb(255 248 247) 92%), linear-gradient(to top, rgba(255,248,247,.1) 0%, rgb(255 248 247) 92%)",
        }}
      />
    </div>
  );
}
