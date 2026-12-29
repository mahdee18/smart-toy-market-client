import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../lib/apiClient";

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
    queryFn: ({ signal }) => apiFetch("/alltoys", { signal }),
  });
}

export function useToy(id) {
  return useQuery({
    queryKey: toyKeys.detail(id),
    queryFn: ({ signal }) => apiFetch(`/alltoys/${id}`, { signal }),
    enabled: Boolean(id),
  });
}

export function useToyForEdit(id) {
  return useQuery({
    queryKey: toyKeys.edit(id),
    queryFn: ({ signal }) => apiFetch(`/update/${id}`, { signal }),
    enabled: Boolean(id),
  });
}

export function usePrefetchToy() {
  const qc = useQueryClient();
  return (id) => {
    if (!id) return;
    qc.prefetchQuery({
      queryKey: toyKeys.detail(id),
      queryFn: ({ signal }) => apiFetch(`/alltoys/${id}`, { signal }),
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
    mutationFn: (id) => apiFetch(`/alltoys/${id}`, { method: "DELETE" }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: toyKeys.all });
    },
  });
}