import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3, // Fresh for 3 min (instant navigation)
      gcTime: 1000 * 60 * 15,   // Keep in memory for 15 min
      retry: (count, error) => {
        if (error?.name === "AbortError") return false;
        // Retry network errors (0) and timeouts (408), skip 4xx client errors
        if (error?.status >= 400 && error?.status < 500 && error?.status !== 408) {
          return false;
        }
        return count < 2;
      },
      retryDelay: (attempt) => Math.min(1200 * 2 ** attempt, 6000),
      refetchOnWindowFocus: false,
    },
    mutations: { retry: 0 },
  },
});