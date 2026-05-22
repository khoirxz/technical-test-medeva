import { useQuery } from "@tanstack/react-query";
import { getKategoriRuangan } from "../services/roomService";

export function useKategoriRuanganList(page: number, perPage: number, search: string) {
  return useQuery({
    queryKey: ["kategori-ruangan", { page, perPage, search }],
    queryFn: () => getKategoriRuangan({ page, perPage, search }),
  });
}
