import { Icon } from "@iconify/react";
import { Mail, Phone } from "lucide-react";
import { CLINIC_NAME } from "@/lib/types";
import { CLINIC_EMAIL, MAIN_PHONE_DISPLAY, MAIN_PHONE_HREF, SOCIALS } from "@/lib/clinics";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="scroll-mt-24 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 md:flex-row md:justify-between">
        <a href="#home" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white">
            <Icon icon="mdi:tooth-outline" width={20} height={20} />
          </span>
          <span className="text-lg font-semibold tracking-tight">{CLINIC_NAME}</span>
        </a>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70">
          <a href={MAIN_PHONE_HREF} className="flex items-center gap-2 transition-colors hover:text-white">
            <Phone className="h-4 w-4" /> {MAIN_PHONE_DISPLAY}
          </a>
          <a href={`mailto:${CLINIC_EMAIL}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <Mail className="h-4 w-4" /> {CLINIC_EMAIL}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-[0.2em] text-white/45">Follow us</span>
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/30 hover:bg-white/10"
            >
              <Icon icon={s.icon} width={18} height={18} />
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/50">
        &copy; {year} {CLINIC_NAME}. All rights reserved. &middot; Miami &middot; New York &middot; Boston
      </div>
    </footer>
  );
}
