import { postApi } from "@/api/endpoints/postApi";
import type { PostQueryParams } from "@/api/types/post";
import { useQuery } from "@tanstack/react-query";

export const usePosts = (qparams: PostQueryParams & { tag?: string }) => {
  const { tag, ...rest } = qparams;

  return useQuery({
    queryKey: ["posts", qparams],
    queryFn: () => {
      if (rest.q) return postApi.search(rest);
      if (tag) return postApi.getByTag(tag, rest);
      return postApi.getAll(rest);
    },
  });
};

export const useTags = () => {
  return useQuery({
    queryKey: ["tags"],
    queryFn: () => postApi.getTags(),
    staleTime: Infinity,
  });
};
