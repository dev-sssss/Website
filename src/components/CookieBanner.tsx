import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem("cookie-consent")) setShow(true);
  }, []);
  const set = (v: "accepted" | "declined") => {
    localStorage.setItem("cookie-consent", v);
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-50 max-w-md rounded-xl border border-border bg-card/95 backdrop-blur-xl p-4 shadow-2xl"
        >
          <p className="text-sm text-foreground">
            We use cookies to enhance your browsing experience. See our{" "}
            <Link to="/privacy" className="underline text-[var(--brand-blue)]">
              Privacy Policy
            </Link>.
          </p>
          <div className="mt-3 flex gap-2 justify-end">
            <button onClick={() => set("declined")} className="px-3 py-1.5 text-xs rounded-md border border-border hover:bg-muted">
              Decline
            </button>
            <button onClick={() => set("accepted")} className="px-3 py-1.5 text-xs rounded-md bg-gradient-to-r from-[var(--brand-blue)] to-[var(--brand-gold)] text-white font-semibold">
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
