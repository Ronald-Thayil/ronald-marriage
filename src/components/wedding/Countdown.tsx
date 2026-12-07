import { useEffect, useRef, useState, type ReactNode } from "react";
import { Heart } from "lucide-react";
import { confettiBurst } from "@/lib/effects";

// Absolute instant: 25 Jan 2027, 4:00 PM in Asia/Kolkata (UTC+05:30).
const WEDDING = Date.parse("2027-01-25T16:00:00+05:30");
const WEDDING_DAY = "2027-01-25";

const istDay = (ms: number) =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(ms);

function compute(now: number) {
  const diff = WEDDING - now;
  if (diff <= 0)
    return { phase: istDay(now) === WEDDING_DAY ? "today" : "after", parts: null } as const;
  return {
    phase: "before",
    parts: {
      Days: Math.floor(diff / 86400000),
      Hours: Math.floor(diff / 3600000) % 24,
      Minutes: Math.floor(diff / 60000) % 60,
      Seconds: Math.floor(diff / 1000) % 60,
    },
  } as const;
}

function Digit({ d }: { d: string }) {
  // Only the changed digit remounts (key change), triggering the slide-up.
  return (
    <span className="relative inline-block overflow-hidden">
      <span key={d} className="digit-slide inline-block" suppressHydrationWarning>
        {d}
      </span>
    </span>
  );
}

function Band({ children }: { children: ReactNode }) {
  return (
    <section data-reveal className="countdown-band relative px-5 py-24 text-center">
      <div className="relative z-10 mx-auto max-w-4xl">{children}</div>
    </section>
  );
}

export function Countdown({ decoration }: { decoration?: ReactNode }) {
  const [state, setState] = useState(() => compute(Date.now()));
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setState(compute(Date.now()));
    const t = window.setInterval(() => setState(compute(Date.now())), 1000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e) return;
        if (e.isIntersecting) {
          confettiBurst(40);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (state.phase !== "before") {
    const today = state.phase === "today";
    return (
      <Band>
        {decoration}
        <div ref={ref}>
          <Heart
            className="mx-auto size-10 fill-primary text-primary heartbeat"
            aria-hidden="true"
          />
          <h2 className="mt-4 font-display text-5xl text-foreground md:text-6xl">
            {today ? "Today's the day!" : "Thank you for celebrating with us"}
          </h2>
          <p className="mt-4 font-serif text-lg italic text-muted-foreground">
            {today
              ? "Ronald & Silvia are saying “I do” today."
              : "Your love and prayers made our day complete."}
          </p>
        </div>
      </Band>
    );
  }

  return (
    <Band>
      {decoration}
      <div ref={ref}>
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Counting every heartbeat
        </p>
        <h2 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
          Until we say “I do”
        </h2>
        <div
          className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5"
          role="timer"
          aria-label="Time until the wedding"
        >
          {Object.entries(state.parts).map(([label, value]) => {
            const text = String(value).padStart(2, "0");
            return (
              <div key={label} className="glass-panel rounded-lg px-3 py-6">
                <span
                  key={label === "Seconds" && mounted ? text : undefined}
                  className={`block ${label === "Seconds" && mounted ? "heartbeat" : ""}`}
                >
                  <strong
                    className="block font-display text-5xl font-normal tabular-nums text-foreground md:text-6xl"
                    suppressHydrationWarning
                  >
                    {mounted ? text.split("").map((d, i) => <Digit key={i} d={d} />) : text}
                  </strong>
                </span>
                <span className="mt-2 block font-sans text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Band>
  );
}
