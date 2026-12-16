import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircleHeart } from "lucide-react";
import { useEffect, useState } from "react";
import {
  fetchBlessings,
  formatBlessingDate,
  type Blessing,
} from "@/components/wedding/blessings-data";

const PAGE_SIZE = 12;

export const Route = createFileRoute("/wishes")({
  head: () => ({
    meta: [
      { title: "Wishes & Blessings | Ronald & Silvia" },
      {
        name: "description",
        content: "Read the wishes and blessings shared for Ronald and Silvia.",
      },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: WishesPage,
});

function WishesPage() {
  const [wishes, setWishes] = useState<Blessing[] | null>(null);
  const [error, setError] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setWishes(null);
    setError(false);
    fetchBlessings(controller.signal)
      .then(setWishes)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [reloadKey]);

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
          ) : error ? (
            <div className="rounded-lg bg-card p-8 text-center">
              <p className="font-serif text-lg italic text-muted-foreground">
                We couldn&apos;t load the blessings right now. Please try again a little later.
              </p>
              <button
                type="button"
                onClick={() => setReloadKey((key) => key + 1)}
                className="outline-button mt-5 min-h-11 rounded-full px-6 py-2.5 font-sans text-sm font-semibold"
              >
                Try again
              </button>
            </div>
          ) : wishes?.length === 0 ? (
            <p className="rounded-lg bg-card p-8 text-center font-serif text-lg italic text-muted-foreground">
              There are no blessings to read just yet.
            </p>
          ) : (
            <>
              <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
                {wishes?.slice(0, visible).map((wish, index) => (
                  <li
                    key={`${wish.date}-${wish.name}-${index}`}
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
                        {formatBlessingDate(wish.date)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {visible < (wishes?.length ?? 0) && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisible((count) => count + PAGE_SIZE)}
                    className="outline-button min-h-11 rounded-full px-6 py-2.5 font-sans text-sm font-semibold"
                  >
                    Show more
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
