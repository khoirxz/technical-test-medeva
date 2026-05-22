import { useQuery } from "@tanstack/react-query";
import { getKlinik } from "../services/klinikService";
import { useAuthStore } from "../stores/authStore";

export function useKlinik() {
  const user = useAuthStore((state) => state.user);

  return useQuery({
    queryKey: ["klinik"],
    queryFn: getKlinik,
    enabled: !!user,
    staleTime: 5 * 60 * 1000,
  });
}
