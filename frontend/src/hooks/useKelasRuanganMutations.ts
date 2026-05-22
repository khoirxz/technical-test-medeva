import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createKelasRuangan,
  updateKelasRuangan,
} from "../services/kelasRuanganService";
import type { IKelasRuanganCreatePayload, IKelasRuanganUpdatePayload } from "@medeva/shared";

export function useCreateKelasRuangan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IKelasRuanganCreatePayload) => createKelasRuangan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kelas-ruangan"] });
    },
  });
}

export function useUpdateKelasRuangan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: IKelasRuanganUpdatePayload }) =>
      updateKelasRuangan(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kelas-ruangan"] });
    },
  });
}
