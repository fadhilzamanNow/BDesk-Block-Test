import { postApi } from "@/api/endpoints/postApi";
import type { PostQueryParams } from "@/api/types/post";
import { useQuery } from "@tanstack/react-query";

export const usePosts = (qparams: PostQueryParams) => {
  return useQuery({
    queryKey: ["posts", qparams],
    queryFn: () => postApi.getAll(qparams),
  });
};
