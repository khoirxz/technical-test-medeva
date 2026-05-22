import { useQuery } from "@tanstack/react-query";
import { getKelasRuanganList } from "../services/kelasRuanganService";

export function useKelasRuanganList(page: number, perPage: number, search: string) {
  return useQuery({
    queryKey: ["kelas-ruangan", { page, perPage, search }],
    queryFn: () => getKelasRuanganList({ page, perPage, search }),
  });
}
