import { useQuery } from "@tanstack/react-query";
import { getKelasRuanganList } from "../services/kelasRuanganService";

export function useKelasRuanganList(
  page: number,
  perPage: number,
  search: string,
  status: "all" | "active" | "inactive",
) {
  return useQuery({
    queryKey: ["kelas-ruangan", { page, perPage, search, status }],
    queryFn: () => getKelasRuanganList({ page, perPage, search, status }),
  });
}
