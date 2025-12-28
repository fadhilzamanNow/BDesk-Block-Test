import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Post } from "@/api/types/post";

interface SavedPostsStore {
  savedPosts: Post[];
  savePost: (post: Post) => void;
  removePost: (id: number) => void;
  isSaved: (id: number) => boolean;
}

export const useSavedPostsStore = create<SavedPostsStore>()(
  persist(
    (set, get) => ({
      savedPosts: [],
      savePost: (post) =>
        set((state) => ({
          savedPosts: [post, ...state.savedPosts.filter((p) => p.id !== post.id)],
        })),
      removePost: (id) =>
        set((state) => ({
          savedPosts: state.savedPosts.filter((p) => p.id !== id),
        })),
      isSaved: (id) => get().savedPosts.some((p) => p.id === id),
    }),
    { name: "saved-posts" }
  )
);
