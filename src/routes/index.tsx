import { createFileRoute } from "@tanstack/react-router";
import {
  CalendarDays,
  Church,
  Clock3,
  Cross,
  Bird,
  Heart,
  MapPin,
  Maximize2,
  MessageCircleHeart,
  Navigation,
  PartyPopper,
  Quote,
  Send,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { FormEvent, PointerEvent, useEffect, useRef, useState } from "react";
import heroImage from "../assets/ronald-silvia-hero.png";
import churchImage from "../assets/church-wedding.png";
import receptionImage from "../assets/reception.png";
import { confettiBurst } from "@/lib/effects";
import { HeroParticles } from "@/components/wedding/HeroParticles";
import { useScrollReveal } from "@/components/wedding/useScrollReveal";
import { AddToCalendar } from "@/components/wedding/AddToCalendar";
import { ContactHelp } from "@/components/wedding/ContactHelp";
import { Guestbook } from "@/components/wedding/Guestbook";
import { Countdown } from "@/components/wedding/Countdown";
import { CopyAddressButton, LazyMap, OpenInMapsLink } from "@/components/wedding/VenueExtras";

const weddingDate = new Date("2027-01-25T16:00:00+05:30");
const churchAddress =
  "Jerusalem Mar Thoma Syrian Church, Near Bopal Rd, Opposite Kanti Park, Bopal Gham, Bopal, Ahmedabad, Gujarat 380058";
const receptionAddress =
  "La Festiva Banquet, 2nd Floor, One45, Bhagwat, 202, Sarkhej - Gandhinagar Hwy, near Sola, Sola, Ahmedabad, Gujarat 380060";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ronald & Silvia — Wedding Invitation | 25 January 2027" },
      {
        name: "description",
        content:
          "Join Ronald and Silvia for their Christian wedding and reception in Ahmedabad on 25 January 2027.",
      },
      { property: "og:title", content: "Ronald & Silvia Are Getting Married" },
      {
        property: "og:description",
        content:
          "With joyful hearts, we invite you to celebrate our wedding on 25 January 2027 in Ahmedabad.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: WeddingInvitation,
});

function WeddingInvitation() {
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);
  return (
    <div ref={rootRef} className="overflow-hidden bg-background">
      <OpeningScratchInvitation />
      <Hero />
      <LoveNote />
      {/* Gallery — hidden for now, will be restored later */}
      {/* <Gallery /> */}
      <Timeline />
      <Countdown decoration={<FloatingHearts />} />
      <Venues />
      <Family />
      <Guestbook />
      {/* Rsvp — hidden for now, will be restored later */}
      {/* <Rsvp /> */}
      {/* Hashtag — hidden for now, will be restored later */}
      {/* <Hashtag /> */}
      <ContactHelp />
      <ThankYou />
    </div>
  );
}

