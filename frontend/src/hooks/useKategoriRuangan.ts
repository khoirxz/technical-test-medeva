import { useQuery } from "@tanstack/react-query";
import { getKategoriRuangan } from "../services/roomService";

export function useKategoriRuanganList(
  page: number,
  perPage: number,
  search: string,
  status: "all" | "active" | "inactive",
) {
  return useQuery({
    queryKey: ["kategori-ruangan", { page, perPage, search, status }],
    queryFn: () => getKategoriRuangan({ page, perPage, search, status }),
  });
}
