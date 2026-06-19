import { motion } from "framer-motion";
import logoAsset from "@/assets/logo.asset.json";

export function HeroLogo() {
  return (
    <div className="relative mx-auto h-[340px] w-[340px] sm:h-[420px] sm:w-[420px]">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute inset-0 rounded-full border border-[var(--brand-blue)]/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--brand-blue)]"
            style={{ transform: `rotate(${i * 30}deg) translateY(-2px)`, transformOrigin: "50% 170px" }}
          />
        ))}
      </motion.div>
      {/* Inner counter ring */}
      <motion.div
        className="absolute inset-10 rounded-full border border-[var(--brand-gold)]/40"
        animate={{ rotate: -360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--brand-gold)]"
            style={{ transform: `rotate(${i * 45}deg) translateY(-2px)`, transformOrigin: "50% 130px" }}
          />
        ))}
      </motion.div>
      {/* Pulse */}
      <motion.div
        className="absolute inset-16 rounded-full bg-[var(--brand-blue)]/10"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.15, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      {/* Logo */}
      <motion.img
        src={logoAsset.url}
        alt="Sensetronix Logo"
        className="absolute inset-0 m-auto h-[60%] w-[60%] object-contain drop-shadow-[0_0_40px_rgba(80,150,255,0.45)]"
        initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
