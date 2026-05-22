import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { login } from "../services/authService";
import { useAuthStore } from "../stores/authStore";
import type { ILoginPayload } from "@medeva/shared";

export function useLogin() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const loginMutation = useMutation({
    mutationFn: (payload: ILoginPayload) => login(payload),
    onSuccess: (response) => {
      setAuth(response.token, response.user);
      void navigate({ to: "/kategori-ruangan" });
    },
  });

  return {
    login: loginMutation.mutate,
    isPending: loginMutation.isPending,
    isError: loginMutation.isError,
    error: loginMutation.error,
  };
}
