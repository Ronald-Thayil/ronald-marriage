export type Wish = {
  id: number | string;
  name: string;
  message: string;
  date: string;
  mine?: boolean;
};

export const STORAGE_KEY = "my-wishes";

export function readMine(): Wish[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map((wish: Wish) => ({ ...wish, mine: true })) : [];
  } catch {
    return [];
  }
}

export const formatDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};
