import { CalendarPlus, Download } from "lucide-react";

type CalEvent = {
  id: string;
  title: string;
  start: string; // local Asia/Kolkata, YYYYMMDDTHHMMSS
  end: string;
  label: string;
  location: string;
  description: string;
};

const events: CalEvent[] = [
  {
    id: "church",
    title: "Ronald & Silvia – Church Wedding",
    start: "20270125T160000",
    end: "20270125T173000",
    label: "25 Jan 2027 · 4:00 – 5:30 PM IST",
    location:
      "Jerusalem Mar Thoma Syrian Church, Near Bopal Rd, Opposite Kanti Park, Bopal Gham, Bopal, Ahmedabad, Gujarat 380058",
    description: "Holy Matrimony of Ronald & Silvia. We would be blessed by your presence.",
  },
  {
    id: "reception",
    title: "Ronald & Silvia – Wedding Reception",
    start: "20270125T190000",
    end: "20270125T220000",
    label: "25 Jan 2027 · 7:00 – 10:00 PM IST",
    location:
      "La Festiva Banquet, 2nd Floor, One45, Bhagwat, 202, Sarkhej - Gandhinagar Hwy, near Sola, Sola, Ahmedabad, Gujarat 380060",
    description: "Wedding reception of Ronald & Silvia — dinner, music and celebration.",
  },
];

const googleUrl = (e: CalEvent) =>
  `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${e.start}/${e.end}`,
    ctz: "Asia/Kolkata",
    location: e.location,
    details: e.description,
  }).toString()}`;

const esc = (s: string) =>
  s
    .replace(/\\/g, "\\\\")
    .replace(/([,;])/g, "\\$1")
    .replace(/\n/g, "\\n");

function buildIcs(list: CalEvent[]) {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ronald & Silvia//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
    ...list.flatMap((e) => [
      "BEGIN:VEVENT",
      `UID:${e.id}-20270125@ronald-silvia-wedding`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Asia/Kolkata:${e.start}`,
      `DTEND;TZID=Asia/Kolkata:${e.end}`,
      `SUMMARY:${esc(e.title)}`,
      `LOCATION:${esc(e.location)}`,
      `DESCRIPTION:${esc(e.description)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${esc(e.title)} is tomorrow`,
      "TRIGGER:-P1D",
      "END:VALARM",
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

function download(list: CalEvent[], filename: string) {
  const blob = new Blob([buildIcs(list)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const btn =
  "outline-button inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2";

export function AddToCalendar() {
  return (
    <div
      className="mx-auto mt-14 max-w-4xl rounded-lg border border-border bg-card/80 p-6 text-center shadow-soft md:p-10"
      data-reveal-item
    >
      <CalendarPlus className="mx-auto size-7 text-primary" aria-hidden="true" />
      <h3 className="mt-3 font-display text-4xl text-foreground">Add to calendar</h3>
      <p className="mt-2 font-serif text-lg italic text-muted-foreground">
        So you never miss a moment.
      </p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {events.map((e) => (
          <div key={e.id} className="rounded-lg border border-primary/15 bg-background/70 p-5">
            <p className="font-display text-2xl text-foreground">{e.title.split("– ")[1]}</p>
            <p className="mt-1 font-sans text-sm text-muted-foreground">{e.label}</p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <a
                href={googleUrl(e)}
                target="_blank"
                rel="noopener noreferrer"
                className={btn}
                aria-label={`Add ${e.title} to Google Calendar`}
              >
                <CalendarPlus className="size-4" aria-hidden="true" /> Google Calendar
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