function Hero() {
  return (
    <section
      className="hero-scene relative flex min-h-[100svh] items-center bg-background"
      aria-labelledby="hero-title"
    >
      <div className="floral-corner left-0 top-0" aria-hidden="true" />
      <div className="floral-corner bottom-0 right-0 rotate-180" aria-hidden="true" />
      <FloatingHearts />
      <HeroParticles />
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 py-20 md:grid-cols-[1fr_.9fr] md:px-10 lg:gap-16 lg:px-16">
        <div className="order-2 mx-auto max-w-xl text-center md:order-1 md:mx-0 md:text-left">
          <div className="mb-5 flex items-center justify-center gap-3 text-primary md:justify-start">
            <span className="h-px w-10 bg-primary/50" />
            <Cross className="size-4" aria-hidden="true" />
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em]">
              Two hearts, one promise
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>
          <p className="font-sans text-sm font-medium uppercase tracking-[0.26em] text-muted-foreground">
            With joyful hearts
          </p>
          <h1
            id="hero-title"
            className="mt-3 font-display text-[clamp(4rem,10vw,7.5rem)] leading-[0.78] text-foreground"
          >
            Ronald <span className="block py-3 text-[0.55em] italic text-primary">&</span> Silvia
          </h1>
          <p className="mx-auto mt-7 max-w-md font-serif text-lg italic leading-relaxed text-muted-foreground md:mx-0">
            invite you to share in the joy as they begin their forever, blessed by grace and
            surrounded by love.
          </p>
          <div className="mt-8 inline-flex items-center gap-4 border-y border-primary/25 py-4 font-sans text-sm uppercase tracking-[0.2em] text-foreground">
            <span>Monday</span>
            <Heart className="size-4 fill-primary text-primary" aria-hidden="true" />
            <span>25 · 01 · 2027</span>
          </div>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-center md:justify-start">
            <a
              href="#venues"
              className="luxury-button inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3 font-sans text-sm font-semibold"
            >
              <MapPin className="size-4" aria-hidden="true" /> View the venues
            </a>
          </div>
        </div>
        <div className="order-1 mx-auto w-full max-w-[18rem] md:order-2 md:max-w-md lg:max-w-lg">
          <div className="hero-portrait relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-lg border border-primary/20 bg-secondary shadow-soft">
            <img
              src={heroImage}
              alt="Illustration of Ronald and Silvia in wedding attire"
              width={1600}
              height={1200}
              fetchPriority="high"
              className="size-full object-cover object-[36%_center] md:object-[35%_center]"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/55 to-transparent"
              aria-hidden="true"
            />
          </div>
          <div
            className="mx-auto mt-4 flex w-3/4 items-center gap-3 text-primary/60"
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-primary/30" />
            <Heart className="size-4 fill-primary/20" />
            <span className="h-px flex-1 bg-primary/30" />
          </div>
        </div>
      </div>
      <a
        href="#our-story"
        aria-label="Scroll to our invitation"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="h-8 w-px animate-pulse bg-primary/60" />
      </a>
    </section>
  );
}

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[2] overflow-hidden" aria-hidden="true">
      {[12, 27, 46, 68, 82, 92].map((left, index) => (
        <Heart
          key={left}
          className="floating-heart absolute size-4 fill-primary/30 text-primary/30"
          style={{
            left: `${left}%`,
            animationDelay: `${index * 1.1}s`,
            animationDuration: `${7 + index}s`,
          }}
        />
      ))}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <div className="mb-3 flex items-center justify-center gap-3 text-primary">
        <span className="draw-line h-px w-8 origin-right bg-primary/40" />
        <Sparkles className="size-4" aria-hidden="true" />
        <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em]">
          {eyebrow}
        </span>
        <span className="draw-line h-px w-8 origin-left bg-primary/40" />
      </div>
      <h2 className="font-display text-5xl leading-tight text-foreground md:text-6xl">{title}</h2>
      {copy && (
        <p className="mx-auto mt-4 max-w-xl font-serif text-lg italic leading-relaxed text-muted-foreground">
          {copy}
        </p>
      )}
    </div>
  );
}

