import { fetchApi } from "@/lib/fetchApi";
import { create } from "zustand";

export interface Post {
  id: number;
  title: string;
  body: string;
}

interface FetchState {
  posts: Post[];
  isLoading: boolean;
  error: string | null;
  loadFetchData: () => Promise<void>;

  getPostById: (id: number) => Promise<Post | null>;
}

export const useFetch = create<FetchState>((set) => ({
  posts: [],
  isLoading: false,
  error: null,
  loadFetchData: async () => {
    set({ isLoading: true, error: null });
    try {
      const posts = await fetchApi<Post[]>(
        "https://jsonplaceholder.typicode.com/posts?_limit=5",
      );
      set({ posts, isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch data",
      });
    }
  },
  
  getPostById: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const post = await fetchApi<Post>(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
      );
      set({ isLoading: false });
      return post;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch data",
      });
      return null;
    }
  },
}));
