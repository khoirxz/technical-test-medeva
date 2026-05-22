import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createKategoriRuangan,
  updateKategoriRuangan,
} from "../services/roomService";
import type { IKategoriRuanganCreatePayload, IKategoriRuanganUpdatePayload } from "@medeva/shared";

export function useCreateKategoriRuangan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: IKategoriRuanganCreatePayload) => createKategoriRuangan(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kategori-ruangan"] });
    },
  });
}

export function useUpdateKategoriRuangan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: IKategoriRuanganUpdatePayload }) =>
      updateKategoriRuangan(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kategori-ruangan"] });
    },
  });
}
