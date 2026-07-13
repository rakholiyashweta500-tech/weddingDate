"use client";

import { motion } from "framer-motion";
import { wedding } from "@/data/wedding";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.712 6.4L3.2 28.8l6.56-1.72a12.74 12.74 0 0 0 6.244 1.62h.005c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.332-6.635-3.75-9.052A12.7 12.7 0 0 0 16.004 3.2zm0 2.133a10.63 10.63 0 0 1 7.545 3.126 10.6 10.6 0 0 1 3.122 7.541c0 5.885-4.788 10.667-10.667 10.667h-.004a10.6 10.6 0 0 1-5.406-1.48l-.388-.23-4.03 1.057 1.076-3.93-.253-.403a10.6 10.6 0 0 1-1.626-5.68c0-5.884 4.787-10.667 10.667-10.667z" />
      <path d="M11.86 9.6c-.243 0-.637.09-.97.454-.334.363-1.273 1.244-1.273 3.033s1.303 3.518 1.484 3.76c.181.242 2.53 3.867 6.152 5.417.732.316 1.303.505 1.748.646.735.234 1.403.2 1.932.121.59-.088 1.816-.742 2.072-1.458.256-.716.256-1.33.18-1.458-.076-.128-.279-.204-.583-.356-.303-.152-1.796-.886-2.075-.988-.279-.101-.482-.152-.685.152-.203.303-.786.988-.964 1.19-.178.203-.355.228-.658.076-.303-.152-1.28-.472-2.44-1.505-.902-.804-1.51-1.797-1.688-2.1-.178-.303-.019-.467.133-.618.136-.136.303-.354.455-.531.152-.178.203-.304.304-.507.101-.203.05-.38-.026-.531-.076-.152-.667-1.65-.938-2.257-.246-.55-.497-.475-.685-.485-.177-.008-.38-.01-.583-.01z" />
    </svg>
  );
}

/** Fixed bottom-left green pill with pulse + shimmer, matching .floating-cta. */
export default function FloatingWhatsApp() {
  const { contact } = wedding;

  return (
    <motion.a
      href={contact.whatsapp}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-7 left-7 z-[60] flex items-center gap-2.5 overflow-hidden rounded-pill border border-white/40 px-6 py-3.5 font-sans text-[0.85rem] font-bold uppercase tracking-[0.1em] text-white animate-cta"
      style={{
        background:
          "linear-gradient(135deg,#25d366,#128c7e,#25d366) 0 0/200% 200%",
        boxShadow: "0 8px 32px #25d36666, inset 0 2px 4px #ffffff80",
        textShadow: "0 1px 2px #0003",
      }}
      aria-label={contact.whatsappLabel}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">{contact.whatsappLabel}</span>
      {/* shimmer sweep */}
      <span className="pointer-events-none absolute inset-0 animate-shimmer bg-[linear-gradient(90deg,#fff0_0%,#fff9_50%,#fff0_100%)] bg-[length:200%_100%]" />
    </motion.a>
  );
}
