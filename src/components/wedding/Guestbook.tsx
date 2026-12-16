import { useState, type FormEvent } from "react";
import { Heart, MessageCircleHeart, Send } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { sendBlessing } from "./blessings-data";

type SentBlessing = {
  name: string;
  message: string;
};

export function Guestbook() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [sent, setSent] = useState<SentBlessing | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) return;

    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      setStatus({ type: "error", text: "Please add your name and a blessing." });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      await sendBlessing(trimmedName, trimmedMessage);
      setSent({ name: trimmedName, message: trimmedMessage });
      setStatus({ type: "success", text: "Thank you for your blessing" });
      setName("");
      setMessage("");
    } catch {
      setStatus({
        type: "error",
        text: "We couldn't send your blessing. Your message is still here—please try again.",
      });
    } finally {
      setSending(false);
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
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="luxury-button mx-auto mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold"
              >
                <WhatsAppIcon className="size-4 text-[#25D366]" />
                Send to Ronald &amp; Silvia on WhatsApp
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
            <form onSubmit={submit} className="space-y-4">
              <label className="block">
                <span className="mb-2 block font-sans text-sm font-semibold text-foreground">
                  Your name
                </span>
                <input
                  name="name"
                  required
                  maxLength={60}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="form-control text-base"
                  placeholder="e.g. Aunty Mary"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex justify-between font-sans text-sm font-semibold text-foreground">
                  Your blessing
                  <span className="font-normal text-muted-foreground" aria-live="polite">
                    {message.length}/500
                  </span>
                </span>
                <textarea
                  name="message"
                  required
                  maxLength={500}
                  rows={4}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="form-control resize-none text-base"
                  placeholder="May God bless your journey together…"
                />
              </label>
              <div aria-live="polite" className="min-h-5 font-sans text-sm text-destructive">
                {status?.type === "error" && status.text}
              </div>
              <button
                type="submit"
                disabled={sending}
                className="luxury-button inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="size-4" aria-hidden="true" />
                {sending ? "Sending…" : "Send blessing"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
