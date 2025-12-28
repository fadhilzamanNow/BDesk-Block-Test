import { AxiosError } from "axios";
import { baseApi } from "../axios";
import type { PostQueryParams, PostsResponse, Tag } from "../types/post";

export const postApi = {
  getAll: async (qparams: PostQueryParams) => {
    try {
      const { data } = await baseApi.get<PostsResponse>(`posts`, {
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

  search: async (qparams: PostQueryParams) => {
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

  getByTag: async (tag: string, qparams: PostQueryParams) => {
    try {
      const { data } = await baseApi.get<PostsResponse>(`posts/tag/${tag}`, {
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

  getTags: async () => {
    try {
      const { data } = await baseApi.get<Tag[]>(`posts/tags`);
      return data;
    } catch (err) {
      if (err instanceof AxiosError) {
        throw err.response?.data;
      }
      throw err;
    }
  },
};
