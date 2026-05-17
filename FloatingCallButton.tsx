import { Phone } from "lucide-react";
import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/contact";

export function FloatingCallButton() {
  return (
    <a
      href={PHONE_TEL}
      aria-label={`Appeler ${PHONE_DISPLAY}`}
      className="md:hidden fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/40 ring-1 ring-black/20 active:scale-95 transition-transform"
    >
      <Phone className="w-6 h-6" />
    </a>
  );
}
