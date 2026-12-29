import { getAuth } from "firebase/auth";
import app from "../firebase/firebase.config";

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

function buildUrl(endpoint, params) {
  const isAbsolute = /^https?:\/\//i.test(endpoint);
  const path = isAbsolute
    ? endpoint
    : `${BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  if (!params || typeof params !== "object") return path;

  const url = new URL(path);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });
  return url.toString();
}

function shouldAttachAuth(endpoint, method, explicitAuth) {
  if (typeof explicitAuth === "boolean") return explicitAuth;
  const upperMethod = method.toUpperCase();
  const isWrite = ["POST", "PUT", "PATCH", "DELETE"].includes(upperMethod);
  const isPrivatePath = /^\/(mytoys|update)(\/|\?|$)/i.test(endpoint);
  return isWrite || isPrivatePath;
}

async function getFirebaseToken(forceRefresh = false) {
  try {
    const auth = getAuth(app);
    const currentUser = auth.currentUser;
    if (!currentUser) return null;
    return await currentUser.getIdToken(forceRefresh);
  } catch {
    return null;
  }
}

function isPlainJsonBody(body) {
  return (
    body !== undefined &&
    body !== null &&
    !(body instanceof FormData) &&
    !(body instanceof URLSearchParams) &&
    !(body instanceof Blob) &&
    !(body instanceof ArrayBuffer) &&
    typeof body !== "string"
  );
}

export async function apiFetch(endpoint, options = {}) {
  const {
    method = "GET",
    timeout = 15000,
    signal: externalSignal,
    headers = {},
    body,
    params,
    auth: explicitAuth,
    _retried = false,
    ...rest
  } = options;

  const controller = new AbortController();
  let didTimeout = false;

  const timer = setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, timeout);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      const abortErr = new DOMException("Request cancelled", "AbortError");
      throw abortErr;
    }
    externalSignal.addEventListener("abort", onExternalAbort, { once: true });
  }

  try {
    const finalHeaders = new Headers(headers);
    const sendJson = isPlainJsonBody(body);

    if (sendJson && !finalHeaders.has("Content-Type")) {
      finalHeaders.set("Content-Type", "application/json");
    }

    if (
      !finalHeaders.has("Authorization") &&
      shouldAttachAuth(endpoint, method, explicitAuth)
    ) {
      const token = await getFirebaseToken(_retried);
      if (token) {
        finalHeaders.set("Authorization", `Bearer ${token}`);
      }
    }

    const res = await fetch(buildUrl(endpoint, params), {
      ...rest,
      method,
      signal: controller.signal,
      headers: finalHeaders,
      body: sendJson ? JSON.stringify(body) : body,
    });

    // Silently refresh token & retry once on 401 for authenticated requests
    if (
      res.status === 401 &&
      !_retried &&
      shouldAttachAuth(endpoint, method, explicitAuth)
    ) {
      const freshToken = await getFirebaseToken(true);
      if (freshToken) {
        return apiFetch(endpoint, {
          ...options,
          headers: { ...headers, Authorization: `Bearer ${freshToken}` },
          _retried: true,
        });
      }
    }

    if (res.status === 204) return null;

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
      // Real timeout -> 408 ApiError; caller cancellation -> preserve AbortError for React Query
      if (didTimeout) {
        throw new ApiError("Request timed out. Please try again.", 408);
      }
      throw err;
    }
    if (err instanceof ApiError) throw err;
    throw new ApiError(err.message || "Network error. Please try again.", 0);
  } finally {
    clearTimeout(timer);
    if (externalSignal) {
      externalSignal.removeEventListener("abort", onExternalAbort);
    }
  }
}

// Clean convenience helpers (optional shorthand)
export const api = {
  get: (endpoint, options) => apiFetch(endpoint, { ...options, method: "GET" }),
  post: (endpoint, body, options) =>
    apiFetch(endpoint, { ...options, method: "POST", body }),
  put: (endpoint, body, options) =>
    apiFetch(endpoint, { ...options, method: "PUT", body }),
  patch: (endpoint, body, options) =>
    apiFetch(endpoint, { ...options, method: "PATCH", body }),
  delete: (endpoint, options) =>
    apiFetch(endpoint, { ...options, method: "DELETE" }),
};