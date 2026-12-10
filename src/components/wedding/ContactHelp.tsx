import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

const waText = encodeURIComponent(
  "Hello! I'm a guest for Ronald & Silvia's wedding and need a little help finding the venue. Could you please guide me?",
);

export function ContactHelp() {
  return (
    <section data-reveal className="px-5 py-20 md:py-24">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="font-display text-5xl text-foreground md:text-6xl">Need help finding us?</h2>
        <p className="mt-3 font-serif text-lg italic text-muted-foreground">
          Call us if you have any trouble reaching the venues.
        </p>
        <div data-reveal-item className="glass-panel mt-8 rounded-lg p-7 shadow-soft">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-secondary text-primary">
            <Phone className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            Family contact
          </p>
          <p className="mt-2 font-display text-3xl tabular-nums text-foreground">+91 97245 35585</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <a
              href="tel:+919724535585"
              className="luxury-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              aria-label="Call family contact at +91 97245 35585"
            >
              <Phone className="size-4" aria-hidden="true" /> Call now
            </a>
            <a
              href={`https://wa.me/919724535585?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="outline-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              aria-label="Message family contact on WhatsApp"
            >
           <WhatsAppIcon className="size-4 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
