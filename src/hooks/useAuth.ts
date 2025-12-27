import { authApi } from "@/api/endpoints/authApi";
import { useMutation } from "@tanstack/react-query";

export function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
  });
}
