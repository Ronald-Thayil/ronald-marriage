import { useState } from "react";
import { Check, Copy, ExternalLink, Loader2, Map, MapPin } from "lucide-react";

export function LazyMap({
  title,
  name,
  coordinates,
}: {
  title: string;
  name: string;
  coordinates: string;
}) {
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="map-placeholder relative h-64 w-full shrink-0 overflow-hidden">
      {show && (
        <iframe
          title={title}
          src={`https://www.google.com/maps?q=${coordinates}&z=16&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 size-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-card text-primary shadow-soft">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <p className="font-display text-2xl text-foreground">{name}</p>
          <button
            type="button"
            onClick={() => setShow(true)}
            disabled={show}
            className="outline-button inline-flex min-h-11 items-center gap-2 rounded-full bg-card/80 px-5 py-2.5 font-sans text-sm font-semibold"
            aria-label={`View map for ${name}`}
          >
            {show ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Map className="size-4" aria-hidden="true" />
            )}
            {show ? "Loading map…" : "View map"}
          </button>
        </div>
      )}
    </div>
  );
}

const small =
  "outline-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2.5 font-sans text-sm font-semibold";

export function CopyAddressButton({ address }: { address: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const t = document.createElement("textarea");
      t.value = address;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" onClick={copy} className={small} aria-label="Copy address">
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? "Copied!" : "Copy address"}</span>
    </button>
  );
}

export function OpenInMapsLink({ coordinates, name }: { coordinates: string; name: string }) {
  return (
    <a
      href={`https://www.google.com/maps/search/?api=1&query=${coordinates}`}
      target="_blank"
      rel="noopener noreferrer"
      className={small}
      aria-label={`Open ${name} in Google Maps`}
    >
      <ExternalLink className="size-4" aria-hidden="true" /> Open in Maps
    </a>
  );
}
