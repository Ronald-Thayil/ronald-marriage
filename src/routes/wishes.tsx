import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircleHeart } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { formatDate, readMine, type Wish } from "@/components/wedding/wishes-data";

const PAGE_SIZE = 12;

export const Route = createFileRoute("/wishes")({
  head: () => ({
    meta: [
      { title: "Wishes & Blessings | Ronald & Silvia" },
      {
        name: "description",
        content: "Read the wishes and blessings shared for Ronald and Silvia.",
      },
    ],
  }),
  component: WishesPage,
});

function WishesPage() {
  const [wishes, setWishes] = useState<Wish[] | null>(null);
  const [mine, setMine] = useState<Wish[]>([]);
  const [error, setError] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    setMine(readMine());
    fetch("/wishes.json")
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      })
      .then((data: unknown) => setWishes(Array.isArray(data) ? data : []))
      .catch(() => setError(true));
  }, []);

  const all = useMemo(() => {
    const approved = [...(wishes ?? [])].sort((a, b) => b.date.localeCompare(a.date));
    return [...[...mine].reverse(), ...approved];
  }, [wishes, mine]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/70 bg-secondary/40 px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 font-sans text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the invitation
          </Link>
          <span className="hidden font-display text-xl text-foreground sm:inline">
            Ronald &amp; Silvia
          </span>
        </div>
      </header>

      <main className="px-5 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <MessageCircleHeart className="mx-auto size-7 text-primary" aria-hidden="true" />
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.24em] text-primary">
              From the people we love
            </p>
            <h1 className="mt-3 font-display text-5xl leading-tight text-foreground md:text-7xl">
              Wishes &amp; blessings
            </h1>
            <p className="mt-4 font-serif text-lg italic text-muted-foreground">
              Kind words gathered for the beginning of a beautiful life together.
            </p>
          </div>

          {wishes === null && !error ? (
            <div
              className="columns-1 gap-4 sm:columns-2 lg:columns-3"
              aria-busy="true"
              aria-label="Loading wishes"
            >
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="mb-4 h-32 animate-pulse break-inside-avoid rounded-lg bg-card/70"
                />
              ))}
            </div>
          ) : error && mine.length === 0 ? (
            <p className="rounded-lg bg-card p-8 text-center font-serif text-lg italic text-muted-foreground">
              We couldn't load the blessings right now. Please try again a little later.
            </p>
          ) : all.length === 0 ? (
            <p className="rounded-lg bg-card p-8 text-center font-serif text-lg italic text-muted-foreground">
              There are no blessings to read just yet. Leave the first one for the couple.
            </p>
          ) : (
            <>
              <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {all.slice(0, visible).map((wish, index) => (
                  <li
                    key={wish.id}
                    className={`mb-4 break-inside-avoid rounded-lg border border-border p-5 shadow-soft ${
                      index % 3 === 0 ? "bg-card" : index % 3 === 1 ? "bg-secondary/70" : "bg-muted"
                    }`}
                  >
                    <p className="font-serif text-lg italic leading-relaxed text-foreground">
                      “{wish.message}”
                    </p>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <p className="font-sans text-sm font-semibold text-foreground">
                        — {wish.name}
                      </p>
                      <p className="font-sans text-xs text-muted-foreground">
                        {formatDate(wish.date)}
                      </p>
                    </div>
                    {wish.mine && (
                      <span className="mt-2 inline-block rounded-full bg-primary/10 px-2.5 py-0.5 font-sans text-xs font-semibold text-primary">
                        Sent by you
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              {visible < all.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisible((count) => count + PAGE_SIZE)}
                    className="outline-button min-h-11 rounded-full px-6 py-2.5 font-sans text-sm font-semibold"
                  >
                    Load more wishes
                  </button>
                </div>
              )}
            </>
          )}

          <div className="mt-14 text-center">
            <Link
              to="/"
              hash="guestbook"
              className="luxury-button inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-sans text-sm font-semibold"
            >
              Leave a blessing
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
