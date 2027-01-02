import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/apiClient";

const TOYS_CACHE_KEY = "stm_toys_snapshot_v1";

function readToysSnapshot() {
  try {
    const raw = localStorage.getItem(TOYS_CACHE_KEY);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : undefined;
  } catch {
    return undefined;
  }
}

export const toyKeys = {
  all: ["toys"],
  list: () => [...toyKeys.all, "list"],
  detail: (id) => [...toyKeys.all, "detail", id],
  edit: (id) => [...toyKeys.all, "edit", id],
  mine: (email) => [...toyKeys.all, "mine", email],
};

export function useToys() {
  return useQuery({
    queryKey: toyKeys.list(),
    queryFn: async ({ signal }) => {
      const data = await apiFetch("/alltoys", { signal, timeout: 22000 });
      try {
        if (Array.isArray(data)) {
          localStorage.setItem(TOYS_CACHE_KEY, JSON.stringify(data));
        }
      } catch {
        // Ignore storage quota errors
      }
      return data;
    },
    placeholderData: readToysSnapshot,
  });
}

export function useToy(id) {
  return useQuery({
    queryKey: toyKeys.detail(id),
    queryFn: ({ signal }) => apiFetch(`/alltoys/${id}`, { signal, timeout: 20000 }),
    enabled: Boolean(id),
  });
}

export function useToyForEdit(id) {
  return useQuery({
    queryKey: toyKeys.edit(id),
    queryFn: ({ signal }) => apiFetch(`/update/${id}`, { signal, timeout: 20000 }),
    enabled: Boolean(id),
  });
}

export function usePrefetchToy() {
  const qc = useQueryClient();
  return (id) => {
    if (!id) return;
    qc.prefetchQuery({
      queryKey: toyKeys.detail(id),
      queryFn: ({ signal }) => apiFetch(`/alltoys/${id}`, { signal, timeout: 20000 }),
      staleTime: 1000 * 60 * 2,
    });
  };
}

export function useInvalidateToys() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: toyKeys.all });
}

export function useDeleteToy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => apiFetch(`/mytoys/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: toyKeys.all });
    },
  });
}