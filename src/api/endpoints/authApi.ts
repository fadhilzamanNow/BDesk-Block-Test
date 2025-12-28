import { AxiosError } from "axios";
import { baseApi } from "../axios";
import type { LoginPayload, AuthResponse } from "../types/auth";

export const authApi = {
  login: async (data: LoginPayload): Promise<AuthResponse> => {
    try {
      return (await baseApi.post("/auth/login", data)).data;
    } catch (err) {
      if (err instanceof AxiosError) {
        throw err.response?.data;
      }
      throw err;
    }
  },
};
