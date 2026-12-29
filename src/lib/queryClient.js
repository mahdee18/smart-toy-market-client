import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 3, // Instant back-navigation for 3 min
      gcTime: 1000 * 60 * 15,   // Keep cached for 15 min
      retry: (count, error) => {
        if (error?.status >= 400 && error?.status < 500) return false;
        return count < 2;
      },
      refetchOnWindowFocus: false,
    },
    mutations: { retry: 0 },
  },
});