function LoveNote() {
  return (
    <section id="our-story" className="relative px-5 py-24 md:py-32">
      <div className="floral-corner left-0 top-0" />
      <div className="mx-auto max-w-3xl text-center">
        <Quote className="mx-auto mb-7 size-8 text-primary/50" aria-hidden="true" />
        <p className="font-display text-3xl leading-relaxed text-foreground md:text-5xl">
          “And now these three remain: faith, hope and love. But the greatest of these is love.”
        </p>
        <p className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          1 Corinthians 13:13
        </p>
        <div className="mt-10 flex justify-center gap-5 text-primary/60">
          <Bird className="size-6" />
          <Cross className="size-6" />
          <Bird className="size-6 -scale-x-100" />
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);
  const images = [
    {
      src: churchImage,
      alt: "Ronald and Silvia at their church wedding",
      label: "The sacred promise",
    },
    {
      src: receptionImage,
      alt: "Ronald and Silvia at their elegant reception",
      label: "An evening of joy",
    },
  ];
  return (
    <section className="bg-secondary/55 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our moments"
          title="A love worth celebrating"
          copy="A little glimpse of the day we have dreamed of, with space reserved for our favourite photographs."
        />
        <div className="grid gap-5 md:grid-cols-[1.15fr_.85fr]">
          {images.map((image, index) => (
            <button
              type="button"
              key={image.src}
              onClick={() => setSelected(image.src)}
              className={`gallery-frame group relative overflow-hidden rounded-lg text-left ${index === 0 ? "md:row-span-2" : ""}`}
              aria-label={`View ${image.label}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                width={1200}
                height={912}
                loading="lazy"
                className="aspect-[4/3] size-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-foreground/75 to-transparent p-6 pt-20 text-primary-foreground">
                <span className="font-display text-3xl">{image.label}</span>
                <Maximize2 className="size-5" />
              </span>
            </button>
          ))}
          <div className="photo-placeholder flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-primary/40 bg-background/60 p-7 text-center">
            <Heart className="mb-3 size-7 text-primary/60" />
            <p className="font-display text-2xl text-foreground">Our memories, coming soon</p>
            <p className="mt-2 text-sm text-muted-foreground">
              A special place for Ronald & Silvia’s photographs
            </p>
          </div>
        </div>
      </div>
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image"
          className="fixed inset-0 z-50 grid place-items-center bg-foreground/90 p-4"
          onClick={() => setSelected(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            className="absolute right-5 top-5 grid min-h-11 min-w-11 place-items-center rounded-full bg-background text-foreground"
            onClick={() => setSelected(null)}
          >
            <X />
          </button>
          <img
            src={selected}
            alt="Enlarged wedding illustration"
            className="max-h-[86vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  );
}

function Timeline() {
  const events = [
    {
      icon: Church,
      time: "04:00 PM",
      title: "Church Wedding",
      place: "Jerusalem Mar Thoma Syrian Church",
      image: churchImage,
      copy: "We exchange our vows before God, family and friends in a sacred celebration of love.",
    },
    {
      icon: PartyPopper,
      time: "07:00 PM",
      title: "Wedding Reception",
      place: "La Festiva Banquet",
      image: receptionImage,
      copy: "Join us for an elegant evening of dinner, laughter, music and memories.",
    },
  ];
  return (
    <section className="px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Save the date"
          title="Our wedding day"
          copy="Monday, the twenty-fifth of January, two thousand and twenty-seven."
        />
        <div className="relative grid gap-8 md:grid-cols-2 md:gap-12">
          <div className="absolute left-1/2 top-12 hidden h-[calc(100%-6rem)] w-px bg-primary/25 md:block" />
          {events.map(({ icon: Icon, ...event }) => (
            <article
              key={event.title}
              className="event-card overflow-hidden rounded-lg border border-border bg-card shadow-soft"
            >
              <img
                src={event.image}
                alt=""
                width={1200}
                height={912}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-7 text-center md:p-9">
                <span className="mx-auto mb-5 grid size-14 place-items-center rounded-full border border-primary/20 bg-secondary text-primary shadow-soft">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-primary">
                  {event.time}
                </p>
                <h3 className="mt-2 font-display text-4xl text-foreground">{event.title}</h3>
                <p className="mt-2 font-sans text-sm font-semibold text-foreground">
                  {event.place}
                </p>
                <p className="mt-4 font-serif italic leading-relaxed text-muted-foreground">
                  {event.copy}
                </p>
              </div>
            </article>
          ))}
        </div>
        <AddToCalendar />
      </div>
    </section>
  );
}

function OpeningScratchInvitation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const closeTimer = useRef<number | null>(null);
  const drawing = useRef(false);
  const completing = useRef(false);
  const scratchMoves = useRef(0);
  const previousPoint = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [autoClearing, setAutoClearing] = useState(false);

  const dismiss = () => {
    setRevealed(true);
    closeTimer.current = window.setTimeout(() => setOpen(false), 650);
  };

  // Once 60% is scratched: sweep the rest clear, wait 2 seconds, then open.
  const completeScratch = () => {
    if (completing.current) return;
    completing.current = true;
    setAutoClearing(true);
    confettiBurst(40);
    closeTimer.current = window.setTimeout(dismiss, 1700);
  };

  const evaluateProgress = (canvas: HTMLCanvasElement) => {
    if (completing.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let sampled = 0;
    let clear = 0;
    for (let i = 3; i < pixels.length; i += 64) {
      sampled++;
      if (pixels[i] === 0) clear++;
    }
    if (sampled > 0 && clear / sampled >= 0.5) completeScratch();
  };

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, [open]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !open) return;
    const rect = canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * pixelRatio);
    canvas.height = Math.round(rect.height * pixelRatio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(pixelRatio, pixelRatio);
    const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    gradient.addColorStop(0, "#a77b36");
    gradient.addColorStop(0.45, "#f3d893");
    gradient.addColorStop(1, "#a77b36");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(255,255,255,.94)";
    ctx.font = "600 12px Manrope, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SCRATCH HERE TO OPEN", rect.width / 2, rect.height / 2);
  }, [open]);

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed || completing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 54;
    ctx.beginPath();
    const start = previousPoint.current ?? point;
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    previousPoint.current = point;

    // Full-canvas readbacks are expensive — sample every few strokes.
    scratchMoves.current += 1;
    if (scratchMoves.current % 6 === 0) evaluateProgress(canvas);
  };

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scratch-title"
      className={`invitation-gate fixed inset-0 z-[100] grid place-items-center overflow-y-auto p-4 transition duration-700 ${revealed ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <div
        className={`invitation-gate-card relative my-auto w-full max-w-xl overflow-hidden rounded-lg border border-primary/25 bg-card p-5 text-center shadow-2xl transition duration-700 md:p-8 ${revealed ? "scale-105 opacity-0" : "scale-100 opacity-100"}`}
      >
        <div className="mb-5 flex items-center justify-center gap-3 text-primary">
          <Bird className="size-5" aria-hidden="true" />
          <Cross className="size-4" aria-hidden="true" />
          <Bird className="size-5 -scale-x-100" aria-hidden="true" />
        </div>
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-primary">
          A wedding invitation
        </p>
        <h2 id="scratch-title" className="mt-2 font-display text-5xl text-foreground md:text-6xl">
          Ronald & Silvia
        </h2>
        <p className="mx-auto mt-3 max-w-sm font-serif text-lg italic text-muted-foreground">
          A little surprise is waiting beneath the gold.
        </p>
        <div className="mx-auto mt-6 max-w-md rounded-lg border border-primary/20 bg-secondary p-2 shadow-soft">
          <div className="relative aspect-[2/1] overflow-hidden rounded-md bg-background">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
              <CalendarDays className="mb-2 size-6 text-primary" />
              <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                Save our date
              </p>
              <p className="mt-1 font-display text-3xl text-foreground md:text-4xl">
                25 January 2027
              </p>
              <p className="mt-1 font-serif italic text-primary">Monday · Ahmedabad</p>
            </div>
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 size-full touch-none cursor-crosshair transition-opacity duration-700 ${autoClearing ? "pointer-events-none opacity-0" : "opacity-100"}`}
              onPointerDown={(event) => {
                drawing.current = true;
                previousPoint.current = null;
                event.currentTarget.setPointerCapture(event.pointerId);
                scratch(event);
              }}
              onPointerMove={scratch}
              onPointerUp={() => {
                drawing.current = false;
                previousPoint.current = null;
                if (canvasRef.current) evaluateProgress(canvasRef.current);
              }}
              onPointerCancel={() => {
                drawing.current = false;
                previousPoint.current = null;
                if (canvasRef.current) evaluateProgress(canvasRef.current);
              }}
              aria-label="Scratch away sixty percent to reveal the wedding date and open the invitation"
            />
          </div>
        </div>
        <p className="mt-4 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Scratch 50% to enter
        </p>
        <button
          type="button"
          onClick={dismiss}
          className="mt-4 min-h-11 px-4 font-sans text-xs font-semibold text-primary underline underline-offset-4"
        >
          Open invitation without scratching
        </button>
      </div>
    </div>
  );
}

function Venues() {
  const venues = [
    {
      type: "Church Wedding",
      time: "4:00 PM",
      name: "Jerusalem Mar Thoma Syrian Church",
      address: churchAddress,
      coordinates: "23.0358373,72.4615957",
      directions: "2FP7+8MM",
      icon: Church,
    },
    {
      type: "Reception",
      time: "7:00 PM",
      name: "La Festiva Banquet",
      address: receptionAddress,
      coordinates: "23.0876632,72.5253512",
      directions: receptionAddress,
      icon: PartyPopper,
    },
  ];
  return (
    <section id="venues" className="scroll-mt-6 bg-secondary/55 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Join us"
          title="The celebration awaits"
          copy="Two beautiful settings, one unforgettable day in Ahmedabad."
        />
        <div className="grid items-stretch gap-7 lg:grid-cols-2">
          {venues.map(({ icon: Icon, ...venue }) => (
            <article
              key={venue.type}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-soft"
            >
              <LazyMap
                title={`${venue.type} venue map — ${venue.name}`}
                name={venue.name}
                coordinates={venue.coordinates}
              />
              <div className="flex flex-1 flex-col p-7 md:p-9">
                <div className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                      {venue.type} · {venue.time}
                    </p>
                    <h3 className="mt-2 font-display text-3xl text-foreground">{venue.name}</h3>
                    <p className="mt-3 flex gap-2 text-base leading-relaxed text-muted-foreground">
                      <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                      {venue.address}
                    </p>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {/* <CopyAddressButton address={venue.address} /> */}
                  <OpenInMapsLink coordinates={venue.coordinates} name={venue.name} />
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(venue.directions)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-button inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm font-semibold"
                  >
                    <Navigation className="size-4" aria-hidden="true" /> Get directions
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Family() {
  return (
    <section className="relative px-5 py-24 md:py-32">
      <div className="floral-corner right-0 top-0 -scale-x-100" />
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="With their blessings"
          title="Meet our families"
          copy="Together with our parents, we joyfully invite you to witness and celebrate this new beginning."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <FamilyCard
            title="The groom"
            name="Ronald"
            familyName="The Thayil family"
            members={[
              // Add grand mother
              { role: "Grandmother", name: "Kunjamma Thayil" },
              { role: "Father", name: "Rajesh Thayil" },
              { role: "Mother", name: "Omana Thayil" },
              { role: "Brother", name: "Robinson Thayil" },
              { role: "Sister-in-law", name: "Blessy Thayil" },
            ]}
          />
          <FamilyCard
            title="The bride"
            name="Silvia"
            familyName="The Varghese family"
            members={[
              { role: "Father", name: "Reji Varghese" },
              { role: "Mother", name: "Soji Reji" },
              { role: "Brother", name: "Rejit Varghese" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

function FamilyCard({
  title,
  name,
  familyName,
  members,
}: {
  title: string;
  name: string;
  familyName: string;
  members: { role: string; name: string }[];
}) {
  return (
    <article className="glass-panel rounded-lg border border-primary/15 p-8 text-center shadow-soft md:p-10">
      <Users className="mx-auto mb-4 size-6 text-primary/70" />
      <p className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-primary">
        {title}
      </p>
      <h3 className="mt-2 font-display text-5xl text-foreground">{name}</h3>
      <p className="mt-1 font-serif text-sm italic text-muted-foreground">{familyName}</p>
      <div className="mx-auto my-6 h-px w-14 bg-primary/30" />
      <ul className="mx-auto grid max-w-xs gap-3 text-left">
        {members.map((member) => (
          <li
            key={`${member.role}-${member.name}`}
            className="flex items-baseline justify-between gap-4 rounded-md border border-primary/10 bg-background/60 px-4 py-3"
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {member.role}
            </span>
            <span className="font-serif text-lg leading-snug text-foreground">{member.name}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Rsvp() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <section id="rsvp" className="rsvp-band px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Répondez s’il vous plaît"
          title="Will you join us?"
          copy="Your presence would make our celebration complete. Kindly share your plans with us."
        />
        {sent ? (
          <div className="glass-panel rounded-lg p-12 text-center shadow-soft">
            <MessageCircleHeart className="mx-auto size-12 text-primary" />
            <h3 className="mt-5 font-display text-4xl text-foreground">Thank you, with love!</h3>
            <p className="mt-3 font-serif text-lg italic text-muted-foreground">
              Your response has been noted for Ronald & Silvia’s celebration.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="outline-button mt-7 min-h-11 rounded-full px-6 py-2.5 font-sans text-sm font-semibold"
            >
              Send another response
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="glass-panel grid gap-5 rounded-lg p-6 shadow-soft md:grid-cols-2 md:p-10"
          >
            <Field label="Guest name" name="name" placeholder="Your full name" required />
            <Field
              label="Phone number"
              name="phone"
              placeholder="Your contact number"
              type="tel"
              required
            />
            <Field
              label="Number of guests"
              name="guests"
              type="number"
              min="1"
              max="10"
              placeholder="1"
              required
            />
            <label className="grid gap-2 font-sans text-sm font-semibold text-foreground">
              Will you attend?
              <select name="attendance" required className="form-control">
                <option value="">Choose an option</option>
                <option>Joyfully attending</option>
                <option>Unable to attend</option>
              </select>
            </label>
            <label className="grid gap-2 font-sans text-sm font-semibold text-foreground md:col-span-2">
              A message for the couple
              <textarea
                name="message"
                rows={4}
                placeholder="Share your blessings and wishes…"
                className="form-control resize-none"
              />
            </label>
            <button
              type="submit"
              className="luxury-button inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-sans text-sm font-semibold md:col-span-2"
            >
              <Send className="size-4" /> Send RSVP
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field(props: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  min?: string;
  max?: string;
}) {
  const { label, ...inputProps } = props;
  return (
    <label className="grid gap-2 font-sans text-sm font-semibold text-foreground">
      {label}
      <input {...inputProps} className="form-control" />
    </label>
  );
}

function Hashtag() {
  return (
    <section className="px-5 py-20 text-center">
      <Heart className="mx-auto size-6 fill-primary/20 text-primary" />
      <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
        Share the love
      </p>
      <h2 className="mt-3 font-display text-5xl text-primary md:text-7xl">#RonaldWedsSilvia</h2>
      <p className="mx-auto mt-4 max-w-lg font-serif text-lg italic text-muted-foreground">
        Tag your favourite moments so we can relive every smile, blessing and happy tear.
      </p>
    </section>
  );
}

function ThankYou() {
  return (
    <footer className="thank-you relative min-h-[70vh] overflow-hidden px-5 py-24 text-center">
      <img
        src={heroImage}
        alt=""
        width={1600}
        height={1200}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-background/80 backdrop-blur-[2px]" />
      <div className="relative z-10 mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center">
        <Bird className="mb-5 size-8 text-primary" />
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          From our hearts to yours
        </p>
        <h2 className="mt-4 font-display text-6xl text-foreground md:text-8xl">Thank you</h2>
        <p className="mt-5 max-w-xl font-serif text-xl italic leading-relaxed text-muted-foreground">
          For your prayers, your love, and for being part of the beautiful story God is writing for
          us.
        </p>
        <div className="mt-8 flex items-center gap-4 text-primary">
          <span className="h-px w-12 bg-primary/40" />
          <Heart className="size-5 fill-primary" />
          <span className="h-px w-12 bg-primary/40" />
        </div>
        <p className="mt-6 font-display text-4xl text-foreground">Ronald & Silvia</p>
      </div>
    </footer>
  );
}
