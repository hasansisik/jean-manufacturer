/**
 * Server-side client for the Express API (jean-manufacturer-server).
 * Only imported from Server Components, Server Actions and cached functions —
 * the API URL and admin token never reach the browser.
 */

export const API_URL = (process.env.API_URL || "http://localhost:3040").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

type Options = Omit<RequestInit, "body"> & {
  token?: string;
  body?: unknown;
};

export async function apiFetch<T>(path: string, { token, body, headers, ...init }: Options = {}): Promise<T> {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;

  const res = await fetch(`${API_URL}/v1${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "Accept-Language": "tr",
      ...(body !== undefined && !isForm ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body),
    cache: "no-store",
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(data?.msg || data?.message || `API hatası (${res.status})`, res.status);
  }
  return data as T;
}
