import { AxiosError } from "axios";
import { baseApi } from "../axios";
import type { PostQueryParams, PostsResponse } from "../types/post";

export const postApi = {
  getAll: async (qparams: PostQueryParams) => {
    try {
      const { data } = await baseApi.get<PostsResponse>(`posts/search`, {
        params: qparams,
      });
      return data;
    } catch (err) {
      if (err instanceof AxiosError) {
        throw err.response?.data;
      }
      throw err;
    }
  },
};
