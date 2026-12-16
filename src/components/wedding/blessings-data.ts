export type Blessing = {
  date: string;
  name: string;
  message: string;
};

const apiUrl = import.meta.env["VITE_BLESSINGS_API_URL"];

function getApiUrl() {
  if (!apiUrl) {
    throw new Error("VITE_BLESSINGS_API_URL is not configured.");
  }
  return apiUrl;
}

function isBlessing(value: unknown): value is Blessing {
  return (
    typeof value === "object" &&
    value !== null &&
    "date" in value &&
    typeof value.date === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export async function fetchBlessings(signal?: AbortSignal): Promise<Blessing[]> {
  const response = await fetch(getApiUrl(), { signal: signal ?? null });
  if (!response.ok) {
    throw new Error(`Loading blessings failed (${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data) || !data.every(isBlessing)) {
    throw new Error("The blessings response has an unexpected format.");
  }
  return data.filter(isBlessing);
}

export async function sendBlessing(name: string, message: string): Promise<void> {
  const response = await fetch(getApiUrl(), {
    method: "POST",
    body: new URLSearchParams({ name, message }),
  });
  if (!response.ok) {
    throw new Error(`Sending blessing failed (${response.status}).`);
  }

  const result: unknown = await response.json();
  if (typeof result !== "object" || result === null || !("ok" in result) || result.ok !== true) {
    throw new Error("The blessings service did not accept the message.");
  }
}

export const formatBlessingDate = (value: string) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};
