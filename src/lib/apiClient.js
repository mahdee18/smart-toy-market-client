const BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "https://smart-toy-market-server.vercel.app"
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export async function apiFetch(endpoint, options = {}) {
  const {
    timeout = 15000,
    signal: externalSignal,
    headers = {},
    body,
    ...rest
  } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  if (externalSignal) {
    if (externalSignal.aborted) controller.abort();
    else {
      externalSignal.addEventListener("abort", () => controller.abort(), { once: true });
    }
  }

  try {
    const isJson = body !== undefined && !(body instanceof FormData);
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      ...rest,
      signal: controller.signal,
      headers: {
        ...(isJson ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: isJson ? JSON.stringify(body) : body,
    });

    const contentType = res.headers.get("content-type") || "";
    const payload = contentType.includes("application/json")
      ? await res.json().catch(() => null)
      : await res.text().catch(() => null);

    if (!res.ok) {
      throw new ApiError(
        payload?.message || payload?.error || `Request failed (${res.status})`,
        res.status,
        payload
      );
    }

    return payload;
  } catch (err) {
    if (err.name === "AbortError") {
      throw new ApiError("Request timed out or was cancelled.", 408);
    }
    if (err instanceof ApiError) throw err;
    throw new ApiError(err.message || "Network error. Please try again.", 0);
  } finally {
    clearTimeout(timer);
  }
}