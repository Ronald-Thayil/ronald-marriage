import { FormEvent, useState } from "react";
import { Heart, MessageCircleHeart, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { readMine, STORAGE_KEY, type Wish } from "./wishes-data";

const RATE_KEY = "my-wishes-last";

export function Guestbook() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [honey, setHoney] = useState("");
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [sent, setSent] = useState<Wish | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honey) return;
    const n = name.trim();
    const m = message.trim();
    if (!n || !m) return setStatus({ type: "error", text: "Please add your name and a blessing." });
    if (n.length > 40 || m.length > 200)
      return setStatus({ type: "error", text: "Please keep it a little shorter." });
    let last = 0;
    try {
      last = Number(localStorage.getItem(RATE_KEY) || 0);
    } catch {
      /* ignore */
    }
    const wait = 30 - Math.floor((Date.now() - last) / 1000);
    if (wait > 0)
      return setStatus({
        type: "error",
        text: `Please wait ${wait}s before sending another blessing.`,
      });

    const wish: Wish = {
      id: `me-${Date.now()}`,
      name: n,
      message: m,
      date: new Date().toISOString().slice(0, 10),
    };
    const nextMine = [...readMine().map(({ mine: _mine, ...w }) => w), wish];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextMine));
      localStorage.setItem(RATE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setSent(wish);
    setStatus({ type: "success", text: "Thank you for your blessing" });
    setName("");
    setMessage("");

    // Netlify Forms backup — silently ignored when not hosted on Netlify.
    try {
      await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "wishes", name: n, message: m }).toString(),
      });
    } catch {
      /* ignore */
    }
  };

  const waLink = sent
    ? `https://wa.me/918487840846?text=${encodeURIComponent(`A blessing for Ronald & Silvia from ${sent.name}:\n\n${sent.message}`)}`
    : "";

  return (
    <section id="guestbook" data-reveal className="bg-secondary/40 px-5 py-24 md:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <MessageCircleHeart className="mx-auto size-7 text-primary" aria-hidden="true" />
          <h2 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
            Leave a blessing
          </h2>
          <p className="mt-4 font-serif text-lg italic text-muted-foreground">
            Add a few words of love for Ronald &amp; Silvia.
          </p>
          <Link
            to="/wishes"
            className="mt-5 inline-flex min-h-11 items-center font-sans text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
          >
            Read the wishes &amp; blessings
          </Link>
        </div>

        <div
          data-reveal-item
          className="glass-panel mx-auto max-w-xl rounded-lg p-6 shadow-soft md:p-8"
        >
          {status?.type === "success" && sent ? (
            <div className="text-center" aria-live="polite">
              <Heart
                className="guestbook-heart mx-auto size-14 fill-primary text-primary"
                aria-hidden="true"
              />
              <p className="mt-4 font-display text-3xl text-foreground">{status.text}</p>
              {/* <Link
                to="/wishes"
                className="luxury-button mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              >
                Read the wishes
              </Link> */}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-button mx-auto mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" /> Send to Ronald &amp; Silvia on WhatsApp
              </a>
              <button
                type="button"
                onClick={() => {
                  setStatus(null);
                  setSent(null);
                }}
                className="mt-2 block min-h-11 w-full font-sans text-sm font-semibold text-primary underline-offset-4 hover:underline"
              >
                Write another blessing
              </button>
            </div>
          ) : (
            <form
              name="wishes"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={submit}
              className="space-y-4"
              noValidate
            >
              <input type="hidden" name="form-name" value="wishes" />
              <p className="hidden">
                <label>
                  Don't fill this out:{" "}
                  <input
                    name="bot-field"
                    value={honey}
                    onChange={(e) => setHoney(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </label>
              </p>
              <label className="block">
                <span className="mb-2 block font-sans text-sm font-semibold text-foreground">
                  Your name
                </span>
                <input
                  name="name"
                  required
                  maxLength={40}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="form-control text-base"
                  placeholder="e.g. Aunty Mary"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex justify-between font-sans text-sm font-semibold text-foreground">
                  Your blessing
                  <span className="font-normal text-muted-foreground" aria-live="polite">
                    {message.length}/200
                  </span>
                </span>
                <textarea
                  name="message"
                  required
                  maxLength={200}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="form-control resize-none text-base"
                  placeholder="May God bless your journey together…"
                />
              </label>
              <div aria-live="polite" className="min-h-5 font-sans text-sm text-destructive">
                {status?.type === "error" && status.text}
              </div>
              <button
                type="submit"
                className="luxury-button inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              >
                <Send className="size-4" aria-hidden="true" /> Send blessing
              </button>
              <p className="text-center font-sans text-xs text-muted-foreground">
                Your blessing will appear for everyone after the couple approves it.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
